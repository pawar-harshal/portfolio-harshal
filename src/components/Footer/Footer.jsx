import styles from "./Footer.module.css";
import profile from "../../data/profile";
import { scrollToSection } from "../../utils/helper";

function Footer() {
  const toTop = (e) => {
    e.preventDefault();
    scrollToSection("hero");
  };
  return (
    <footer className={styles.siteFooter}>
      <div className={`container ${styles.row}`}>
        <a className={styles.brand} href="#hero" onClick={toTop} data-cursor="top">
          <span className={styles.mark}>HP</span> Harshal Pawar
        </a>
        <span className={`${styles.mono} text-muted`}>
          © {new Date().getFullYear()} · {profile.locationShort} · status: <span className="text-accent">available</span>
        </span>
        <div className={styles.links}>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" data-cursor="open">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" data-cursor="open">
            GitHub
          </a>
          <a href={`mailto:${profile.email}`} data-cursor="send">
            Email
          </a>
          <a href="#hero" onClick={toTop} data-cursor="top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
