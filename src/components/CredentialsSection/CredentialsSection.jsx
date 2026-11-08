import styles from "./CredentialsSection.module.css";
import { certifications, education } from "../../data/credentials";
import useReveal from "../../hooks/useReveal";

function CredentialsSection() {
  const [headRef, headVisible] = useReveal();
  const [certsRef, certsVisible] = useReveal();
  const [eduRef, eduVisible] = useReveal();

  return (
    <section id="credentials" className="section">
      <div className="container">
        <div ref={headRef} className="sectionHead">
          <span className={`eyebrow ${headVisible ? "isVisible" : ""}`} data-reveal="">
            <span className="idx">05</span> — ls -la credentials/
          </span>
          <h2 data-reveal="" className={headVisible ? "isVisible" : ""}>
            Proof, not promises.
          </h2>
        </div>

        <div className={styles.group}>
          <div ref={certsRef} className={certsVisible ? "isVisible" : ""} data-stagger>
            {certifications.map((cert) =>
              cert.href ? (
                <a className={styles.crow} key={cert.name} href={cert.href} target="_blank" rel="noopener noreferrer" data-cursor="verify">
                  <span className={styles.issuer}>{cert.issuer}</span>
                  <span className={styles.name}>{cert.name}</span>
                  <span className={styles.dates}>{cert.dates}</span>
                  <span className={styles.go}>
                    verify
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </span>
                </a>
              ) : (
                <div className={styles.crow} key={cert.name}>
                  <span className={styles.issuer}>{cert.issuer}</span>
                  <span className={styles.name}>{cert.name}</span>
                  <span className={styles.dates}>{cert.dates}</span>
                  <span className={styles.goMuted}>on record</span>
                </div>
              ),
            )}
          </div>
        </div>

        <div className={styles.group} style={{ marginBottom: 0 }}>
          <div className={styles.groupLabel} data-reveal="">
            education
          </div>
          <div ref={eduRef} className={`${styles.edu} ${eduVisible ? "isVisible" : ""}`} data-reveal="">
            <span className={styles.eduIco}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10 12 5 2 10l10 5 10-5zM6 12v5c0 1 2.7 2.5 6 2.5s6-1.5 6-2.5v-5M22 10v6" />
              </svg>
            </span>
            <div>
              <div className={styles.eduDeg}>{education.degree}</div>
              <div className={styles.eduField}>{education.field}</div>
              <div className={styles.eduSchool}>{education.school}</div>
            </div>
            <span className={styles.eduYears}>{education.years}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CredentialsSection;
