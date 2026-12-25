// Project registry — ProjectsSection reads this. `scope` distinguishes
// enterprise work (private codebase, no public link, shown honestly)
// from personal builds (public GitHub repos). `status` is "shipped" or
// "building" for work still in progress.
//
// Optional per-project fields:
//   image    - path under /public to a real screenshot; falls back to
//              generated gradient+monogram art when absent (used for
//              private enterprise work with nothing public to show).
//   video    - a demo video link (e.g. YouTube) when there's no live
//              deploy or public repo, just a recorded walkthrough.
//   document - a write-up/case-study link (e.g. a PDF) for analysis
//              projects that aren't a deployed app.

const projects = [
  {
    id: 4,
    title: "TicketPilot — AI Agent for Support Tickets",
    description:
      "An agentic AI system that handles customer support tickets end-to-end — it reads each request, checks the real order data behind it, and decides on its own what action to take. If the customer isn't satisfied, the same chat continues as a RAG-backed conversation until it's resolved. When the agent is unsure, it escalates to a human, with every action going through a manager approval step before anything is sent.",
    tags: ["Qdrant", "LLMs", "RAG", "Vector Search", "Python", "FastAPI", "React.js", "SQLAlchemy", "MySQL", "Google Cloud"],
    scope: "Personal",
    company: null,
    status: "shipped",
    image: "/projects/ticketpilot.webp",
    github: "https://github.com/pawar-harshal/TicketPilot",
    live: "https://ticketpilot.duckdns.org",
    featured: true,
  },
  {
    id: 12,
    title: "MathRush — Real-Time Multiplayer Math Game",
    description:
      "A real-time multiplayer game where everyone in a room gets the same maths question and the first correct answer wins the round. Exactly one winner is picked even when many answers arrive at the same moment, across three backend servers behind Nginx — decided by a single atomic conditional update in PostgreSQL, so it holds no matter which server a player is connected to. Redis streams batch the saving of non-winning answers, Redis pub/sub carries live events between servers, and WebSockets push each round's result to every player.",
    tags: ["Python", "FastAPI", "PostgreSQL", "Redis", "WebSockets", "React.js", "TypeScript", "Docker", "Nginx", "Google Cloud"],
    scope: "Personal",
    company: null,
    status: "shipped",
    image: "/projects/mathrush.webp",
    github: "https://github.com/pawar-harshal/mathrush",
    // Hosted on a Google Cloud free-trial VM that stops on 5 Feb 2027.
    // After that date remove this `live` line (or swap it for a `video` demo link).
    live: "https://mathrush.duckdns.org",
    featured: true,
  },
  {
    id: 1,
    title: "AI-Powered Medico-Legal Workflow Platform",
    description:
      "Greenfield medico-legal AI platform — full-stack delivery of RBAC, notifications, and RabbitMQ-based backend services, plus the complete React/Redux frontend, turning a manual process into an AI-driven curation workflow.",
    tags: ["React.js", "Redux", "FastAPI", "RabbitMQ", "RBAC"],
    scope: "Enterprise",
    company: "Cerelabs",
    status: "shipped",
    github: null,
    live: null,
    featured: true,
  },
  {
    id: 2,
    title: "SOP Extraction Module",
    description:
      "LLM-driven SOP-extraction pipeline with prompt engineering, built as a module within a secure enterprise knowledge-agent platform.",
    tags: ["Python", "FastAPI", "LLMs", "Prompt Engineering"],
    scope: "Enterprise",
    company: "Cerelabs",
    status: "shipped",
    github: null,
    live: null,
    featured: false,
  },
  {
    id: 11,
    title: "Catalyst Authentication Integration",
    description:
      "Backend services for a client-requested migration from standard authentication to Catalyst, on an enterprise AI knowledge-agent platform.",
    tags: ["FastAPI", "Authentication", "Catalyst"],
    scope: "Enterprise",
    company: "Cerelabs",
    status: "shipped",
    github: null,
    live: null,
    featured: false,
  },
  {
    id: 3,
    title: "RAG Chatbot Optimization",
    description:
      "Optimized an existing RAG-based LLM chatbot — tuning it from a generic assistant into a domain-specific one for secure enterprise querying.",
    tags: ["RAG", "LLMs", "Prompt Engineering"],
    scope: "Enterprise",
    company: "Cerelabs",
    status: "shipped",
    github: null,
    live: null,
    featured: false,
  },
  {
    id: 5,
    title: "Blood Donor Management System",
    description:
      "Full-stack donor/recipient matching app with JWT-secured auth and a Tailwind-styled React frontend over a Spring Boot API.",
    tags: ["Spring Boot", "React.js", "Tailwind CSS", "JWT"],
    scope: "Personal",
    company: null,
    status: "shipped",
    image: "/projects/blood-donor.webp",
    github: "https://github.com/pawar-harshal/blood-donor-management",
    live: null,
    featured: false,
  },
  {
    id: 6,
    title: "SnackBox",
    description:
      "Django ordering app for a campus snack counter — product catalog, cart, and order flow on SQLite.",
    tags: ["Django", "Python", "Bootstrap"],
    scope: "Personal",
    company: null,
    status: "shipped",
    image: "/projects/snackbox.webp",
    github: "https://github.com/pawar-harshal/snackbox-project",
    live: null,
    featured: false,
  },
  {
    id: 7,
    title: "CricZone",
    description:
      "Real-time cricket score dashboard — live match updates, match-detail routing, and a responsive UI over the CricketData API.",
    tags: ["React.js", "Tailwind CSS", "CricketData API"],
    scope: "Personal",
    company: null,
    status: "shipped",
    image: "/projects/criczone.webp",
    github: "https://github.com/pawar-harshal/CricZone",
    live: null,
    featured: false,
  },
  {
    id: 8,
    title: "Decora — Interior Designer Landing Page",
    description:
      "Marketing landing page for an interior design brand — responsive layout, section animations, built with HTML, CSS, and Bootstrap.",
    tags: ["HTML", "CSS", "Bootstrap"],
    scope: "Personal",
    company: null,
    status: "shipped",
    image: "/projects/decora.webp",
    github: "https://github.com/pawar-harshal/Decora_Interior_Designer_Landing_page",
    live: "https://pawar-harshal.github.io/Decora_Interior_Designer_Landing_page/",
    featured: false,
  },
  {
    id: 9,
    title: "Employee Management System",
    description:
      "CRUD-based employee management app with server-rendered views — Java, Spring Boot, MySQL, and Thymeleaf.",
    tags: ["Java", "Spring Boot", "MySQL", "Thymeleaf"],
    scope: "Personal",
    company: null,
    status: "shipped",
    image: "/projects/ems.webp",
    github: "https://github.com/pawar-harshal/springboot-MVC-EMS-CRUD",
    video: "https://youtu.be/w-aXVnRrztI",
    live: null,
    featured: false,
  },
  {
    id: 10,
    title: "Cafe Product & Sales Insights",
    description:
      "SQL-driven analysis of cafe sales and product data to surface business insights — written up as a short case study.",
    tags: ["MySQL", "Data Analysis"],
    scope: "Personal",
    company: null,
    status: "shipped",
    image: "/projects/cafe-insights.webp",
    github: null,
    document: "https://drive.google.com/file/d/1CAsDeBtTwpN39_6nt1gJ_idpOp9n10Yv/view",
    live: null,
    featured: false,
  },
];

export default projects;
