import styles from "./TechMarquee.module.css";

const KEYWORDS = [
  "React.js", "Redux Toolkit", "FastAPI", "Python", "LLM Integrations",
  "Prompt Engineering", "RAG", "Qdrant", "SQLAlchemy", "Django",
  "Spring Boot", "Ant Design", "Tailwind CSS", "REST APIs", "MySQL",
  "Auth & RBAC", "Microservices", "Docker", "RabbitMQ", "WebSockets",
  "Git", "SVN", "Postman", "Linux", "Vite", "JavaScript", "Java",
];

/**
 * Auto-scrolling keyword strip — track content is duplicated once so
 * the CSS translateX(-50%) loop reads as seamless, same trick as
 * main.js's marquee duplication (there it's done via innerHTML after
 * mount; here it's simpler to just render the array twice).
 */
function TechMarquee() {
  const items = [...KEYWORDS, ...KEYWORDS];
  return (
    <div className={styles.marquee} aria-label="Technology keywords">
      <div className={styles.track}>
        {items.map((kw, i) => (
          <span className={styles.item} key={`${kw}-${i}`} aria-hidden={i >= KEYWORDS.length ? "true" : undefined}>
            <span className={styles.dot} />
            {kw}
          </span>
        ))}
      </div>
    </div>
  );
}

export default TechMarquee;
