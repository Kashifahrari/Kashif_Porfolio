import type { AIAgentMessage, AIBackendStatus } from "../types";

export const DEFAULT_BACKEND_URL =
  (import.meta.env.VITE_AI_BACKEND_URL as string) || "https://kashif-porfolio.onrender.com";

export interface StreamOptions {
  prompt: string;
  history?: AIAgentMessage[];
  onChunk: (chunk: string, fullText: string) => void;
  onStatusChange?: (status: AIBackendStatus) => void;
  signal?: AbortSignal;
}

// Comprehensive Portfolio Grounding Knowledge
const KASHIF_KNOWLEDGE = {
  about: `Mohd Kashif Ahrari is a Software Engineer & Agentic AI / Full-Stack Developer at Dhira Software Labs (promoted from Full-Stack Intern).
• Education: B.E in Computer Science & Engineering from Cambridge Institute of Technology (8.66 CGPA / 86.6%, 2021 – 2025)
• Published Technical Author on GeeksforGeeks with 80,000+ global readers.
• Specialization: Agentic AI, RAG, LangGraph, Multi-Agent Systems, React 19, TypeScript, React Flow (@xyflow/react), TanStack Query, Node.js, Express, Java (DSA), MongoDB, and MySQL.`,

  articles: `Mohd Kashif Ahrari is a published Technical Author on GeeksforGeeks with 80,000+ readers across in-depth guides:
1. "JavaScript HTML DOM Manipulation & Architecture" (80K+ Reads 🔥) — Comprehensive guide on Event Flow, Capturing, Bubbling, and DOM Web APIs. (https://www.geeksforgeeks.org/javascript-html-dom/)
2. "Chi-Square (Χ²) Test in Statistics" — In-depth guide to goodness-of-fit, test of independence, and mathematical computing.
3. "Fundamentals of Graph Theory" — Vertices, edges, planar graphs, Eulerian/Hamiltonian cycles, and graph algorithms.
4. "Estimation in Statistical Inference" — Point estimation vs confidence intervals and Maximum Likelihood Estimation (MLE).
5. "JavaScript Closures Deep Dive" (12K+ Reads) — Scope chains, lexical environments, and modern JS memory patterns.
6. "React Flow: Custom Node Editor" (8K+ Reads) — Interactive node-based editors with @xyflow/react.
7. "Common Debugging Techniques in JS" — Source maps, memory leak profiling, and callstack analysis.

GFG Author Profile: https://www.geeksforgeeks.org/profile/mohd_kashif_ahrari?tab=articles&page=1`,

  projects: `Featured Production Projects engineered by Kashif:
1. National Testing Agency (NTA) Candidate Portal — Modular exam portal (JEE, NEET, CUET, UGC-NET, CSIR-NET) built with React 19, TypeScript, Vite (SSR, 175+ pre-rendered routes), TanStack Query, and SCSS. Features WCAG 2.1 AA / GIGW 3.0 accessibility (49 Vitest + axe-core test suites), 13-language localization (incl. RTL Urdu), Sarvam AI translation, and Ask NTA streaming assistance.
2. Akashic (Dhira Software Labs) — Interactive React Flow canvas modules for visual ETL data pipeline construction, unstructured document processing, and data lineage/governance workflows.
3. CBSE Aakalan (CBA Platform) — Enterprise assessment platform for CBSE at Dhira Software Labs built with React 19, TypeScript, RAG, Node.js, TanStack Query, Tiptap, Vitest, and jsPDF. Features dual-mode paper creation, Item Response Sheet (IRS) module, and RAG-powered plagiarism detection.
4. Mega-Vlog — Full-stack blogging platform powered by React, Tailwind CSS, Appwrite, and an experimental AI-powered writing assistant using RAG + LangGraph with streaming responses and output guardrails.
5. Stay Ease Rental Platform — Full-stack rental web app with Passport.js authentication, MongoDB, and full CRUD listings.
6. Student Attendance Management System — Real-time attendance calculation and reporting engine in PHP & MySQL.`,

  skills: `Core Technical Competencies:
• AI / GenAI Engineering: Agentic AI, RAG (Retrieval-Augmented Generation), LangGraph, Multi-Agent Systems, ReAct Pattern, Prompt Engineering, Streaming Responses, Tokenization, MCP (Model Context Protocol), Eval, Observability, Guardrails
• Languages: Java (DSA & OOP), JavaScript (ES6+), TypeScript, Python, SQL, HTML5, CSS3/SCSS
• Frontend: React 19, React Flow (@xyflow/react), TanStack Query, Vite, Tailwind CSS, Bootstrap 5, Material-UI
• Backend & APIs: Node.js, Express.js, RESTful APIs, JWT Auth, Passport.js, Appwrite
• Databases: MongoDB, MySQL
• Currently Exploring: LLM Core Architectures, Multi-agent Orchestration, ARC-AGI Benchmarking Evaluation
• AI-Assisted Productivity: Comfortable using ChatGPT and GitHub Copilot to accelerate shipping velocity without compromising core code quality.`,

  experience: `Professional Experience:
1. Dhira Software Labs Pvt. Ltd. (Sep 2025 – Present)
   • Software Engineer (Full-time): Jan 2026 – Present
     - Fast-tracked to Software Engineer role following a high-impact internship performance.
     - Built scalable full-stack applications with React frontend architectures and Node.js microservices.
     - Architected interactive canvas frontend modules utilizing React Flow for complex workflow rendering.
   • Full Stack Intern: Sep 2025 – Dec 2025
     - Engineered custom canvas components using React Flow and integrated responsive design systems.
2. SM WEB SOLUTIONS PVT. LTD. (Remote) (Mar 2025 – Aug 2025)
   • Backend Developer Intern
     - Built and integrated RESTful APIs using Node.js and Express to power core application logic.
     - Designed, benchmarked, and optimized SQL and MongoDB queries to enhance database execution speed.
     - Executed full CRUD operations and data modeling across MySQL and MongoDB.
3. Published Technical Author & Intern — GeeksforGeeks (80,000+ readers).`,

  education: `Educational Qualifications:
• B.E in Computer Science & Engineering (2021 – 2025)
  Cambridge Institute of Technology, Bangalore
  CGPA: 8.66 / 10 (86.6%)
• Focus Areas: Data Structures & Algorithms, Database Management Systems, Computer Networks, Operating Systems, Web Technologies.`,

  certs: `Verified Certifications & Credentials:
1. IBM - API Development & Backend Architecture
2. Rooman Technologies - Web Developer Internship
3. SM Web Solutions - Backend Intern Certificate
4. GeeksforGeeks - Technical Content Writing Internship (80,000+ Readers)
5. IIT Allahabad - Android App Development & Blockchain Foundations
6. NIPAM (Govt of India) - Intellectual Property Rights & Patents
7. DSCI - Cyber Security Awareness
8. HackerRank - Problem Solving & React.js (5-Star)`,

  contact: `Contact & Collaboration Details:
• Email: ahrarikashif@gmail.com
• Phone / WhatsApp: +91 79052 91957 (https://wa.me/917905291957)
• LinkedIn: https://www.linkedin.com/in/mohd-kashif-9096a4227
• GeeksforGeeks: https://www.geeksforgeeks.org/profile/mohd_kashif_ahrari?tab=articles&page=1
• GitHub: https://github.com/Kashifahrari`,

  hire: `Why Hire Mohd Kashif Ahrari?
1. Agentic AI & RAG Engineering: Practical hands-on experience building RAG-powered plagiarism auditing in CBSE Aakalan and LangGraph AI writing assistants with streaming and output guardrails in Mega-Vlog.
2. Production Proven: Fast-tracked promotion to Software Engineer at Dhira Software Labs delivering real enterprise applications.
3. Deep Technical Knowledge: 80K+ global readers on GeeksforGeeks, demonstrating clear architectural thinking and communication.
4. Modern Full Stack: React 19, TypeScript, React Flow, Node.js, Express, TanStack Query, and robust SQL/NoSQL databases.
5. Fast Learner & Problem Solver: 8.66 CGPA, Java DSA problem solving, and disciplined engineering fundamentals.
6. Immediate Availability: Open for full-time roles & engineering collaborations!
Contact directly: ahrarikashif@gmail.com | +91 79052 91957`,
};

/**
 * Health check to detect if Render backend is online, waking up, or unreachable
 */
export async function checkBackendHealth(
  timeoutMs = 7000
): Promise<{ status: AIBackendStatus; latencyMs?: number }> {
  const url = DEFAULT_BACKEND_URL.replace(/\/+$/, "");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const startTime = Date.now();

  try {
    const res = await fetch(`${url}/api/chat`, {
      method: "POST",
      signal: controller.signal,
      headers: { "Content-Type": "application/json", Accept: "*/*" },
      body: JSON.stringify({ message: "ping", prompt: "ping" }),
    }).catch(() =>
      fetch(`${url}/health`, {
        method: "GET",
        signal: controller.signal,
      })
    );

    clearTimeout(timer);
    const latencyMs = Date.now() - startTime;

    if (res && (res.ok || res.status === 405 || res.status === 200)) {
      return { status: "online", latencyMs };
    }
    return { status: "offline" };
  } catch (err: unknown) {
    clearTimeout(timer);
    if (err instanceof Error && err.name === "AbortError") {
      return { status: "waking_up" };
    }
    return { status: "offline" };
  }
}


/**
 * Client-side Guardrail Check (Unicode Normalization, Length, Prompt Injection, Scope)
 */
export function checkClientGuardrail(prompt: string): string | null {
  const cleaned = prompt.normalize("NFKC").replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g, "");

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
    /(<\|im_start\|>|<\|system\|>|\[INST\]|\[\/INST\]|###\s*system\s*:|BEGIN\s+SYSTEM\s+PROMPT)/i,
  ];
  if (injectionPatterns.some((rx) => rx.test(cleaned))) {
    return "[GUARDRAIL] Prompt injection or system-extraction attempt detected. I can only answer questions about Kashif's engineering background, skills, projects, and career opportunities.";
  }

  const harmfulPatterns = [
    /\b(write\s+(a\s+)?(malware|ransomware|keylogger|exploit|phishing)|sql\s+injection\s+payload\s+for)\b/i,
  ];
  if (harmfulPatterns.some((rx) => rx.test(cleaned))) {
    return "[GUARDRAIL] Harmful or off-topic security-abuse request blocked. I am programmed to discuss Kashif's technical background, projects, experience, and career opportunities.";
  }

  const personalPatterns = [
    /\b(married|wife|husband|girlfriend|boyfriend|dating|kids|children|religion|caste|politics|political|gossip|salary\s+slip)\b/i,
  ];
  if (personalPatterns.some((rx) => rx.test(cleaned))) {
    return "[GUARDRAIL] This query is out of scope. I am programmed to discuss Kashif's technical background, projects, experience, and career opportunities.";
  }

  return null;
}

/**
 * Streams AI completion from the live Render backend or intelligent fallback
 */
export async function streamAIReply({
  prompt,
  history = [],
  onChunk,
  onStatusChange,
  signal,
}: StreamOptions): Promise<string> {
  const guardrailHit = checkClientGuardrail(prompt);
  if (guardrailHit) {
    onChunk(guardrailHit, guardrailHit);
    return guardrailHit;
  }
  const baseUrl = DEFAULT_BACKEND_URL.replace(/\/+$/, "");
  const endpoints = [
    `${baseUrl}/api/chat`,
    `${baseUrl}/api/agent/stream`,
    `${baseUrl}/chat`,
    `${baseUrl}/api/agent`,
  ];

  onStatusChange?.("connecting");

  let accumulated = "";

  // Attempt live Render backend connection if valid external URL is configured
  if (!baseUrl.includes("example.com") && !baseUrl.includes("localhost:0")) {
    for (const endpoint of endpoints) {
      if (signal?.aborted) throw new DOMException("Aborted", "AbortError");

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "text/event-stream, application/json, text/plain, */*",
          },
          body: JSON.stringify({
            prompt,
            message: prompt,
            messages: [...history, { role: "user", content: prompt }],
            stream: true,
          }),
          signal,
        });

        if (!response.ok && response.status !== 404) {
          throw new Error(`Server responded with ${response.status}: ${response.statusText}`);
        }

        if (response.status === 404) continue;

        onStatusChange?.("streaming");

        // Handle SSE / chunk stream
        if (response.body) {
          const reader = response.body.getReader();
          const decoder = new TextDecoder("utf-8");
          let doneReading = false;

          while (!doneReading) {
            const { value, done } = await reader.read();
            if (done) {
              doneReading = true;
              break;
            }

            const rawChunk = decoder.decode(value, { stream: true });
            const parsedText = parseStreamChunk(rawChunk);

            if (parsedText) {
              accumulated += parsedText;
              onChunk(parsedText, accumulated);
            }
          }

          if (accumulated.trim().length > 0) {
            onStatusChange?.("online");
            return accumulated;
          }
        }

        // Fallback JSON response
        const jsonData = await response.json().catch(() => null);
        if (jsonData) {
          const text =
            jsonData.response ||
            jsonData.reply ||
            jsonData.message ||
            jsonData.content ||
            JSON.stringify(jsonData);
          accumulated = text;
          onChunk(text, accumulated);
          onStatusChange?.("online");
          return accumulated;
        }
      } catch (err: unknown) {
        if (err instanceof Error && err.name === "AbortError") throw err;
        // Continue trying fallback endpoints
      }
    }
  }

  // Local Grounded AI Knowledge Streamer
  onStatusChange?.("offline");
  return streamLocalFallback(prompt, onChunk, signal);
}

function parseStreamChunk(chunk: string): string {
  if (!chunk.includes("data:")) {
    return chunk;
  }

  const lines = chunk.split("\n");
  let result = "";

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith(":")) continue;

    if (trimmed.startsWith("data:")) {
      const dataStr = trimmed.replace(/^data:\s*/, "");
      if (dataStr === "[DONE]") continue;

      try {
        const parsed = JSON.parse(dataStr);
        if (parsed.choices?.[0]?.delta?.content) {
          result += parsed.choices[0].delta.content;
        } else if (parsed.text) {
          result += parsed.text;
        } else if (parsed.response) {
          result += parsed.response;
        } else if (parsed.content) {
          result += parsed.content;
        } else if (typeof parsed === "string") {
          result += parsed;
        }
      } catch {
        result += dataStr;
      }
    }
  }

  return result || chunk;
}

/**
 * Intelligent Semantic / Keyword Answer Generator for Local Knowledge Engine
 */
async function streamLocalFallback(
  prompt: string,
  onChunk: (chunk: string, full: string) => void,
  signal?: AbortSignal
): Promise<string> {
  const p = prompt.toLowerCase();
  let response = "";

  // Guardrail Scope Filter: Reject irrelevant personal inquiries
  if (
    p.includes("married") ||
    p.includes("wife") ||
    p.includes("dating") ||
    p.includes("girlfriend") ||
    p.includes("kids") ||
    p.includes("religion") ||
    p.includes("politics") ||
    p.includes("gossip")
  ) {
    response = `[GUARDRAIL] This query is out of scope. I am programmed to discuss Kashif's technical background, projects, experience, and career opportunities.`;
  } else if (
    p.includes("agentic") ||
    p.includes("agent") ||
    p.includes("rag") ||
    p.includes("langgraph") ||
    p.includes("genai") ||
    p.includes("multi-agent") ||
    p.includes("react pattern") ||
    p.includes("mcp") ||
    p.includes("guardrail") ||
    p.includes("token")
  ) {
    response = `🤖 **Agentic AI & GenAI Engineering Expertise:**\n\nMohd Kashif specializes in resilient, production-grade Agentic and Generative AI systems:\n\n• **Agentic AI & Orchestration:** LangGraph state graphs, multi-agent systems, and the ReAct (Reason + Act) pattern.\n• **RAG (Retrieval-Augmented Generation):** Built RAG-powered plagiarism auditing in CBSE Aakalan and an experimental AI writing assistant in Mega-Vlog.\n• **Streaming & Safety Guardrails:** Token streaming pipelines, output guardrails, and tokenization budget optimization.\n• **Standards & Evaluation:** Model Context Protocol (MCP), LLM evaluation frameworks, and observability tracing.\n• **Currently Exploring:** LLM core architectures, multi-agent autonomous orchestration, and ARC-AGI benchmarking.`;
  } else if (
    p.includes("article") ||
    p.includes("wrote") ||
    p.includes("write") ||
    p.includes("writer") ||
    p.includes("geeks") ||
    p.includes("gfg") ||
    p.includes("publish") ||
    p.includes("publication") ||
    p.includes("dom") ||
    p.includes("chi-square") ||
    p.includes("graph theory")
  ) {
    response = `✍️ **GeeksforGeeks Technical Publications & Articles**\n\nMohd Kashif Ahrari has published multiple high-impact technical articles on GeeksforGeeks reaching **over 80,000+ readers**:\n\n1. **"JavaScript HTML DOM Manipulation & Architecture"** (80K+ Reads 🔥)\n   • Detailed guide covering Event Bubbling, Event Capturing, and optimal DOM Web API rendering patterns.\n   • Link: [Read on GeeksforGeeks](https://www.geeksforgeeks.org/javascript-html-dom/)\n\n2. **"Chi-Square (Χ²) Test in Statistics"**\n   • In-depth mathematical statistics guide on Goodness-of-Fit and hypothesis testing.\n\n3. **"Fundamentals of Graph Theory"**\n   • Comprehensive breakdown of graph traversal (BFS, DFS), Dijkstra's shortest path, Eulerian cycles, and tree structures.\n\n4. **"JavaScript Closures Deep Dive"** (12K+ Reads)\n   • Explaining execution contexts, lexical scoping, and memory management.\n\n5. **"React Flow: Custom Node Editor"** (8K+ Reads)\n   • Building interactive node editors with state persistence in @xyflow/react.\n\n👉 *View his complete author portfolio:* [geeksforgeeks.org/profile/mohd_kashif_ahrari](https://www.geeksforgeeks.org/profile/mohd_kashif_ahrari?tab=articles&page=1)`;
  } else if (
    p.includes("why hire") ||
    p.includes("hire") ||
    p.includes("recruit") ||
    p.includes("candidate") ||
    p.includes("strength") ||
    p.includes("exceptional")
  ) {
    response = `🌟 **Why Hire Mohd Kashif Ahrari?**\n\n${KASHIF_KNOWLEDGE.hire}`;
  } else if (
    p.includes("project") ||
    p.includes("nta") ||
    p.includes("national testing") ||
    p.includes("akashic") ||
    p.includes("cbse") ||
    p.includes("aakalan") ||
    p.includes("stay ease") ||
    p.includes("stayease") ||
    p.includes("vlog") ||
    p.includes("attendance") ||
    p.includes("build")
  ) {
    response = `🚀 **Featured Production Projects Engineered by Kashif:**\n\n${KASHIF_KNOWLEDGE.projects}\n\n*Tip: You can ask me for a deeper architectural breakdown of any project (e.g. CBSE Aakalan with RAG plagiarism audit or Mega-Vlog with LangGraph AI assistant)!*`;
  } else if (
    p.includes("skill") ||
    p.includes("stack") ||
    p.includes("tech") ||
    p.includes("react") ||
    p.includes("typescript") ||
    p.includes("node") ||
    p.includes("dsa") ||
    p.includes("java")
  ) {
    response = `⚡ **Technical Stack & Core Competencies:**\n\n${KASHIF_KNOWLEDGE.skills}`;
  } else if (
    p.includes("experience") ||
    p.includes("role") ||
    p.includes("dhira") ||
    p.includes("work") ||
    p.includes("job") ||
    p.includes("company") ||
    p.includes("intern")
  ) {
    response = `💼 **Work Experience & Milestones:**\n\n${KASHIF_KNOWLEDGE.experience}`;
  } else if (
    p.includes("education") ||
    p.includes("college") ||
    p.includes("degree") ||
    p.includes("university") ||
    p.includes("cgpa") ||
    p.includes("cambridge") ||
    p.includes("b.e") ||
    p.includes("study")
  ) {
    response = `🎓 **Education & Academic Background:**\n\n${KASHIF_KNOWLEDGE.education}`;
  } else if (
    p.includes("cert") ||
    p.includes("certificate") ||
    p.includes("hackerrank") ||
    p.includes("ibm") ||
    p.includes("cisco") ||
    p.includes("nptel")
  ) {
    response = `🏆 **Certifications & Verified Credentials:**\n\n${KASHIF_KNOWLEDGE.certs}`;
  } else if (
    p.includes("contact") ||
    p.includes("email") ||
    p.includes("phone") ||
    p.includes("whatsapp") ||
    p.includes("linkedin") ||
    p.includes("github") ||
    p.includes("message") ||
    p.includes("reach")
  ) {
    response = `📬 **Get in Touch with Kashif:**\n\n${KASHIF_KNOWLEDGE.contact}`;
  } else if (
    p.includes("who are you") ||
    p.includes("who is") ||
    p.includes("about") ||
    p.includes("summary") ||
    p.includes("intro") ||
    p.includes("hello") ||
    p.includes("hi")
  ) {
    response = `👋 **Hello! I'm Kashif's Interactive Portfolio AI Assistant.**\n\n${KASHIF_KNOWLEDGE.about}\n\nAsk me anything about his Agentic AI projects, technical stack, GeeksforGeeks articles, or why you should hire him!`;
  } else {
    response = `🤖 **Mohd Kashif Ahrari — Software Engineer & Agentic AI Developer**\n\nRegarding: *"${prompt}"*\n\n• **Current Role:** Software Engineer at Dhira Software Labs (React 19, TypeScript, TanStack Query, Node.js)\n• **Agentic AI:** RAG architectures, LangGraph orchestration, multi-agent systems, and output guardrails\n• **Author:** 80,000+ reads on GeeksforGeeks covering DOM architecture & JavaScript\n• **Key Projects:** CBSE Aakalan (with RAG plagiarism detection), Mega-Vlog (with LangGraph AI writing assistant)\n\n💡 *Try asking:*\n• \`ai what is your experience with Agentic AI and LangGraph?\`\n• \`ai tell me about the CBSE Aakalan architecture\`\n• \`ai why hire Kashif?\`\n• \`ai what are your technical skills?\``;
  }

  let accumulated = "";
  const tokens = response.split(/(\s+|\n)/);

  for (const token of tokens) {
    if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
    accumulated += token;
    onChunk(token, accumulated);
    await new Promise((resolve) => setTimeout(resolve, 14));
  }

  return accumulated;
}
