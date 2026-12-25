// Stack data — drives StackSection's yaml spec block and the three
// "ship / run / guard" summary cards. Keep `key` values in sync
// between yamlLines and stackCards (data-keys cross-highlight).

export const yamlLines = [
  { key: "languages", values: ["python", "java", "javascript", "typescript"] },
  { key: "frontend", values: ["react", "redux-toolkit", "vite", "html", "css", "tailwind", "bootstrap", "antd", "websockets"] },
  { key: "backend", values: ["fastapi", "django", "spring-boot", "rest-apis", "mysql", "postgresql", "redis", "sqlalchemy"] },
  { key: "ai_ml", values: ["llm-integrations", "prompt-engineering", "rag", "ai-workflow-automation", "qdrant"] },
  { key: "platform", values: ["auth-and-rbac", "microservices"] },
  { key: "tools", values: ["docker", "nginx", "rabbitmq", "svn", "git", "postman", "linux"] },
  { key: "docs", values: ["srs", "hld", "lld", "draw.io"] },
];

export const yamlMode = {
  value: "ship_fast_stay_secure",
  comment: "ship, then iterate • secure by default • learn in public",
};

export const stackCards = [
  {
    k: "ship",
    title: "Frontend & UX",
    desc: "React, Redux Toolkit, Vite, HTML/CSS, Tailwind, Bootstrap, Ant Design",
    keys: ["frontend"],
  },
  {
    k: "run",
    title: "Backend & Data",
    desc: "FastAPI, Django, Spring Boot, MySQL, PostgreSQL, Redis, SQLAlchemy",
    keys: ["backend"],
  },
  {
    k: "guard",
    title: "AI, Auth & Security",
    desc: "LLMs, RAG, AI workflow automation, Qdrant, Auth & RBAC, Microservices",
    keys: ["ai_ml", "platform"],
  },
  {
    k: "doc",
    title: "Tools & Docs",
    desc: "Docker, Nginx, RabbitMQ, Git/SVN, Postman, SRS/HLD/LLD, draw.io",
    keys: ["tools", "docs"],
  },
];
