// Work history — drives WorkSection's release/timeline cards and the
// impact-strip stats. Content taken directly from the resume.

export const releases = [
  {
    id: "cerelabs",
    tag: "release/2025.09 — HEAD",
    company: "Cerelabs",
    period: "Sep 2025 → present",
    role: "Software Developer",
    current: true,
    summary: [
      "Owned full-stack delivery on a greenfield medico-legal AI platform — turning a manual, document-heavy process into an AI-driven curation workflow — including RBAC, notifications, and RabbitMQ-based backend services, plus the full React/Redux frontend.",
      "Helped design the platform's job-splitting architecture — breaking a single job into assignable parts distributed across multiple employees — and built the supporting screens, backend services, and database for viewing job breakdowns and tracking each employee's assigned work, RBAC-gated by role.",
      "Communicated directly with US-based stakeholders to understand requirements, then assigned and tracked team tasks and reviewed output alongside SRS/HLD/LLD docs and database designs.",
      "Contributed to a generative AI-powered enterprise knowledge agent for secure data querying and workflow automation — building the React/Redux UI and backend services for a client-requested migration from standard authentication to Catalyst.",
      "Built an SOP-extraction module and optimized a RAG-based LLM chatbot into a domain-specific assistant for that same platform.",
    ],
    chips: ["Python", "React.js", "Redux", "FastAPI", "RabbitMQ", "MySQL", "RAG & LLMs", "RBAC", "SQLAlchemy", "Docker", "SVN"],
  },
  {
    id: "adengage",
    tag: "release/2025.01",
    company: "AdEngage",
    period: "Jan 2025 → May 2025 · 5mo",
    role: "Web Developer Intern",
    current: false,
    summary: [
      "Built and shipped responsive marketing sites using vanilla JS, HTML, and CSS on a Django backend, integrating payment, authentication, and product APIs.",
      "Profiled and optimized performance across the stack to support a growing user base.",
    ],
    chips: ["Python", "Django", "JavaScript", "REST APIs", "Performance"],
  },
];

export const impactStats = [
  { n: "2", suffix: "+", label: "Enterprise AI platforms delivered" },
  { n: "3", suffix: "+", label: "LLM / RAG features shipped" },
  { n: "100", suffix: "%", label: "RBAC coverage on auth flows" },
  { n: "1", suffix: "+", label: "Years in production delivery" },
];
