import styles from './TimelineSection.module.css';

const EXPERIENCE = [
  {
    period: '2025',
    role: 'Cybersecurity Intern',
    place: 'Cyber Crime Police Station, Kerala',
    type: 'Internship',
    text: 'Worked with the station team on cyber crime cases. Observed how complaints are recorded and how digital evidence is handled. Studied common fraud patterns and the steps officers follow during an investigation.',
    tags: ['Digital Forensics', 'Incident Handling', 'Evidence Handling'],
  },
  {
    period: '2023 — 2027',
    role: 'B.Tech Computer Science and Engineering (Cyber Security)',
    place: "St. Joseph's College of Engineering and Technology, Palai",
    type: 'Education',
    text: 'Final-year student under the KTU 2019 scheme. CGPA 7.06. Coursework covers operating systems, computer networks, cryptography, network security and digital forensics.',
    tags: ['CGPA 7.06', 'Graduating 2027', 'KTU'],
  },
];

export default function TimelineSection() {
  return (
    <section id="experience" className="section-padding">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">
            <i className="fas fa-timeline" aria-hidden="true" /> Experience &amp; Education
          </span>
          <h2 className="section-title">
            Internship and <span className="glow-text">Study Path</span>
          </h2>
          <p className="section-subtitle">
            Where I trained, and what I study now
          </p>
        </div>

        <ol className={styles.timeline}>
          {EXPERIENCE.map((item) => (
            <li key={item.role} className={styles.item}>
              <div className={styles.marker} aria-hidden="true">
                <i
                  className={
                    item.type === 'Internship'
                      ? 'fas fa-briefcase'
                      : 'fas fa-graduation-cap'
                  }
                />
              </div>
              <div className={styles.card}>
                <div className={styles.topRow}>
                  <span className={styles.period}>{item.period}</span>
                  <span className={styles.type}>{item.type}</span>
                </div>
                <h3 className={styles.role}>{item.role}</h3>
                <p className={styles.place}>{item.place}</p>
                <p className={styles.text}>{item.text}</p>
                <ul className={styles.tags}>
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
