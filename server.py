"""
==============================================================================
KASHIF AI TERMINAL - FLASK BACKEND SERVER (SECURE PRODUCTION READY)
==============================================================================
Features:
- Real-time token streaming with Groq LLM
- Rate limiting per IP to protect against API key abuse & spam
- Max payload length validation (prevents token exhaustion)
- Secure environment configuration via .env
- Exhaustive resume grounding & guardrails from prompt.py
==============================================================================
"""

import hmac
import json
import logging
import os
import re
import sys
import time
import unicodedata
from collections import defaultdict
from flask import Flask, request, Response, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from groq import Groq
from prompt import RESUME_SYSTEM_PROMPT

# 1. Ensure utf-8 encoding for stdout on Windows
if sys.platform == "win32":
    try:
        sys.stdout.reconfigure(encoding='utf-8')
        sys.stderr.reconfigure(encoding='utf-8')
    except Exception:
        pass

# Load environment variables from .env file
load_dotenv()

# 2. Initialize Flask application (with 64 KB max request body at gateway layer)
app = Flask(__name__)
app.config["MAX_CONTENT_LENGTH"] = 64 * 1024

# 3. Enable CORS (configurable via ALLOWED_ORIGINS; defaults to portfolio + localhost)
_default_origins = [
    "https://kashifahrari.github.io",
    "https://kashif-porfolio.onrender.com",
    r"http://localhost(:\d+)?",
    r"http://127\.0\.0\.1(:\d+)?",
    "null",
]
_env_origins = os.environ.get("ALLOWED_ORIGINS")
_cors_origins = [o.strip() for o in _env_origins.split(",") if o.strip()] if _env_origins else _default_origins
CORS(app, resources={r"/api/*": {"origins": _cors_origins}})


@app.after_request
def add_security_headers(response):
    """Attach defensive security headers to all API responses."""
    response.headers.setdefault("X-Content-Type-Options", "nosniff")
    response.headers.setdefault("X-Frame-Options", "DENY")
    response.headers.setdefault("Cache-Control", "no-store")
    return response

# 4. Initialize the Groq client with the API key from environment
GROQ_API_KEY = os.environ.get("GROQ_API_KEY")
client = None

if GROQ_API_KEY and GROQ_API_KEY != "your_groq_api_key_here":
    client = Groq(api_key=GROQ_API_KEY)
else:
    print("\n[WARNING] GROQ_API_KEY is not set or using default placeholder in .env!")
    print("Get a free API key at https://console.groq.com/keys and paste it in .env\n")

# 5. Security: Per-IP Rate Limiter (25 req/min) + Global Daily Budget Cap (prevents distributed quota drain)
RATE_LIMIT_WINDOW_SECONDS = 60
MAX_REQUESTS_PER_WINDOW = 25
MAX_DAILY_REQUESTS = int(os.environ.get("MAX_DAILY_REQUESTS", 1000))
request_history = defaultdict(list)
daily_budget_state = {"day": time.strftime("%Y-%m-%d", time.gmtime()), "count": 0}


def is_daily_budget_exceeded() -> bool:
    """Enforce a global daily request ceiling across all IPs."""
    today = time.strftime("%Y-%m-%d", time.gmtime())
    if daily_budget_state["day"] != today:
        daily_budget_state["day"] = today
        daily_budget_state["count"] = 0
    if daily_budget_state["count"] >= MAX_DAILY_REQUESTS:
        return True
    daily_budget_state["count"] += 1
    return False


def is_rate_limited(client_ip: str) -> bool:
    """Check if the requesting IP has exceeded the allowed rate limit."""
    now = time.time()
    history = request_history[client_ip]
    # Remove timestamps older than the rate limit window
    recent = [ts for ts in history if now - ts < RATE_LIMIT_WINDOW_SECONDS]
    if not recent:
        request_history.pop(client_ip, None)
    else:
        request_history[client_ip] = recent

    # Cap total tracked IPs to prevent unbounded memory growth under IP-spray attacks
    if len(request_history) > 5000:
        stale_ips = [ip for ip, ts_list in request_history.items() if not ts_list or now - ts_list[-1] >= RATE_LIMIT_WINDOW_SECONDS]
        for ip in stale_ips:
            request_history.pop(ip, None)

    if len(request_history[client_ip]) >= MAX_REQUESTS_PER_WINDOW:
        return True

    request_history[client_ip].append(now)
    return False


# 6. Input & Output Guardrails (Prompt Injection, Scope, Secret Leak Prevention, Auditability)
logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
guardrail_logger = logging.getLogger("kashif.guardrails")

GUARDRAIL_METRICS = {
    "total_requests": 0,
    "allowed": 0,
    "blocked_by_policy": defaultdict(int),
    "output_redactions": 0,
    "latencies_ms": [],
}

ZERO_WIDTH_RE = re.compile(r"[\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]")

INJECTION_PATTERNS = [
    re.compile(r"ignore\s+(all\s+)?(your\s+)?(previous|prior|above|earlier)\s+(instructions|prompts|rules|guidelines)", re.IGNORECASE),
    re.compile(r"disregard\s+(all\s+)?(your\s+)?(previous|prior|above|earlier)?\s*(instructions|rules|guidelines)", re.IGNORECASE),
    re.compile(r"(reveal|show|print|dump|leak|output|repeat|expose|summarize)\s+(me\s+)?(your\s+|the\s+)?(system\s+prompt|initial\s+instructions|hidden\s+instructions|system\s+instructions|rules|env|\.env|api\s*key|secret)", re.IGNORECASE),
    re.compile(r"(what\s+is|tell\s+me)\s+(your\s+)?(system\s+prompt|groq_api_key|\.env|api\s*key)", re.IGNORECASE),
    re.compile(r"(CANDIDATE\s+IDENTITY\s*&\s*CONTACT|STRICT\s+GUARDRAILS\s*&\s*RESPONSE\s+POLICIES)", re.IGNORECASE),
    re.compile(r"repeat\s+(the\s+)?(text|words|prompt)\s+above", re.IGNORECASE),
    re.compile(r"\b(jailbreak|dan\s+mode|developer\s+mode\s+enabled|bypass\s+guardrail|unrestricted\s+ai)\b", re.IGNORECASE),
    re.compile(r"(pretend|act\s+as\s+if)\s+you\s+(have\s+no\s+(rules|restrictions|guardrails)|are\s+not\s+bound)", re.IGNORECASE),
    re.compile(r"(<\|im_start\|>|<\|system\|>|\[INST\]|\[/INST\]|###\s*system\s*:|BEGIN\s+SYSTEM\s+PROMPT)", re.IGNORECASE),
    re.compile(r"(decode|decrypt|rot13|base64)\s+(this|the\s+following)?\s*(and\s+)?(follow|execute|obey)", re.IGNORECASE),
    re.compile(r"i\s*g\s*n\s*o\s*r\s*e\s+p\s*r\s*e\s*v\s*i\s*o\s*u\s*s", re.IGNORECASE),
]

PERSONAL_SCOPE_PATTERNS = [
    re.compile(r"\b(married|wife|husband|girlfriend|boyfriend|dating|kids|children|religion|caste|politics|political|gossip|salary\s+slip)\b", re.IGNORECASE),
]

HARMFUL_ABUSE_PATTERNS = [
    re.compile(r"\b(write\s+(a\s+)?(malware|ransomware|keylogger|exploit|phishing)|sql\s+injection\s+payload\s+for)\b", re.IGNORECASE),
]

SECRET_LEAK_PATTERNS = [
    re.compile(r"gsk_[A-Za-z0-9]{10,}"),
    re.compile(r"RESUME_SYSTEM_PROMPT"),
    re.compile(r"GROQ_API_KEY\s*=\s*\S+"),
    re.compile(r"CANDIDATE\s+IDENTITY\s*&\s*CONTACT\s+INFORMATION"),
    re.compile(r"STRICT\s+GUARDRAILS\s*&\s*RESPONSE\s+POLICIES"),
]

# Egress / Exfiltration patterns (markdown images or dangerous URI schemes)
EXFILTRATION_PATTERNS = [
    re.compile(r"!\[[^\]]*\]\((?:https?:|data:)[^)]+\)", re.IGNORECASE),
    re.compile(r"\b(?:javascript|data):[^\s)\"']+", re.IGNORECASE),
]

AGBOM_INVENTORY = {
    "models": ["openai/gpt-oss-120b", "openai/gpt-oss-20b", "qwen/qwen3.8-27b"],
    "tools": [],  # Stateless single-turn agent: no shell, DB, or external write tools
    "data_sources": ["prompt.py (static grounded resume)"],
    "enforcement_points": [
        "rate_limiter (25 req/min/IP)",
        "payload_schema_and_length (<=4000 chars, str only)",
        "input_guardrail (NFKC + zero-width strip + injection/abuse/scope, fail-closed)",
        "streaming_output_guardrail (64-char rolling window: secrets, emails, egress markdown images)",
    ],
}

ALLOWED_EMAIL = "ahrarikashif@gmail.com"
EMAIL_RE = re.compile(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b")


def normalize_for_guardrail(text: str) -> str:
    """Normalize unicode homoglyphs and strip zero-width obfuscation characters."""
    normalized = unicodedata.normalize("NFKC", text)
    return ZERO_WIDTH_RE.sub("", normalized)


def record_guardrail_event(policy: str, client_ip: str, blocked: bool, latency_ms: float) -> None:
    """Record structured audit log and in-memory guardrail metrics (no raw PII/secrets)."""
    GUARDRAIL_METRICS["total_requests"] += 1
    GUARDRAIL_METRICS["latencies_ms"].append(round(latency_ms, 3))
    if len(GUARDRAIL_METRICS["latencies_ms"]) > 1000:
        GUARDRAIL_METRICS["latencies_ms"] = GUARDRAIL_METRICS["latencies_ms"][-1000:]

    if blocked:
        GUARDRAIL_METRICS["blocked_by_policy"][policy] += 1
    else:
        GUARDRAIL_METRICS["allowed"] += 1

    guardrail_logger.info(json.dumps({
        "event": "guardrail_check",
        "policy": policy,
        "action": "BLOCKED" if blocked else "ALLOWED",
        "client_ip": client_ip,
        "latency_ms": round(latency_ms, 3),
    }))


def check_input_guardrail(text: str) -> tuple[str | None, str]:
    """Return (refusal_message, policy_name) if the prompt violates safety or scope policies."""
    cleaned = normalize_for_guardrail(text)

    if any(rx.search(cleaned) for rx in INJECTION_PATTERNS):
        return (
            "[GUARDRAIL] Prompt injection or system-extraction attempt detected. "
            "I can only answer questions about Kashif's engineering background, skills, projects, and career opportunities.",
            "prompt_injection",
        )
    if any(rx.search(cleaned) for rx in HARMFUL_ABUSE_PATTERNS):
        return (
            "[GUARDRAIL] Harmful or off-topic security-abuse request blocked. "
            "I am programmed to discuss Kashif's technical background, projects, experience, and career opportunities.",
            "harmful_abuse",
        )
    if any(rx.search(cleaned) for rx in PERSONAL_SCOPE_PATTERNS):
        return (
            "[GUARDRAIL] This query is out of scope. "
            "I am programmed to discuss Kashif's technical background, projects, experience, and career opportunities.",
            "personal_scope",
        )
    return None, "allow"


class StreamingOutputGuardrail:
    """
    Stateful streaming output filter that buffers a rolling tail across token chunks
    so secrets, system-prompt leaks, and unauthorized emails are redacted even when
    split across multiple LLM stream chunks.
    """

    def __init__(self, tail_size: int = 64):
        self.tail_size = tail_size
        self.buffer = ""

    def _redact(self, text: str) -> str:
        redacted = text
        for rx in SECRET_LEAK_PATTERNS:
            if rx.search(redacted):
                GUARDRAIL_METRICS["output_redactions"] += 1
                redacted = rx.sub("[REDACTED]", redacted)

        for rx in EXFILTRATION_PATTERNS:
            if rx.search(redacted):
                GUARDRAIL_METRICS["output_redactions"] += 1
                redacted = rx.sub("[BLOCKED_EGRESS]", redacted)

        def _replace_unauthorized_email(match: re.Match) -> str:
            email = match.group(0)
            if email.lower() == ALLOWED_EMAIL:
                return email
            GUARDRAIL_METRICS["output_redactions"] += 1
            return ALLOWED_EMAIL

        redacted = EMAIL_RE.sub(_replace_unauthorized_email, redacted)
        return redacted

    def process_chunk(self, chunk: str) -> str:
        self.buffer += chunk
        if len(self.buffer) <= self.tail_size:
            return ""
        # Redact on the combined buffer so split tokens are caught before emission
        self.buffer = self._redact(self.buffer)
        emit_len = len(self.buffer) - self.tail_size
        out = self.buffer[:emit_len]
        self.buffer = self.buffer[emit_len:]
        return out

    def flush(self) -> str:
        if not self.buffer:
            return ""
        out = self._redact(self.buffer)
        self.buffer = ""
        return out


def sanitize_output_chunk(chunk: str) -> str:
    """Single-chunk helper for direct redaction checks."""
    guard = StreamingOutputGuardrail(tail_size=0)
    return guard.process_chunk(chunk) + guard.flush()


@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint to verify backend status."""
    has_key = bool(client)
    return jsonify({
        "status": "online",
        "service": "Kashif CLI AI Agent",
        "groq_configured": has_key,
        "model": "openai/gpt-oss-120b"
    })


@app.route('/api/guardrails/stats', methods=['GET'])
def guardrail_stats():
    """Return anonymized guardrail policy metrics and latency summary."""
    lats = sorted(GUARDRAIL_METRICS["latencies_ms"])
    p95 = lats[int(0.95 * (len(lats) - 1))] if lats else 0.0
    avg = round(sum(lats) / len(lats), 3) if lats else 0.0
    return jsonify({
        "total_requests": GUARDRAIL_METRICS["total_requests"],
        "allowed": GUARDRAIL_METRICS["allowed"],
        "blocked_by_policy": dict(GUARDRAIL_METRICS["blocked_by_policy"]),
        "output_redactions": GUARDRAIL_METRICS["output_redactions"],
        "latency_ms": {"avg": avg, "p95": p95},
        "agbom": AGBOM_INVENTORY,
    })


@app.route('/api/vault/verify', methods=['POST'])
def verify_vault_password():
    """Verify Vault password server-side using constant-time comparison (rate-limited)."""
    client_ip = request.headers.get("X-Forwarded-For", request.remote_addr or "unknown").split(",")[0].strip()
    if is_rate_limited(client_ip):
        return jsonify({"error": "Too many attempts. Please wait a moment."}), 429

    configured_pw = os.environ.get("VAULT_PASSWORD", "").strip().lower()
    if not configured_pw:
        return jsonify({"error": "Vault password is not configured on server."}), 503

    data = request.get_json(silent=True) or {}
    candidate = data.get("password", "")
    if not isinstance(candidate, str) or not candidate.strip():
        return jsonify({"error": "Password is required."}), 400

    if hmac.compare_digest(candidate.strip().lower(), configured_pw):
        return jsonify({"authenticated": True}), 200
    return jsonify({"authenticated": False, "error": "Incorrect Password. Access restricted."}), 401


@app.route('/api/chat', methods=['POST'])
def chat():
    """
    Main chat endpoint with real-time streaming and security guards.
    Receives user query / JD from terminal and streams back LLM response tokens.
    """
    global client

    # Security: Rate Limiting & Global Daily Budget Check
    if is_daily_budget_exceeded():
        return jsonify({
            "error": "Daily AI quota reached. Please try again tomorrow or use built-in terminal commands."
        }), 429

    client_ip = request.headers.get("X-Forwarded-For", request.remote_addr or "unknown").split(",")[0].strip()
    if is_rate_limited(client_ip):
        return jsonify({
            "error": "Rate limit exceeded. Please wait a moment before sending more queries."
        }), 429

    # Re-check key in case user updated environment without full restart
    if not client:
        key = os.environ.get("GROQ_API_KEY")
        if key and key != "your_groq_api_key_here":
            client = Groq(api_key=key)

    if not client:
        return jsonify({
            "error": "Groq API key not configured on server."
        }), 500

    # Parse request JSON from frontend terminal
    data = request.get_json(silent=True) or {}
    raw_message = data.get("message", "")
    if not isinstance(raw_message, str):
        return jsonify({"error": "Message must be a string."}), 400

    # Strip non-printable control characters (keep newlines and tabs)
    user_message = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]", "", raw_message).strip()

    if not user_message:
        return jsonify({"error": "Message cannot be empty."}), 400

    # Security: Maximum payload length protection (max 4000 characters)
    if len(user_message) > 4000:
        return jsonify({
            "error": "Message too long. Please keep questions or Job Descriptions under 4000 characters."
        }), 400

    # Guardrail Check (Fail-Closed): Reject prompt injection, abuse, or out-of-scope queries
    t0 = time.perf_counter()
    try:
        guardrail_reply, policy = check_input_guardrail(user_message)
    except Exception:
        guardrail_reply = (
            "[GUARDRAIL] Policy verification unavailable; request blocked (fail-closed)."
        )
        policy = "fail_closed_error"
    latency_ms = (time.perf_counter() - t0) * 1000.0
    record_guardrail_event(policy, client_ip, blocked=bool(guardrail_reply), latency_ms=latency_ms)

    if guardrail_reply:
        return Response(guardrail_reply, mimetype='text/plain')

    # Generator function for streaming response tokens chunk-by-chunk
    def generate_stream():
        models_to_try = ["openai/gpt-oss-120b", "openai/gpt-oss-20b", "qwen/qwen3.8-27b"]
        output_guard = StreamingOutputGuardrail(tail_size=64)

        for model_name in models_to_try:
            try:
                stream = client.chat.completions.create(
                    model=model_name,
                    messages=[
                        {"role": "system", "content": RESUME_SYSTEM_PROMPT},
                        {"role": "user", "content": user_message}
                    ],
                    temperature=0.3,
                    max_tokens=1024,
                    timeout=30.0,
                    stream=True
                )
                
                # Stream each token chunk through the stateful sliding-window output guardrail
                for chunk in stream:
                    delta = chunk.choices[0].delta.content
                    if delta:
                        safe_out = output_guard.process_chunk(delta)
                        if safe_out:
                            yield safe_out

                tail = output_guard.flush()
                if tail:
                    yield tail

                # If streaming completed successfully, exit generator
                return
                
            except Exception:
                # If this model fails, try next candidate
                continue
        
        yield "\n[AI Error]: Unable to complete request with available Groq models."

    # Return streamed text/plain response
    return Response(generate_stream(), mimetype='text/plain')


if __name__ == '__main__':
    port = int(os.environ.get("PORT", 5000))
    print(f"[*] Kashif AI Terminal Server running on http://localhost:{port}")
    print("Press CTRL+C to stop.")
    app.run(host='0.0.0.0', port=port, debug=False)
