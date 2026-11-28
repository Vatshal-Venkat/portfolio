import "./EducationSection.css";

const CERTIFICATIONS: { name: string; issuer?: string; date: string }[] = [
  { name: "DSA with Java", issuer: "Apna College", date: "11/2024" },
  { name: "Power BI", date: "07/2023" },
  { name: "Python", issuer: "IBM", date: "05/2023" },
  { name: "C Programming", issuer: "Cisco Networking Academy", date: "04/2023" },
];

const HOBBIES = ["Dance", "Content Writing", "Poetry", "Cricket", "Nature Photography"];

export default function EducationSection() {
  return (
    <div className="grid grid-cols-2 gap-lg mt-md">
      {/* Education Timeline */}
      <div className="project-card" style={{ gridColumn: '1 / -1' }}>
        <div className="project-meta">Academic Path // History</div>
        <h3 className="project-title text-gradient" style={{ marginBottom: '2.5rem' }}>Education</h3>

        <div className="timeline-container">
          <div className="timeline-line"></div>

          {/* B-Tech */}
          <div className="timeline-item timeline-left">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <span className="timeline-date">2022 – 2026</span>
              <h4 className="text-primary" style={{ fontWeight: 600, fontSize: '1.25rem' }}>B-Tech, Artificial Intelligence</h4>
              <p className="text-muted" style={{ fontSize: '0.95rem', marginTop: '0.2rem' }}>VIDYA JYOTHI INSTITUTE OF TECHNOLOGY</p>
              <p className="text-secondary mt-sm" style={{ fontSize: '0.9rem' }}>CGPA - 8.82</p>
            </div>
          </div>

          {/* Intermediate */}
          <div className="timeline-item timeline-right">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <span className="timeline-date">2020 – 2022</span>
              <h4 className="text-primary" style={{ fontWeight: 600, fontSize: '1.25rem' }}>Intermediate</h4>
              <p className="text-muted" style={{ fontSize: '0.95rem', marginTop: '0.2rem' }}>SRI CHAITANYA JUNIOR COLLEGE</p>
              <p className="text-secondary mt-sm" style={{ fontSize: '0.9rem' }}>Percentage - 92.2%</p>
            </div>
          </div>

          {/* Class X */}
          <div className="timeline-item timeline-left">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <span className="timeline-date">2020</span>
              <h4 className="text-primary" style={{ fontWeight: 600, fontSize: '1.25rem' }}>Class X</h4>
              <p className="text-muted" style={{ fontSize: '0.95rem', marginTop: '0.2rem' }}>SRI CHAITANYA TECHNO SCHOOL</p>
              <p className="text-secondary mt-sm" style={{ fontSize: '0.9rem' }}>GPA - 10.0</p>
            </div>
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className="project-card lux-card">
        <span className="lux-watermark" aria-hidden="true">✓</span>

        <div className="lux-head">
          <div>
            <div className="project-meta">Credentials // Verified</div>
            <h3 className="project-title text-gradient">Certifications</h3>
          </div>
          <span className="lux-count">
            <b>{String(CERTIFICATIONS.length).padStart(2, "0")}</b> / ISSUED
          </span>
        </div>

        <ol className="cert-list">
          {CERTIFICATIONS.map((cert, i) => (
            <li key={cert.name} className="cert-row">
              <span className="cert-index">{String(i + 1).padStart(2, "0")}</span>
              <div className="cert-body">
                <div className="cert-name">{cert.name}</div>
                {cert.issuer && <div className="cert-issuer">{cert.issuer}</div>}
              </div>
              <span className="cert-date">{cert.date}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Organizations & Hobbies */}
      <div className="project-card lux-card">
        <span className="lux-watermark" aria-hidden="true">&amp;</span>

        <div className="lux-head">
          <div>
            <div className="project-meta">Life // Beyond Code</div>
            <h3 className="project-title text-gradient">Organizations &amp; Hobbies</h3>
          </div>
        </div>

        <div className="org-feature">
          <div className="org-logo" aria-hidden="true">
            <span>TED</span>x
          </div>
          <div className="org-info">
            <div className="org-name">TEDxVJIT</div>
            <div className="org-role">Hospitality &amp; Management</div>
            <div className="org-tag">Core Team Member</div>
          </div>
        </div>

        <div className="hobby-label">Off the clock</div>

        <div className="hobby-marquee" aria-hidden="true">
          <div className="hobby-track">
            {[...HOBBIES, ...HOBBIES].map((hobby, i) => (
              <span key={i} className="hobby-item">{hobby}</span>
            ))}
          </div>
        </div>

        <ul className="hobby-chips" aria-label="Hobbies">
          {HOBBIES.map((hobby) => (
            <li key={hobby} className="hobby-chip">{hobby}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
