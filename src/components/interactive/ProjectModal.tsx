import React from "react";
import { useModal } from "../../context/ModalContext";

const PROJECTS_DATA = {
  nta: {
    title: "National Testing Agency (NTA) Candidate Portal",
    category: "SSR Examination Portal & Accessibility",
    company: "Frontend Developer",
    tagline: "Modular national examination portal (JEE, NEET, CUET, UGC-NET, CSIR-NET) with Vite SSR (175+ pre-rendered routes), WCAG 2.1 AA / GIGW 3.0 compliance, and 13-language localization.",
    architecture: [
      { title: "Frontend & SSR", desc: "React 19 + TypeScript + Vite (SSR) — 175+ Routes" },
      { title: "Accessibility & QA", desc: "WCAG 2.1 AA / GIGW 3.0 + 49 Vitest & axe-core Suites" },
      { title: "Localization", desc: "13 Languages (incl. RTL Urdu) + Sarvam AI Translation" },
      { title: "Candidate UX", desc: "Exam Search, Live Trackers, Grievance & Ask NTA" }
    ],
    problemSolved: "National examination candidates needed a high-speed, CSP-hardened, WCAG 2.1 AA & GIGW 3.0 compliant portal across 13 Indian languages (including RTL Urdu) with reliable static fallbacks.",
    highlights: [
      "Architected a modular examination portal (JEE, NEET, CUET, UGC-NET, CSIR-NET) using feature-sliced domain modules and Vite SSR static pre-rendering (175+ pre-rendered routes) with custom Design System SCSS themes and CSP hardening.",
      "Engineered WCAG 2.1 AA and GIGW 3.0 accessibility features (skip-to-main navigation, keyboard-accessible menus, accessibility toolbar, accessible CAPTCHAs) backed by 49 Vitest + Testing Library + axe-core test suites.",
      "Implemented 13-language localization (including RTL Urdu with directional isolation for phone/numeric data), client-side translation caching, and Sarvam AI translation integration.",
      "Built candidate-facing exam search, live exam window trackers, grievance tracking, and feature-flagged Ask NTA streaming assistance with static fallbacks."
    ],
    techStack: ["React 19", "TypeScript", "Vite (SSR)", "TanStack Query", "SCSS", "Vitest", "axe-core", "Sarvam AI", "WCAG 2.1 AA"],
    github: "https://github.com/Kashifahrari"
  },
  cba: {
    title: "CBSE Aakalan (CBA Platform)",
    category: "Enterprise Assessment & RAG Auditing",
    company: "Dhira Software Labs",
    tagline: "Enterprise assessment platform featuring dual-mode paper creation, RAG-powered plagiarism auditing, and Item Response Sheet (IRS) tracking.",
    architecture: [
      { title: "Frontend Layer", desc: "React 19 + TypeScript + TanStack Query" },
      { title: "Assessment Engine", desc: "Dual-Mode Paper Drafting & Tiptap Formulas" },
      { title: "AI & Audit Pipeline", desc: "RAG-Powered Plagiarism Detection System" },
      { title: "Synthesis & Export", desc: "jsPDF Client Synthesizer + Vitest" }
    ],
    problemSolved: "Manual blueprint assessment creation was error-prone, question originality was difficult to audit across internal banks, and multi-iteration student response records lacked automated tracking.",
    highlights: [
      "Architected an enterprise assessment platform featuring dual-mode paper creation (manual drafting & automated algorithmic generation).",
      "Built an Item Response Sheet (IRS) module to log, track, and analyze multi-iteration student response records across evaluation cycles.",
      "Engineered a RAG-powered plagiarism detection system to audit question originality against internal question banks and web sources.",
      "Implemented multi-role RBAC dashboards (Admin, Teacher) with granular Admin UI control over system features and user interfaces.",
      "Built rich-text question authoring tools supporting dynamic formulas, client-side PDF exports (jsPDF), and silent JWT refresh interceptors."
    ],
    techStack: ["React 19", "TypeScript", "RAG", "Node.js", "TanStack Query", "Tailwind CSS", "Tiptap", "Vitest", "jsPDF"],
    github: "https://github.com/Kashifahrari"
  },
  stayease: {
    title: "Stay Ease Rental Platform",
    category: "Full-Stack Web Architecture",
    company: "Full-Stack Production App",
    tagline: "Comprehensive property rental and short-term booking platform with secure session authentication and geolocation listing.",
    architecture: [
      { title: "Client Layer", desc: "Interactive UI + EJS/Tailwind" },
      { title: "Auth & Security", desc: "Passport.js Session / Bcrypt" },
      { title: "API Controllers", desc: "Node.js & Express REST" },
      { title: "Database", desc: "MongoDB Atlas Document Cluster" }
    ],
    problemSolved: "Travelers and property hosts needed a seamless, secure portal to manage listings, customer reviews, and dynamic pricing without third-party commission overhead.",
    highlights: [
      "Engineered complete CRUD listing pipeline with multi-image cloud uploads and real-time form validation.",
      "Implemented session-based user authentication using Passport.js with encrypted cookie persistence and flash notification alerts.",
      "Designed MongoDB schemas with relational embedding for user reviews, star ratings, and host author verification.",
      "Implemented search and filter algorithms for location-based and price-range property discovery."
    ],
    techStack: ["Node.js", "Express.js", "MongoDB", "Mongoose", "Passport.js", "Tailwind CSS", "RESTful APIs"],
    github: "https://github.com/Kashifahrari"
  },
  megavlog: {
    title: "Mega-Vlog – Blogging Website",
    category: "Full-Stack Web & Agentic AI",
    company: "AI-Powered Blogging Platform",
    tagline: "Modern full-stack blogging platform with Appwrite cloud services and an experimental AI-powered writing assistant powered by RAG + LangGraph.",
    architecture: [
      { title: "React SPA", desc: "React + Tailwind CSS" },
      { title: "Agentic Writing Assistant", desc: "LangGraph + RAG Orchestration" },
      { title: "Streaming Engine", desc: "Token Streaming & Output Guardrails" },
      { title: "Cloud BaaS", desc: "Appwrite Auth, Database & Storage" }
    ],
    problemSolved: "Content creators needed a lightning-fast blogging portal with instant media uploads, draft persistence, and an intelligent AI assistant with reliable output guardrails.",
    highlights: [
      "Built a full-stack blogging platform with Appwrite for user authentication, session management, and cloud image storage.",
      "Integrated an experimental AI-powered writing assistant using RAG + LangGraph with streaming responses and output guardrails.",
      "Developed real-time user dashboard features enabling full-stack CRUD capabilities for multimedia blog content.",
      "Engineered deterministic safety boundaries, tokenization budgets, and responsive dark-mode reading views."
    ],
    techStack: ["React", "Tailwind CSS", "Appwrite", "RAG", "LangGraph", "Python", "CRUD"],
    github: "https://github.com/Kashifahrari"
  },
  attendance: {
    title: "Student Attendance Management System",
    category: "Real-Time Academic Engine",
    company: "Academic Management System",
    tagline: "Automated student attendance tracking, percentage calculation, and exam eligibility evaluation engine.",
    architecture: [
      { title: "Frontend UI", desc: "HTML5/CSS3 + Interactive JS Grid" },
      { title: "Processing Scripts", desc: "PHP Server-Side Handlers" },
      { title: "Database Layer", desc: "Normalized MySQL Relations" },
      { title: "Report Export", desc: "CSV & Summary Generators" }
    ],
    problemSolved: "Manual pen-and-paper attendance calculations often caused miscalculations and delayed exam eligibility determination.",
    highlights: [
      "Engineered automated percentage calculation algorithms that instantly flag students below the 75% mandatory attendance threshold.",
      "Designed normalized MySQL database schema with foreign keys connecting students, subjects, semesters, and attendance logs.",
      "Built subject-wise attendance filtering and automated warning notice generation for faculty and students.",
      "Implemented admin dashboard with real-time class statistics and exportable CSV reports."
    ],
    techStack: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3", "Bootstrap"],
    github: "https://github.com/Kashifahrari"
  }
};

const ProjectModal = () => {
  const { activeProjectKey, closeProject } = useModal();

  if (!activeProjectKey) return null;

  const data = PROJECTS_DATA[activeProjectKey];
  if (!data) return null;

  return (
    <div
      className="project-modal-overlay active"
      id="projectModalOverlay"
      role="dialog"
      aria-hidden="false"
      onClick={(e) => e.target === e.currentTarget && closeProject()}
    >
      <div className="project-modal-dialog">
        {/* Header */}
        <div className="project-modal-header">
          <div>
            <div className="project-modal-badge-row">
              <span className="project-modal-category" id="pmCategory">{data.category}</span>
              <span className="project-modal-company-tag" id="pmCompany">{data.company}</span>
            </div>
            <h2 className="project-modal-title" id="pmTitle">{data.title}</h2>
          </div>
          <button className="project-modal-close" id="pmCloseBtn" aria-label="Close modal" onClick={closeProject}>
            <i className="bx bx-x"></i>
          </button>
        </div>

        {/* Body */}
        <div className="project-modal-body">
          {/* Tagline & Overview */}
          <div className="project-modal-section">
            <h3 className="project-section-heading"><i className="bx bx-info-circle"></i> Project Overview</h3>
            <p id="pmTagline" style={{ color: "#cbd5e1", fontSize: "1.4rem" }}>{data.tagline}</p>
          </div>

          {/* System Architecture Pipeline */}
          <div className="project-modal-section">
            <h3 className="project-section-heading"><i className="bx bx-sitemap"></i> System Architecture & Data Flow</h3>
            <div className="architecture-pipeline" id="pmArchPipeline">
              {data.architecture.map((node, idx) => (
                <React.Fragment key={idx}>
                  <div className="arch-node">
                    <span className="arch-node-title">{node.title}</span>
                    <span className="arch-node-desc">{node.desc}</span>
                  </div>
                  {idx < data.architecture.length - 1 && <span className="arch-arrow">→</span>}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Problem & Engineering Highlights */}
          <div className="project-modal-section">
            <h3 className="project-section-heading"><i className="bx bx-bulb"></i> Problem Solved & Engineering Highlights</h3>
            <p id="pmProblemSolved" style={{ color: "#ffd166", fontSize: "1.35rem", fontWeight: 500, marginBottom: "0.5rem" }}>
              🛠️ Core Problem: {data.problemSolved}
            </p>
            <ul className="project-highlights-list" id="pmHighlightsList">
              {data.highlights.map((h, i) => <li key={i}>{h}</li>)}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="project-modal-section">
            <h3 className="project-section-heading"><i className="bx bx-layer"></i> Technologies & Libraries Used</h3>
            <div className="project-tech-badges" id="pmTechBadges">
              {data.techStack.map((t) => <span key={t} className="project-tech-pill">{t}</span>)}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="project-modal-footer">
          <div style={{ fontSize: "1.3rem", color: "#94a3b8" }}>
            <span>💻 Architecture & Implementation by <strong>Mohd Kashif Ahrari</strong></span>
          </div>
          <div className="project-modal-actions">
            <a href={data.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary" id="pmGithubBtn">
              <i className="bx bxl-github"></i> View GitHub Source ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;

