import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaDownload, FaEye, FaCheck, FaCopy } from "react-icons/fa6";

import styles from "./ContactSection.module.css";
import config from "../../data/config";
import profile from "../../data/profile";
import useReveal from "../../hooks/useReveal";
import useMagnetic from "../../hooks/useMagnetic";
import { sendContactMessage, resetContactStatus } from "../../store/contactSlice";
import { isValidEmail } from "../../utils/helper";

function ContactSection() {
  const dispatch = useDispatch();
  const { status, error } = useSelector((state) => state.contact);
  const [headRef, headVisible] = useReveal();
  const [copied, setCopied] = useState(false);
  const connectRef = useMagnetic();

  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (status === "succeeded") {
      setForm({ name: "", email: "", subject: "", message: "" });
      const t = setTimeout(() => dispatch(resetContactStatus()), 4000);
      return () => clearTimeout(t);
    }
  }, [status, dispatch]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      /* clipboard blocked — no-op, the field still shows the address */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const onChange = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setFormError("Name, email and message are required.");
      return;
    }
    if (!isValidEmail(form.email)) {
      setFormError("Enter a valid email address.");
      return;
    }
    setFormError("");
    dispatch(sendContactMessage(form));
  };

  return (
    <section id="contact" className={`section ${styles.contact}`}>
      <div className="container">
        <span ref={headRef} className={`eyebrow ${headVisible ? "isVisible" : ""}`} data-reveal="">
          <span className="idx">06</span> — ping harshal
        </span>
        <h2 className={styles.title} data-reveal="">
          Ready to build
          <br />
          <span className={styles.grad}>something reliable?</span>
        </h2>
        <p className={styles.sub}>
          Open to full-stack, AI-integration, or backend roles — and happy to talk through any of
          the above.
        </p>

        <div className={styles.actions}>
          <a
            ref={connectRef}
            className="btn btnPrimary btnLg magnetic"
            href={`mailto:${profile.email}`}
            data-cursor="send"
          >
            Email me
            <svg className="btn__ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
          <a className="btn btnGhost btnLg" href={profile.linkedin} target="_blank" rel="noopener noreferrer" data-cursor="open">
            <svg className="btn__ico" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13M7.12 20.45H3.56V9h3.56z" />
            </svg>
            LinkedIn
          </a>
          <a className="btn btnGhost btnLg" href={config.resumeFile} download data-cursor="download">
            <FaDownload className="btn__ico" />
            Resume
          </a>
          <a className="btn btnGhost btnLg" href={config.resumeFile} target="_blank" rel="noopener noreferrer" data-cursor="open">
            <FaEye className="btn__ico" />
            View
          </a>
        </div>

        <button
          className={`${styles.copyline} ${copied ? styles.isCopied : ""}`}
          type="button"
          onClick={handleCopy}
          data-cursor="copy"
          aria-live="polite"
        >
          <span className={styles.p}>$</span>
          <span className={styles.addr}>echo {profile.email} | clip</span>
          <span className={styles.ok}>
            <FaCheck style={{ marginRight: 6 }} />
            copied to clipboard
          </span>
          {!copied && <FaCopy style={{ opacity: 0.6 }} />}
        </button>

        <div className={styles.meta}>
          <span>base: {profile.location}</span>
          <a href={`https://www.google.com/maps?q=${encodeURIComponent(profile.mapsQuery)}`} target="_blank" rel="noopener noreferrer" data-cursor="map">
            {profile.coords} ↗
          </a>
          <span>tz: {profile.timezone}</span>
        </div>

        <div className={styles.formWrap}>
          <div className={styles.formHead}>
            <span className={styles.prompt}>$</span> ./send-message --to=
            {profile.firstName.toLowerCase()}
          </div>
          <form className={styles.form} onSubmit={onSubmit}>
            <div className={styles.row2}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="name">
                  name
                </label>
                <input className={styles.input} id="name" value={form.name} onChange={onChange("name")} placeholder="Jane Doe" />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="email">
                  email
                </label>
                <input className={styles.input} id="email" value={form.email} onChange={onChange("email")} placeholder="jane@company.com" />
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="subject">
                subject
              </label>
              <input className={styles.input} id="subject" value={form.subject} onChange={onChange("subject")} placeholder="Role / collaboration / etc." />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="message">
                message
              </label>
              <textarea className={styles.textarea} id="message" value={form.message} onChange={onChange("message")} placeholder="Tell me a bit about the opportunity..." />
            </div>
            <div className={styles.submitRow}>
              <span className={`${styles.statusMsg} ${status === "succeeded" ? styles.statusOk : ""} ${status === "failed" || formError ? styles.statusErr : ""}`}>
                {formError || (status === "succeeded" && "✓ sent — I'll reply soon.") || (status === "failed" && (error || "Failed to send.")) || ""}
              </span>
              <button className="btn btnPrimary" type="submit" disabled={status === "loading"} data-cursor="send">
                {status === "loading" ? "Sending…" : "Send message"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
