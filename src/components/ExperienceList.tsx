const EXPERIENCES = [
  {
    status: "Current",
    role: "AI Intern",
    company: "Stealth AI Startup",
    period: "11/2026 - Present",
    points: [
      "Working on LLM-powered applications, taking features from prototype to production across the full application stack.",
      "Building LLM applications over both structured data (databases, tables, APIs) and unstructured data (documents, text), enabling natural-language querying, retrieval, and insight generation.",
    ],
  },
  {
    status: "Previous",
    role: "AI Intern",
    company: "Celerinn Technologies",
    period: "10/2025 - 04/2026",
    points: [
      "Built a Supplier Risk Intelligence Dashboard using FastAPI, React, and Neo4j to model supplier relationships as graph data and generate real-time risk insights with the help of Celery workers and Redis.",
      "Worked on ECO supporting change management processes integrating system-level updates within enterprise PLM environments using AI.",
    ],
  },
];

export default function ExperienceList() {
  return (
    <>
      {EXPERIENCES.map((exp) => (
        <div key={exp.company} className="project-card mt-md">
          <div className="flex justify-between items-center mb-md" style={{ flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div className="project-meta">Work Experience // {exp.status}</div>
              <h3 className="project-title text-gradient" style={{ fontSize: '2rem', margin: 0 }}>
                {exp.role}
              </h3>
              <p className="h3 text-muted" style={{ fontWeight: 500, fontSize: '1.25rem', marginTop: '0.25rem' }}>
                {exp.company}
              </p>
            </div>
            <div className="badge" style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}>
              {exp.period}
            </div>
          </div>

          <ul className="project-bullet-list">
            {exp.points.map((point, i) => (
              <li key={i} className="project-bullet-item">
                {point}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}
