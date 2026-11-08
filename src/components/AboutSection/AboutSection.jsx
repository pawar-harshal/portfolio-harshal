import styles from "./AboutSection.module.css";
import profile from "../../data/profile";
import useReveal from "../../hooks/useReveal";
import useTilt from "../../hooks/useTilt";

const PRINCIPLES = [
  { n: "01", title: "Ship, then iterate", body: "Get a working version in front of real users, then tighten it based on what actually breaks." },
  { n: "02", title: "Secure by default", body: "Auth, RBAC, and input validation aren't an afterthought — they're in the first draft." },
  { n: "03", title: "Learn in public", body: "New tools — LLMs, RAG, vector search — get documented as I pick them up, not hidden until mastered." },
];

function AboutSection() {
  const [headRef, headVisible] = useReveal();
  const [idcardRef, idcardVisible] = useReveal({ rootMargin: "0px 0px -8% 0px" });
  const [principlesRef, principlesVisible] = useReveal();
  const tiltRef = useTilt();

  const setIdcardRefs = (el) => {
    idcardRef.current = el;
    tiltRef.current = el;
  };

  return (
    <section id="about" className="section">
      <div className="container">
        <div className={styles.grid}>
          <aside
            ref={setIdcardRefs}
            className={`${styles.idcard} ${idcardVisible ? styles.isVisible : ""}`}
          >
            <div className={styles.idcardHead}>
              <span>identity.card</span>
              <span className={styles.on}>verified</span>
            </div>
            <div className={styles.photo}>
              {profile.photo ? (
                <img className={styles.photoImg} src={profile.photo} alt={profile.name} />
              ) : (
                <>
                  <span className={styles.photoGrid} aria-hidden="true" />
                  <span className={styles.monogram}>HP</span>
                </>
              )}
              <span className={styles.scan} />
            </div>
            <div className={styles.meta}>
              <div className={styles.row}>
                <span className={styles.k}>uid</span>
                <span className={styles.v}>{profile.uid}</span>
              </div>
              <div className={styles.row}>
                <span className={styles.k}>role</span>
                <span className={styles.v}>full-stack developer</span>
              </div>
              <div className={styles.row}>
                <span className={styles.k}>base</span>
                <span className={styles.v}>{profile.coords}</span>
              </div>
              <div className={styles.row}>
                <span className={styles.k}>tz</span>
                <span className={styles.v}>{profile.timezone}</span>
              </div>
              <div className={styles.row}>
                <span className={styles.k}>exp</span>
                <span className={styles.v}>{profile.experience}</span>
              </div>
              <div className={styles.row}>
                <span className={styles.k}>status</span>
                <span className={`${styles.v} ${styles.vAcc}`}>● {profile.status}</span>
              </div>
            </div>
          </aside>

          <div className={styles.body}>
            <div ref={headRef} className="sectionHead">
              <span className={`eyebrow ${headVisible ? "isVisible" : ""}`} data-reveal="">
                <span className="idx">01</span> — whoami
              </span>
              <h2 data-reveal="" className={headVisible ? "isVisible" : ""}>
                Good software ships quietly.
                <br />I build it that way.
              </h2>
            </div>

            <p className={styles.leadBig}>
              One year turning ambiguous requirements into working software:{" "}
              <span className={styles.dim}>
                from requirements and design docs to secure auth systems and AI-driven workflows, shipped.
              </span>
            </p>
            <p>
              I build with <span className={styles.hl}>Python, FastAPI, React, MySQL, and Docker</span> —
              designing RBAC-secured APIs, optimizing RAG-based LLM workflows, and building agentic AI
              systems and RAG pipelines from the ground up.
            </p>

            <div ref={principlesRef} className={`${styles.principles} ${principlesVisible ? "isVisible" : ""}`} data-stagger>
              {PRINCIPLES.map((p) => (
                <article className={styles.principle} key={p.n}>
                  <span className={styles.principleN}>{p.n}</span>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
