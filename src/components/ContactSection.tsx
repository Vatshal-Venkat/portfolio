"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiFileText, FiArrowUpRight, FiCopy, FiCheck, FiMail, FiMapPin, FiGlobe } from "react-icons/fi";
import "./ContactSection.css";

const EMAIL = "venkatvatshal@gmail.com";
const MESSAGE_MAX = 1000;

const CHANNELS = [
  { href: "https://github.com/Vatshal-Venkat", label: "GitHub", handle: "Code", icon: <FaGithub />, external: true },
  { href: "https://linkedin.com/in/vatshal-venkat", label: "LinkedIn", handle: "Connect", icon: <FaLinkedinIn />, external: true },
  { href: "/resume.pdf", label: "Resume", handle: "PDF", icon: <FiFileText />, external: false },
];

function useIstTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 30_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function ContactSection() {
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);
  const istTime = useIstTime();

  // Form States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  // Status States
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitTime, setSubmitTime] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name || !email || !message || loading) return;

    setLoading(true);
    setError("");
    const company = (new FormData(e.currentTarget).get("company") as string) || "";

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, company }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Could not send your message.");

      setSubmitted(true);
      setSubmitTime(new Date().toLocaleString("en-US", { hour12: false }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send your message.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setSubmitted(false);
    setError("");
  };

  const handleSpotlight = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  if (!mounted) {
    return (
      <div className="ct-grid">
        <div className="ct-skeleton" />
        <div className="ct-skeleton" />
      </div>
    );
  }

  return (
    <div className="ct-grid">
      {/* ───────── Left: intro & channels ───────── */}
      <motion.div
        className="ct-info"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="ct-status">
          <span className="ct-status-dot" />
          Open to opportunities
        </div>

        <h3 className="ct-title">
          Let&apos;s construct the <em>next intelligence.</em>
        </h3>

        <p className="ct-sub">
          Available for full-time engineering roles, AI consulting, RAG architectures, and custom LLM pipeline
          development. Get in touch directly or use the secure message console.
        </p>

        {/* Email */}
        <button type="button" className="ct-email" onClick={handleCopyEmail} onMouseMove={handleSpotlight}>
          <span className="ct-glow" aria-hidden />
          <span className="ct-email-icon" aria-hidden>
            <FiMail />
          </span>
          <span className="ct-email-body">
            <span className="ct-label">Direct Communication</span>
            <span className="ct-email-value">{EMAIL}</span>
          </span>
          <span className={`ct-copy ${copied ? "is-copied" : ""}`}>
            {copied ? <FiCheck /> : <FiCopy />}
            {copied ? "Copied" : "Copy"}
          </span>
        </button>

        {/* Location + local time */}
        <div className="ct-meta">
          <div className="ct-meta-item">
            <FiMapPin aria-hidden />
            <div>
              <span className="ct-label">Operational Hub</span>
              <span className="ct-meta-value">Hyderabad, India</span>
            </div>
          </div>
          <div className="ct-meta-item">
            <FiGlobe aria-hidden />
            <div>
              <span className="ct-label">Mode</span>
              <span className="ct-meta-value">Remote / Hybrid</span>
            </div>
          </div>
          <div className="ct-meta-item">
            <span className="ct-clock" aria-hidden />
            <div>
              <span className="ct-label">Local time</span>
              <span className="ct-meta-value">{istTime || "--:--"} IST</span>
            </div>
          </div>
        </div>

        {/* Channels */}
        <div className="ct-channels">
          <span className="ct-label">External Channels</span>
          <div className="ct-channel-list">
            {CHANNELS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                className="ct-channel"
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : { download: true })}
                aria-label={c.label}
              >
                <span className="ct-channel-icon" aria-hidden>
                  {c.icon}
                </span>
                <span className="ct-channel-text">
                  <span className="ct-channel-name">{c.label}</span>
                  <span className="ct-channel-handle">{c.handle}</span>
                </span>
                <FiArrowUpRight className="ct-channel-arrow" aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ───────── Right: message console ───────── */}
      <motion.div
        className="ct-console"
        onMouseMove={handleSpotlight}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="ct-glow" aria-hidden />

        <div className="ct-console-bar">
          <span className="ct-console-file">{submitted ? "transmission.log" : "new_message.txt"}</span>
          <span className="ct-console-state">
            <span className={`ct-state-dot ${loading ? "is-busy" : submitted ? "is-done" : error ? "is-error" : ""}`} />
            {loading ? "Sending" : submitted ? "Delivered" : error ? "Error" : "Ready"}
          </span>
        </div>

        <div className="ct-console-body">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="ct-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="ct-row">
                  <div className="ct-field">
                    <input
                      type="text"
                      id="name"
                      required
                      placeholder=" "
                      className="ct-input"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                    <label htmlFor="name">Name / Entity</label>
                    <span className="ct-line" aria-hidden />
                  </div>

                  <div className="ct-field">
                    <input
                      type="email"
                      id="email"
                      required
                      placeholder=" "
                      className="ct-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <label htmlFor="email">Email Address</label>
                    <span className="ct-line" aria-hidden />
                  </div>
                </div>

                <div className="ct-field">
                  <input
                    type="text"
                    id="subject"
                    placeholder=" "
                    className="ct-input"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                  <label htmlFor="subject">Subject / Purpose</label>
                  <span className="ct-line" aria-hidden />
                </div>

                <div className="ct-field">
                  <textarea
                    id="message"
                    required
                    placeholder=" "
                    maxLength={MESSAGE_MAX}
                    className="ct-input ct-textarea"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                  <label htmlFor="message">Message Payload</label>
                  <span className="ct-line" aria-hidden />
                  <span className="ct-counter">
                    {message.length}/{MESSAGE_MAX}
                  </span>
                </div>

                {/* Honeypot: hidden from people, bots fill it in */}
                <input
                  type="text"
                  name="company"
                  tabIndex={-1}
                  autoComplete="off"
                  className="ct-honeypot"
                  aria-hidden="true"
                />

                <div className="ct-actions">
                  {error && (
                    <span className="ct-error" role="alert">
                      {error}{" "}
                      <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                    </span>
                  )}
                  <button type="submit" disabled={loading} className="ct-submit">
                    {loading ? (
                      <>
                        <span className="ct-spinner" /> Transmitting...
                      </>
                    ) : (
                      <>
                        Transmit Message
                        <span className="ct-submit-orb">
                          <FiArrowUpRight />
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="terminal"
                className="ct-terminal"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <div className="ct-term-head">
                  <span>⚡ SECURE CONSOLE LOGS</span>
                  <span>SYSTEM ACTIVE</span>
                </div>

                {[
                  <>Initializing secure handshake... Done.</>,
                  <>Packaging payload from &quot;{name}&quot; ({email})... Done.</>,
                  <>Handing off to message dispatcher... Done.</>,
                  <>TRANSMISSION STATUS: <span className="ct-ok">200 OK</span></>,
                  <>TIMESTAMP: {submitTime}</>,
                ].map((line, i) => (
                  <motion.div
                    key={i}
                    className="ct-term-line"
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.18 }}
                  >
                    <span className="ct-prompt">❯</span>
                    {line}
                  </motion.div>
                ))}

                <motion.p
                  className="ct-term-thanks"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                >
                  Message transmitted successfully. Thank you for reaching out! I will review your package and follow up
                  shortly.
                </motion.p>

                <button onClick={handleReset} className="ct-reset">
                  <span>⚙</span> Open New Connection
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
