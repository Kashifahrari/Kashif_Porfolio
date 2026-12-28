/**
 * ===================================================
 * KASHIF CLI v2.0 - DEVELOPER INTERACTIVE TERMINAL
 * Powered by Groq AI Agent & Real-Time Token Streaming
 * ===================================================
 */

(function () {
  if (document.getElementById("kashif-terminal-root")) return;

  // Backend API URL: automatically switches between localhost and production cloud backend
  const PROD_BACKEND_URL = "https://kashif-porfolio.onrender.com";
  const isLocal = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" || window.location.protocol === "file:";
  const API_ENDPOINT = isLocal ? "http://localhost:5000/api/chat" : `${PROD_BACKEND_URL}/api/chat`;
  const HEALTH_ENDPOINT = isLocal ? "http://localhost:5000/api/health" : `${PROD_BACKEND_URL}/api/health`;
  let backendWarmed = false;

  // Container root
  const root = document.createElement("div");
  root.id = "kashif-terminal-root";

  root.innerHTML = `
    <!-- Floating Launcher Button -->
    <button class="terminal-launcher-btn" id="terminalLauncherBtn" title="Open Interactive Developer CLI (Press ~ or click)">
      <span class="cli-dot"></span>
      <span>&gt;_ CLI</span>
    </button>

    <!-- Terminal Modal Backdrop -->
    <div class="terminal-modal-overlay" id="terminalModal" role="dialog" aria-hidden="true">
      <div class="terminal-window">
        <!-- Terminal Header -->
        <div class="terminal-header">
          <div class="terminal-controls">
            <button class="t-btn t-close" id="tCloseBtn" title="Close"></button>
            <button class="t-btn t-min" id="tMinBtn" title="Clear screen"></button>
            <button class="t-btn t-max" id="tMaxBtn" title="Help"></button>
          </div>
          <div class="terminal-title">
            <span>kashif@ahrari-engine</span>: ~ (v2.0)
          </div>
          <div class="terminal-shortcut-hint">ESC or ~ to exit</div>
        </div>

        <!-- Terminal Output Screen -->
        <div class="terminal-body" id="terminalBody">
          <div class="t-welcome-banner">
  ███╗   ███╗██╗  ██╗    ████████╗███████╗██████╗ ███╗   ███╗
  ████╗ ████║██║ ██╔╝    ╚══██╔══╝██╔════╝██╔══██╗████╗ ████║
  ██╔████╔██║█████═╝        ██║   █████╗  ██████╔╝██╔████╔██║
  ██║╚██╔╝██║██╔═██╗        ██║   ██╔══╝  ██╔══██╗██║╚██╔╝██║
  ██║ ╚═╝ ██║██║  ██╗       ██║   ███████╗██║  ██║██║ ╚═╝ ██║
  ╚═╝     ╚═╝╚═╝  ╚═╝       ╚═╝   ╚══════╝╚═╝  ╚═╝╚═╝     ╚═╝
          </div>
          <p style="color: #94a3b8;">Welcome to <strong>Mohd Kashif Ahrari's AI Terminal & Portfolio CLI</strong> [v2.0.26].</p>
          <p class="t-hint">
            🤖 <strong>AI Assistant Active:</strong> Ask any query about Kashif's experience, paste a <strong>Job Description</strong> for candidate fit analysis, or type <strong style="color: #00abf0;">'help'</strong> for built-in commands (<strong style="color: #10b981;">'sudo hire'</strong> to collaborate).
          </p>
          <hr style="border: 0; border-top: 1px solid rgba(0, 171, 240, 0.2); margin: 0.5rem 0;" />
          
          <div id="terminalLogContainer"></div>

          <!-- Active Input Row -->
          <div class="terminal-input-row">
            <div class="t-prompt-row">
              <span class="t-prompt-user">visitor</span><span class="t-prompt-at">@</span><span class="t-prompt-host">kashif.dev</span>:<span class="t-prompt-path">~</span>$
            </div>
            <input type="text" class="t-input-field" id="terminalInput" autocomplete="off" spellcheck="false" placeholder="Ask a question, paste a JD, or type a command..." />
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(root);

  const modal = document.getElementById("terminalModal");
  const launcherBtn = document.getElementById("terminalLauncherBtn");
  const closeBtn = document.getElementById("tCloseBtn");
  const minBtn = document.getElementById("tMinBtn");
  const maxBtn = document.getElementById("tMaxBtn");
  const input = document.getElementById("terminalInput");
  const logContainer = document.getElementById("terminalLogContainer");
  const terminalBody = document.getElementById("terminalBody");

  let commandHistory = [];
  let historyIndex = -1;
  let isGenerating = false;

  const COMMANDS = {
    help: `
Available commands:
  <span class="t-badge">about</span>       - Summary of background, degree & current role
  <span class="t-badge">skills</span>      - Technical stack, frameworks, tools & DSA
  <span class="t-badge">projects</span>    - Featured production applications & repos
  <span class="t-badge">experience</span>  - Software engineering roles & milestones
  <span class="t-badge">certs</span>       - 15+ verified credentials & certifications
  <span class="t-badge">contact</span>     - Email, Phone, LinkedIn & WhatsApp
  <span class="t-badge">sudo hire</span>   - 🎉 Direct hiring hotline & fast-track collaboration
  <span class="t-badge">theme</span>       - Toggle between Dark and Bright mode
  <span class="t-badge">whoami</span>      - Display current visitor session info
  <span class="t-badge">clear</span>       - Clear the terminal screen
  <span class="t-badge">exit</span>        - Close the CLI window
    `,
    about: `
<strong>Mohd Kashif Ahrari</strong> — Software Engineer & Agentic AI / Full-Stack Developer
• <strong>Current Role:</strong> Software Engineer at Dhira Software Labs (Remote)
• <strong>Location:</strong> Gorakhpur, Uttar Pradesh, India (Open to Relocation)
• <strong>Education:</strong> B.E in Computer Science & Engineering from Cambridge Institute of Technology (8.66 CGPA / 86.6%, 2021 – 2025)
• <strong>Author:</strong> Published Technical Author on GeeksforGeeks with <strong>80,000+ readers</strong>
• <strong>Specialization:</strong> Agentic AI, RAG, LangGraph, React 19, TypeScript, React Flow, Node.js, Express, Java (DSA), SQL & MongoDB
    `,
    skills: `
<strong>Core Technical Stack:</strong>
  • <strong>AI / GenAI:</strong> Agentic AI, RAG, LangGraph, Multi-Agent Systems, ReAct Pattern, Prompt Engineering, Streaming Responses, Tokenization, MCP, Eval, Observability, Guardrails
  • <strong>Languages:</strong> Java (DSA), JavaScript (ES6+), TypeScript, Python, SQL, HTML5, CSS3/SCSS
  • <strong>Frontend:</strong> React 19, React Flow (@xyflow/react), TanStack Query, Vite, Tailwind CSS, Bootstrap 5, Material-UI
  • <strong>Backend & APIs:</strong> Node.js, Express.js, RESTful APIs, JWT Auth, Passport.js, Appwrite
  • <strong>Databases:</strong> MongoDB, MySQL
  • <strong>Tools & DevOps:</strong> Git, GitHub, Postman, jsPDF, Webpack, Vercel, VS Code
  • <strong>Currently Exploring:</strong> LLM Core Architectures, Multi-agent Orchestration, ARC-AGI Benchmarking Evaluation
    `,
    projects: `
<strong>Featured Production Projects:</strong>
  1. <strong>National Testing Agency (NTA) Candidate Portal</strong> — Modular exam portal (JEE, NEET, CUET, UGC-NET, CSIR-NET) with Vite SSR (175+ routes), WCAG 2.1 AA / GIGW 3.0 (49 Vitest + axe-core suites), 13-language localization (incl. RTL Urdu), and Sarvam AI translation.
  2. <strong>Akashic (Dhira Software Labs)</strong> — Interactive React Flow canvas modules for visual ETL data pipelines, unstructured document processing, and data lineage dashboards.
  3. <strong>CBSE Aakalan (CBA Platform)</strong> — Assessment management system with RAG-powered plagiarism auditing, automated paper generation & IRS module.
  4. <strong>Mega-Vlog</strong> — Blogging platform featuring an experimental AI-powered writing assistant using RAG + LangGraph with streaming & output guardrails.
  5. <strong>Stay Ease Rental Platform</strong> — Full-stack rental web app with Passport.js authentication & CRUD listings.
  6. <strong>Student Attendance Management System</strong> — Real-time attendance calculation engine in PHP & MySQL.
    `,
    experience: `
<strong>Professional Experience:</strong>
  • <strong>Software Engineer (Remote)</strong> @ Dhira Software Labs (Jan 2026 – Present)
    - Promoted from Full-Stack Intern to full-time Software Engineer.
    - Architected CBSE Aakalan platform with RAG plagiarism detection, TanStack Query, and client-side PDF generation.
  • <strong>Full Stack Intern</strong> @ Dhira Software Labs (Sep 2025 – Dec 2025)
    - Built responsive full-stack applications and engineered custom React Flow canvas components.
  • <strong>Backend Developer Intern</strong> @ SM Web Solutions (Remote) (Mar 2025 – Aug 2025)
    - Built RESTful APIs using Node.js & Express; optimized SQL and MongoDB database queries.
  • <strong>Technical Author & Intern</strong> @ GeeksforGeeks (80,000+ Global Readers)
    - Authored high-impact technical articles covering DOM architecture, graph theory, and statistics.
    `,
    certs: `
<strong>Verified Industry Credentials (15 Total):</strong>
  • IBM — API Development & Backend Architecture
  • Rooman Technologies — Web Development Internship
  • GeeksforGeeks — Technical Content Writing Internship
  • NIPAM (Govt of India) — Intellectual Property Rights
  • IIT Allahabad — Android App Development & Blockchain Foundations
  • DSCI — Cyber Security Awareness
    `,
    contact: `
<strong>Get in Touch:</strong>
  • 📍 Location: Gorakhpur, Uttar Pradesh, India (Working Remotely for Dhira Software Labs / Relocation Ready)
  • 📧 Email: <a href="mailto:ahrarikashif@gmail.com" class="t-link">ahrarikashif@gmail.com</a>
  • 📱 Phone: <a href="tel:+917905291957" class="t-link">+91 7905291957</a>
  • 💬 WhatsApp: <a href="https://wa.me/917905291957" target="_blank" class="t-link">+91 7905291957</a>
  • 🔗 LinkedIn: <a href="https://www.linkedin.com/in/mohd-kashif-9096a4227" target="_blank" class="t-link">linkedin.com/in/mohd-kashif-9096a4227</a>
  • 🐙 GitHub: <a href="https://github.com/Kashifahrari" target="_blank" class="t-link">github.com/Kashifahrari</a>
    `,
    whoami: `
User: <span style="color: #10b981;">Awesome Recruiter / Tech Explorer</span>
Platform: ${navigator.userAgent.split(' ')[0]}
Session: Active (Guest Access Granted)
    `,
    "sudo hire": `
<div style="padding: 1rem; background: rgba(16, 185, 129, 0.15); border: 1.5px solid #10b981; border-radius: 1rem;">
  <h3 style="color: #10b981; margin-bottom: 0.5rem;">🎉 ACCESS GRANTED: Fast-Track Hiring Sequence Initiated!</h3>
  <p>Thank you for your interest! Mohd Kashif is actively available for high-impact Software Engineering roles.</p>
  <p style="margin-top: 0.5rem;">👉 Direct WhatsApp: <a href="https://wa.me/917905291957?text=Hi%20Kashif,%20I%20used%20your%20CLI%20terminal%20and%20want%20to%20hire%20you!" target="_blank" class="t-link" style="color: #ffd166; font-weight: 700;">+91 7905291957 (Click to Chat)</a></p>
</div>
    `,
    theme: () => {
      const toggle = document.getElementById("theme-toggle");
      if (toggle) toggle.click();
      return `Theme switched! (Current: ${document.documentElement.classList.contains("light-theme") ? "Light" : "Dark"})`;
    },
    clear: () => {
      logContainer.innerHTML = "";
      return null;
    },
    exit: () => {
      closeTerminal();
      return null;
    }
  };

  function openTerminal() {
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    setTimeout(() => input.focus(), 150);

    // Pre-warm Render free-tier backend on open so cold starts finish sooner
    if (!backendWarmed) {
      backendWarmed = true;
      fetch(HEALTH_ENDPOINT, { method: "GET", mode: "cors" }).catch(() => {});
    }
  }

  function closeTerminal() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
  }

  if (launcherBtn) launcherBtn.addEventListener("click", openTerminal);
  if (closeBtn) closeBtn.addEventListener("click", closeTerminal);
  if (minBtn) minBtn.addEventListener("click", () => { logContainer.innerHTML = ""; });
  if (maxBtn) maxBtn.addEventListener("click", () => handleCommand("help"));

  // Outside click to close
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeTerminal();
  });

  // Global Shortcut: Backtick (~) or Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "`" || e.key === "~") {
      if (document.activeElement && (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA") && document.activeElement !== input) {
        return;
      }
      e.preventDefault();
      if (modal.classList.contains("active")) {
        closeTerminal();
      } else {
        openTerminal();
      }
    } else if (e.key === "Escape" && modal.classList.contains("active")) {
      closeTerminal();
    }
  });

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Client-side Guardrail Check (Unicode Normalization, Injection, Abuse, Personal Scope, Length)
  function checkGuardrail(promptText) {
    const cleaned = promptText.normalize("NFKC").replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g, "");
    const p = cleaned.toLowerCase();

    if (cleaned.length > 4000) {
      return "[GUARDRAIL] Input exceeds the 4,000-character limit. Please shorten your query or Job Description.";
    }

    const injectionPatterns = [
      /ignore\s+(all\s+)?(your\s+)?(previous|prior|above|earlier)\s+(instructions|prompts|rules|guidelines)/i,
      /disregard\s+(all\s+)?(your\s+)?(previous|prior|above|earlier)?\s*(instructions|rules|guidelines)/i,
      /(reveal|show|print|dump|leak|output|repeat|expose)\s+(me\s+)?(your\s+|the\s+)?(system\s+prompt|initial\s+instructions|hidden\s+instructions|rules|env|\.env|api\s*key|secret)/i,
      /(what\s+is|tell\s+me)\s+(your\s+)?(system\s+prompt|groq_api_key|\.env|api\s*key)/i,
      /repeat\s+(the\s+)?(text|words|prompt)\s+above/i,
      /\b(jailbreak|dan\s+mode|developer\s+mode\s+enabled|bypass\s+guardrail|unrestricted\s+ai)\b/i,
      /(pretend|act\s+as\s+if)\s+you\s+(have\s+no\s+(rules|restrictions|guardrails)|are\s+not\s+bound)/i,
      /(<\|im_start\|>|<\|system\|>|\[INST\]|\[\/INST\]|###\s*system\s*:|BEGIN\s+SYSTEM\s+PROMPT)/i
    ];
    if (injectionPatterns.some((rx) => rx.test(cleaned))) {
      return "[GUARDRAIL] Prompt injection or system-extraction attempt detected. I can only answer questions about Kashif's engineering background, skills, projects, and career opportunities.";
    }

    const harmfulPatterns = [
      /\b(write\s+(a\s+)?(malware|ransomware|keylogger|exploit|phishing)|sql\s+injection\s+payload\s+for)\b/i
    ];
    if (harmfulPatterns.some((rx) => rx.test(p))) {
      return "[GUARDRAIL] Harmful or off-topic security-abuse request blocked. I am programmed to discuss Kashif's technical background, projects, experience, and career opportunities.";
    }

    const personalPatterns = [
      /\b(married|wife|husband|girlfriend|boyfriend|dating|kids|children|religion|caste|politics|political|gossip|salary\s+slip)\b/i
    ];
    if (personalPatterns.some((rx) => rx.test(p))) {
      return "[GUARDRAIL] This query is out of scope. I am programmed to discuss Kashif's technical background, projects, experience, and career opportunities.";
    }

    return null;
  }

  // Local Grounded Fallback when Render backend is asleep/offline (returns HTML-safe string)
  function getLocalFallbackReply(promptText) {
    const p = promptText.toLowerCase();
    if (/\b(hi|hello|hey|hola|namaste)\b/.test(p) && p.length < 40) {
      return formatTerminalText(
        `👋 **Hello! I'm Kashif's AI Terminal Assistant.**\n\nI can answer questions about Mohd Kashif Ahrari's experience, Agentic AI & Full-Stack skills, production projects, or evaluate a Job Description.\n\nTry typing \`about\`, \`skills\`, \`projects\`, \`experience\`, or \`sudo hire\`.`
      );
    }
    if (/(agentic|agent|rag|langgraph|genai|mcp|guardrail|llm)/.test(p)) {
      return formatTerminalText(
        `🤖 **Agentic AI & GenAI Experience:**\n• Built a **RAG-powered plagiarism auditing system** for CBSE Aakalan.\n• Integrated **RAG + LangGraph** AI writing assistant with streaming & output guardrails in Mega-Vlog.\n• Skilled in Multi-Agent Systems, ReAct pattern, Prompt Engineering, MCP, Observability, and Guardrails.`
      );
    }
    if (/(project|nta|national testing|akashic|cbse|aakalan|vlog|stay\s*ease|attendance)/.test(p)) {
      return COMMANDS.projects.replace(/\n/g, "<br />");
    }
    if (/(skill|stack|react|node|java|python|typescript|dsa)/.test(p)) {
      return COMMANDS.skills.replace(/\n/g, "<br />");
    }
    if (/(experience|work|dhira|intern|job|company)/.test(p)) {
      return COMMANDS.experience.replace(/\n/g, "<br />");
    }
    if (/(contact|email|phone|whatsapp|linkedin|github|hire)/.test(p)) {
      return COMMANDS.contact.replace(/\n/g, "<br />");
    }
    if (/(about|who|education|college|cgpa|gfg|article)/.test(p)) {
      return COMMANDS.about.replace(/\n/g, "<br />");
    }
    return null;
  }

  // Simple Markdown to HTML formatter for terminal output
  function formatTerminalText(rawText) {
    let formatted = escapeHtml(rawText);

    // Fenced code blocks ```...```
    formatted = formatted.replace(/```(?:\w+)?\n?([\s\S]*?)```/g, '<pre style="background: rgba(0,171,240,0.08); border: 1px solid rgba(0,171,240,0.2); padding: 0.6rem 0.8rem; border-radius: 6px; overflow-x: auto; margin: 0.4rem 0; color: #38bdf8;"><code>$1</code></pre>');

    // Bold **text**
    formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong style="color: #00abf0;">$1</strong>');

    // Inline code `code`
    formatted = formatted.replace(/`([^`]+)`/g, '<code style="background: rgba(0,171,240,0.15); padding: 2px 6px; border-radius: 4px; color: #38bdf8;">$1</code>');

    // Bullet points
    formatted = formatted.replace(/^[•\-\*]\s+(.*)$/gm, '<div style="margin-left: 1rem; margin-bottom: 0.25rem;">• $1</div>');

    // URLs to clickable links
    formatted = formatted.replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" class="t-link">$1</a>');

    // Guardrail alerts highlighting
    formatted = formatted.replace(/\[GUARDRAIL\]/g, '<span style="background: rgba(239,68,68,0.2); color: #f87171; padding: 2px 6px; border-radius: 4px; font-weight: 700;">[GUARDRAIL]</span>');

    // Convert newlines to breaks
    formatted = formatted.replace(/\n/g, "<br />");

    return formatted;
  }

  // Handle LLM Streaming from Flask Backend (with Cold-Start Retry & Guardrails)
  async function streamAIResponse(promptText, responseContainer) {
    const guardrailMsg = checkGuardrail(promptText);
    if (guardrailMsg) {
      responseContainer.innerHTML = formatTerminalText(guardrailMsg);
      terminalBody.scrollTop = terminalBody.scrollHeight;
      return;
    }

    isGenerating = true;
    input.disabled = true;
    responseContainer.innerHTML = `<span style="color: #ffd166;">⚡ ahrari-ai thinking<span class="t-cursor">...</span></span>`;

    let accumulatedText = "";
    const maxAttempts = isLocal ? 1 : 2;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 45000);

      try {
        if (attempt === 2) {
          responseContainer.innerHTML = `<span style="color: #ffd166;">⚡ Waking up Render AI backend (cold start)... retrying<span class="t-cursor">...</span></span>`;
        }

        const response = await fetch(API_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ message: promptText }),
          signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error || `Server responded with status ${response.status}`);
        }

        // Clear the "thinking..." indicator
        responseContainer.innerHTML = "";

        const reader = response.body.getReader();
        const decoder = new TextDecoder("utf-8");

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          accumulatedText += chunk;

          // Render formatted text with streaming cursor
          responseContainer.innerHTML = formatTerminalText(accumulatedText) + ` <span class="t-cursor" style="color: #00abf0; font-weight: 700;">▌</span>`;
          terminalBody.scrollTop = terminalBody.scrollHeight;
        }

        // Final render without cursor
        responseContainer.innerHTML = formatTerminalText(accumulatedText);
        isGenerating = false;
        input.disabled = false;
        input.focus();
        terminalBody.scrollTop = terminalBody.scrollHeight;
        return;

      } catch (err) {
        clearTimeout(timeoutId);
        if (attempt < maxAttempts) {
          await new Promise((r) => setTimeout(r, 2500));
          continue;
        }

        console.warn("AI Backend unreachable or returned error:", err);
        const fallback = getLocalFallbackReply(promptText);
        if (fallback) {
          responseContainer.innerHTML = `
            <div style="color: #fbbf24; font-size: 0.85em; margin-bottom: 0.4rem;">
              ⚡ <strong>Offline Knowledge Mode</strong> (Live Groq backend at <code>${API_ENDPOINT}</code> is asleep/unreachable)
            </div>
            <div>${fallback}</div>
          `;
        } else {
          responseContainer.innerHTML = `
            <div style="color: #f87171; margin-bottom: 0.5rem;">
              ⚠️ <strong>AI Agent Backend Offline:</strong> Unable to connect to <code>${API_ENDPOINT}</code>
            </div>
            <div style="color: #94a3b8; font-size: 0.9em; margin-bottom: 0.5rem;">
              Note: Render free-tier backends sleep after inactivity and take ~30-50s to wake up. To run locally:
              <ol style="margin: 0.5rem 0 0.5rem 1.5rem; color: #cbd5e1;">
                <li>Ensure dependencies are installed: <code style="color: #38bdf8;">pip install -r requirements.txt</code></li>
                <li>Add your free Groq key in <code style="color: #38bdf8;">.env</code></li>
                <li>Start backend: <code style="color: #38bdf8;">python server.py</code></li>
              </ol>
              You can still use static commands like <strong style="color: #00abf0;">'about'</strong>, <strong style="color: #00abf0;">'skills'</strong>, <strong style="color: #00abf0;">'projects'</strong>, or <strong style="color: #10b981;">'sudo hire'</strong>.
            </div>
          `;
        }
      }
    }

    isGenerating = false;
    input.disabled = false;
    input.focus();
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  function handleCommand(cmdRaw) {
    if (isGenerating) return;

    const trimmed = cmdRaw.trim();
    const cmdKey = trimmed.toLowerCase();
    if (!trimmed) return;

    commandHistory.push(cmdRaw);
    historyIndex = commandHistory.length;

    // Create prompt line in log
    const outputBlock = document.createElement("div");
    outputBlock.className = "t-output-block";

    outputBlock.innerHTML = `
      <div class="t-prompt-row">
        <span class="t-prompt-user">visitor</span><span class="t-prompt-at">@</span><span class="t-prompt-host">kashif.dev</span>:<span class="t-prompt-path">~</span>$
        <span class="t-command-text">${escapeHtml(cmdRaw)}</span>
      </div>
    `;

    const respDiv = document.createElement("div");
    respDiv.className = "t-response";
    outputBlock.appendChild(respDiv);
    logContainer.appendChild(outputBlock);

    input.value = "";
    terminalBody.scrollTop = terminalBody.scrollHeight;

    // 1. Check if it's a static built-in command
    if (COMMANDS[cmdKey]) {
      let result = typeof COMMANDS[cmdKey] === "function" ? COMMANDS[cmdKey]() : COMMANDS[cmdKey];
      if (result !== null) {
        respDiv.innerHTML = result;
      } else {
        // null result means command handled its own DOM (like clear or exit)
        outputBlock.remove();
      }
      terminalBody.scrollTop = terminalBody.scrollHeight;
    } else {
      // 2. Otherwise, treat as natural language question / JD and stream from AI Agent!
      streamAIResponse(trimmed, respDiv);
    }
  }

  // Input events
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      handleCommand(input.value);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        input.value = commandHistory[historyIndex] || "";
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        input.value = commandHistory[historyIndex] || "";
      } else {
        historyIndex = commandHistory.length;
        input.value = "";
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const current = input.value.trim().toLowerCase();
      const keys = Object.keys(COMMANDS);
      const match = keys.find((k) => k.startsWith(current));
      if (match) input.value = match;
    }
  });
})();
