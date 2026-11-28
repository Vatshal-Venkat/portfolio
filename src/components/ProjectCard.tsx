"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";
import "./ProjectCard.css";

interface ProjectCardProps {
  title: string;
  description: string;
  href: string;
  techStack?: string[];
  liveUrl?: string;
  githubUrl?: string;
  index: number;
  category?: string;
}

const MAX_TECH = 4;

export default function ProjectCard({
  title,
  description,
  href,
  techStack = [],
  liveUrl,
  githubUrl,
  index,
  category = "Featured Project",
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const number = String(index + 1).padStart(2, "0");
  const [domain, area] = category.split("//").map((s) => s.trim());
  // Don't show a "Live" button that just points back at the repo
  const hasLive = Boolean(liveUrl) && liveUrl !== githubUrl;
  const extraTech = techStack.length - MAX_TECH;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className="pc"
    >
      <div className="pc-spotlight" aria-hidden="true" />
      <div className="pc-border" aria-hidden="true" />
      <span className="pc-number" aria-hidden="true">{number}</span>

      {/* Top row */}
      <div className="pc-top">
        <div className="pc-tag">
          <span className="pc-tag-dot" />
          <span>{domain}</span>
          {area && <span className="pc-tag-area">/ {area}</span>}
        </div>

        <Link href={href} className="pc-orb" aria-label={`Open ${title}`}>
          <FiArrowUpRight />
        </Link>
      </div>

      {/* Body */}
      <div className="pc-body">
        <div className="pc-index">Project — {number}</div>
        <h3 className="pc-title">
          <Link href={href}>{title}</Link>
        </h3>
        <p className="pc-desc">{description}</p>

        {techStack.length > 0 && (
          <ul className="pc-tech">
            {techStack.slice(0, MAX_TECH).map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
            {extraTech > 0 && <li className="pc-tech-more">+{extraTech}</li>}
          </ul>
        )}
      </div>

      {/* Footer */}
      <div className="pc-foot">
        <div className="pc-links">
          {hasLive && (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="pc-btn pc-btn-solid">
              <span className="pc-live-dot" />
              Live
            </a>
          )}
          {githubUrl && (
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="pc-btn pc-btn-ghost">
              <FaGithub />
              Code
            </a>
          )}
        </div>

        <Link href={href} className="pc-more">
          <span>Case study</span>
          <FiArrowRight />
        </Link>
      </div>
    </motion.div>
  );
}
