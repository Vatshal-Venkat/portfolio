"use client";

import { motion } from "framer-motion";
import "./ExperienceList.css";

interface Experience {
  role: string;
  company: string;
  monogram: string;
  start: string; // MM/YYYY
  end?: string; // MM/YYYY, omitted = present
  mode?: string;
  points: string[];
  focus: string[];
}

const EXPERIENCES: Experience[] = [
  {
    role: "AI Intern",
    company: "Stealth AI Startup",
    monogram: "S",
    start: "11/2026",
    points: [
      "Working on LLM-powered applications, taking features from prototype to production across the full application stack.",
      "Building LLM applications over both structured data (databases, tables, APIs) and unstructured data (documents, text), enabling natural-language querying, retrieval, and insight generation.",
    ],
    focus: ["LLM Applications", "Structured Data", "Unstructured Data", "Retrieval"],
  },
  {
    role: "AI Intern",
    company: "Celerinn Technologies",
    monogram: "C",
    start: "10/2025",
    end: "04/2026",
    points: [
      "Built a Supplier Risk Intelligence Dashboard using FastAPI, React, and Neo4j to model supplier relationships as graph data and generate real-time risk insights with the help of Celery workers and Redis.",
      "Worked on ECO supporting change management processes integrating system-level updates within enterprise PLM environments using AI.",
    ],
    focus: ["FastAPI", "React", "Neo4j", "Celery", "Redis", "PLM"],
  },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function parse(d: string) {
  const [m, y] = d.split("/").map(Number);
  return { m, y };
}

function label(d: string) {
  const { m, y } = parse(d);
  return `${MONTHS[m - 1]} ${y}`;
}

function duration(start: string, end?: string) {
  const s = parse(start);
  const now = new Date();
  const e = end ? parse(end) : { m: now.getMonth() + 1, y: now.getFullYear() };
  const months = Math.max(1, (e.y - s.y) * 12 + (e.m - s.m) + 1);
  const yrs = Math.floor(months / 12);
  const mos = months % 12;
  return [yrs && `${yrs} yr`, mos && `${mos} mo`].filter(Boolean).join(" ");
}

export default function ExperienceList() {
  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <ol className="xp">
      {EXPERIENCES.map((exp, i) => {
        const current = !exp.end;
        return (
          <motion.li
            key={exp.company}
            className={`xp-item ${current ? "is-current" : ""}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Left rail: when */}
            <div className="xp-when">
              <span className={`xp-status ${current ? "xp-status-live" : ""}`}>
                {current ? "Now" : "Past"}
              </span>
              <div className="xp-dates">
                {label(exp.start)} <span>—</span> {exp.end ? label(exp.end) : "Present"}
              </div>
              <div className="xp-duration">{duration(exp.start, exp.end)}</div>
            </div>

            {/* Timeline node */}
            <div className="xp-node" aria-hidden="true">
              <span />
            </div>

            {/* Card */}
            <article className="xp-card" onMouseMove={handleMove}>
              <div className="xp-glow" aria-hidden="true" />
              <span className="xp-monogram" aria-hidden="true">{exp.monogram}</span>

              <header className="xp-head">
                <div className="xp-index">
                  {String(EXPERIENCES.length - i).padStart(2, "0")} // {exp.role}
                </div>
                <h3 className="xp-company">{exp.company}</h3>
                <div className="xp-dates-inline">
                  {label(exp.start)} — {exp.end ? label(exp.end) : "Present"} · {duration(exp.start, exp.end)}
                </div>
              </header>

              <ul className="xp-points">
                {exp.points.map((p, j) => (
                  <li key={j}>
                    <span className="xp-point-num">{String(j + 1).padStart(2, "0")}</span>
                    <p>{p}</p>
                  </li>
                ))}
              </ul>

              <ul className="xp-focus">
                {exp.focus.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </article>
          </motion.li>
        );
      })}
    </ol>
  );
}
