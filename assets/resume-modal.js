/**
 * ===================================================
 * RESUME ATS QUICK-VIEW MODAL ENGINE
 * ===================================================
 */

(function () {
  if (document.getElementById("resumeModalRoot")) return;

  const root = document.createElement("div");
  root.id = "resumeModalRoot";

  root.innerHTML = `
    <div class="resume-modal-overlay" id="resumeModalOverlay" role="dialog" aria-hidden="true">
      <div class="resume-modal-dialog">
        <!-- Header -->
        <div class="resume-modal-header">
          <div class="resume-header-title-group">
            <h2 class="resume-modal-title">Mohd Kashif Ahrari</h2>
            <span class="resume-ats-badge">✨ ATS Score: 98/100</span>
          </div>
          <button class="resume-modal-close" id="resumeCloseBtn" aria-label="Close modal">
            <i class="bx bx-x"></i>
          </button>
        </div>

        <!-- Body -->
        <div class="resume-modal-body">
          <!-- Summary -->
          <div class="resume-section-card">
            <h3 class="resume-section-title"><i class="bx bx-user-pin"></i> Professional Summary</h3>
            <p style="color: #cbd5e1; font-size: 1.35rem;">
              Software Engineer & Agentic AI / Full-Stack Developer at <strong>Dhira Software Labs</strong> and Computer Science graduate from <strong>Cambridge Institute of Technology (8.66 CGPA / 86.6%, 2021 – 2025)</strong>. Proficient in <strong>Agentic AI, RAG, LangGraph, Multi-Agent Systems, React 19, TypeScript, React Flow, Node.js, Express, Java DSA, SQL, and MongoDB</strong>. Published technical author on GeeksforGeeks with <strong>80,000+ global readers</strong>.
            </p>
          </div>

          <!-- Experience -->
          <div class="resume-section-card">
            <h3 class="resume-section-title"><i class="bx bx-briefcase"></i> Experience</h3>
            <div style="display: flex; flex-direction: column; gap: 1.5rem;">
              <div>
                <div class="resume-item-header">
                  <span class="resume-role-title">Software Engineer (Full-Time) & Full-Stack Intern</span>
                  <span class="resume-date-tag">Sep 2025 – Present</span>
                </div>
                <div class="resume-org">Dhira Software Labs Pvt. Ltd. • Remote (Jan 2026 – Present: Software Engineer | Sep 2025 – Dec 2025: Intern)</div>
                <ul class="resume-bullets">
                  <li>Architected the National Testing Agency (NTA) Candidate Portal (JEE, NEET, CUET, UGC-NET, CSIR-NET) with React 19, Vite SSR (175+ routes), WCAG 2.1 AA / GIGW 3.0 accessibility (49 Vitest + axe-core suites), 13-language localization (incl. RTL Urdu), and Sarvam AI translation.</li>
                  <li>Architected CBSE Aakalan (CBA Platform) enterprise assessment suite featuring dual-mode generation and RAG-powered plagiarism detection.</li>
                  <li>Built Akashic &amp; IRS modules with interactive React Flow canvas workflows for visual ETL pipelines, data lineage, and TanStack Query.</li>
                  <li>Engineered client-side high-fidelity PDF synthesis with jsPDF and silent JWT refresh interceptors.</li>
                </ul>
              </div>

              <div>
                <div class="resume-item-header">
                  <span class="resume-role-title">Backend Developer Intern</span>
                  <span class="resume-date-tag">Mar 2025 – Aug 2025</span>
                </div>
                <div class="resume-org">SM WEB SOLUTIONS PVT. LTD. • Remote</div>
                <ul class="resume-bullets">
                  <li>Built and integrated RESTful APIs using Node.js and Express to power core application logic.</li>
                  <li>Designed, benchmarked, and optimized SQL and MongoDB queries to enhance database execution speed.</li>
                  <li>Executed full CRUD operations and data modeling across relational (MySQL) and non-relational databases.</li>
                </ul>
              </div>

              <div>
                <div class="resume-item-header">
                  <span class="resume-role-title">Technical Content Writer & Intern</span>
                  <span class="resume-date-tag">2024 (3-Month Internship)</span>
                </div>
                <div class="resume-org">GeeksforGeeks • Remote</div>
                <ul class="resume-bullets">
                  <li>Authored in-depth technical tutorials covering DOM architecture, statistics, and graph algorithms reaching 80,000+ global readers.</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Education -->
          <div class="resume-section-card">
            <h3 class="resume-section-title"><i class="bx bx-graduation"></i> Education</h3>
            <div class="resume-item-header">
              <span class="resume-role-title">Bachelor of Engineering in Computer Science & Engineering</span>
              <span class="resume-date-tag">2021 – 2025</span>
            </div>
            <div class="resume-org">Cambridge Institute of Technology, Bangalore • VTU</div>
            <p style="color: #cbd5e1; font-size: 1.35rem;">
              <strong>Cumulative CGPA: 8.66 / 10.0 (86.6% Distinction)</strong> • Relevant Coursework: Data Structures & Algorithms, OOPs, Database Management Systems (DBMS), Operating Systems, Computer Networks.
            </p>
          </div>

          <!-- Key Skills -->
          <div class="resume-section-card">
            <h3 class="resume-section-title"><i class="bx bx-code-alt"></i> Technical Competencies</h3>
            <div class="resume-skills-cloud">
              <span class="resume-skill-pill" style="border-color: #00abf0; color: #38bdf8;">Agentic AI</span>
              <span class="resume-skill-pill" style="border-color: #00abf0; color: #38bdf8;">RAG</span>
              <span class="resume-skill-pill" style="border-color: #00abf0; color: #38bdf8;">LangGraph</span>
              <span class="resume-skill-pill" style="border-color: #00abf0; color: #38bdf8;">Multi-Agent Systems</span>
              <span class="resume-skill-pill" style="border-color: #00abf0; color: #38bdf8;">ReAct Pattern</span>
              <span class="resume-skill-pill" style="border-color: #00abf0; color: #38bdf8;">Prompt Engineering</span>
              <span class="resume-skill-pill" style="border-color: #00abf0; color: #38bdf8;">MCP</span>
              <span class="resume-skill-pill" style="border-color: #00abf0; color: #38bdf8;">Guardrails</span>
              <span class="resume-skill-pill">React 19</span>
              <span class="resume-skill-pill">TypeScript</span>
              <span class="resume-skill-pill">React Flow</span>
              <span class="resume-skill-pill">Node.js</span>
              <span class="resume-skill-pill">Express.js</span>
              <span class="resume-skill-pill">Java (DSA)</span>
              <span class="resume-skill-pill">SQL / MySQL</span>
              <span class="resume-skill-pill">MongoDB</span>
              <span class="resume-skill-pill">Tailwind CSS</span>
              <span class="resume-skill-pill">TanStack Query</span>
              <span class="resume-skill-pill">REST APIs</span>
              <span class="resume-skill-pill">Git & GitHub</span>
            </div>
          </div>
        </div>

        <!-- Footer Actions -->
        <div class="resume-modal-footer">
          <div style="font-size: 1.3rem; color: #94a3b8;">
            <span>📍 Gorakhpur, UP, India • Remote / Relocation Ready • Available for Full-Time Roles</span>
          </div>
          <div class="resume-footer-actions">
            <button class="btn btn-glass" id="resumePrintBtn">
              <i class="bx bx-printer"></i> Print / Save PDF
            </button>
            <a href="https://wa.me/917905291957?text=Hi%20Kashif,%20I%20reviewed%20your%20Resume%20and%20would%20love%20to%20schedule%20an%20interview!" target="_blank" class="btn btn-primary">
              <i class="bx bxl-whatsapp"></i> Schedule Interview 💬
            </a>
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(root);

  const modal = document.getElementById("resumeModalOverlay");
  const closeBtn = document.getElementById("resumeCloseBtn");
  const printBtn = document.getElementById("resumePrintBtn");

  function openResumeModal(e) {
    if (e) e.preventDefault();
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeResumeModal() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
  }

  if (closeBtn) closeBtn.addEventListener("click", closeResumeModal);
  if (printBtn) {
    printBtn.addEventListener("click", () => {
      window.print();
    });
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeResumeModal();
  });

  // Attach to any Resume trigger button
  function bindResumeTriggers() {
    const triggers = document.querySelectorAll("[data-action='open-resume'], a[href*='resume'], .open-resume-trigger");
    triggers.forEach((btn) => {
      btn.addEventListener("click", openResumeModal);
    });
  }

  bindResumeTriggers();
  document.addEventListener("DOMContentLoaded", bindResumeTriggers);
  window.openResumeModal = openResumeModal;
})();
