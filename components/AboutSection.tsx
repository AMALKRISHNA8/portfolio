import CountUp from './CountUp';
import projects from './projectsData';

const FACTS = [
  { label: 'Degree', value: 'B.Tech CSE (Cyber Security)' },
  { label: 'College', value: 'SJCET Palai, KTU' },
  { label: 'Graduation', value: '2027' },
  { label: 'CGPA', value: '7.06' },
  { label: 'Location', value: 'Kerala, India' },
  { label: 'Status', value: 'Open to entry-level roles' },
];

const FOCUS = [
  { icon: 'fas fa-layer-group', label: 'Full-Stack Web' },
  { icon: 'fab fa-python', label: 'Python Security Tools' },
  { icon: 'fas fa-network-wired', label: 'Network Analysis' },
  { icon: 'fas fa-fingerprint', label: 'Digital Forensics' },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-padding">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">
            <i className="fas fa-user-graduate"></i> About Me
          </span>
          <h2 className="section-title">
            Software Builder with a <span className="glow-text">Security Focus</span>
          </h2>
        </div>

        <div className="about-count-strip">
          <div className="about-count">
            <strong>
              <CountUp value={projects.length} />
            </strong>
            <span>Projects built</span>
          </div>
          <div className="about-count">
            <strong>
              <CountUp value={7.06} decimals={2} />
            </strong>
            <span>Current CGPA</span>
          </div>
          <div className="about-count">
            <strong>
              <CountUp value={1} />
            </strong>
            <span>Cyber security internship</span>
          </div>
        </div>

        <div className="about-grid">
          <div className="glass-card about-main-card float-slow">
            <div className="card-header-icon">
              <i className="fas fa-graduation-cap" aria-hidden="true"></i>
            </div>
            <h3>Background</h3>
            <p className="institution-sub">
              Final-year B.Tech CSE (Cyber Security) student, SJCET Palai
            </p>

            <div className="focus-chips">
              {FOCUS.map((item) => (
                <span className="focus-chip" key={item.label}>
                  <i className={item.icon} aria-hidden="true" /> {item.label}
                </span>
              ))}
            </div>

            <div className="bio-text">
              <p>
                I am a final-year <strong>B.Tech Computer Science and Engineering</strong>{' '}
                student with a specialisation in <strong>Cyber Security</strong> at{' '}
                <strong>
                  St. Joseph&apos;s College of Engineering and Technology, Palai
                </strong>{' '}
                under KTU. I graduate in <strong>2027</strong>.
              </p>
              <p>
                I learn by building. My work runs from full-stack web applications
                with React, TypeScript and FastAPI, to Python security tools for log
                analysis, network assessment and threat detection. I also did a
                cybersecurity internship at a Cyber Crime Police Station in Kerala,
                where I saw how real cases are handled.
              </p>
              <p>
                I am now looking for an entry-level software or security role where I
                can keep learning from a strong team and ship work that people use.
              </p>
            </div>

            <div className="about-stats-grid">
              {FACTS.map((fact) => (
                <div className="stat-box" key={fact.label}>
                  <span className="sb-label">{fact.label}</span>
                  <span
                    className={`sb-val ${
                      fact.label === 'Status' ? 'status-green' : ''
                    }`}
                  >
                    {fact.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card about-interests-card float-reverse">
            <div className="card-header-icon purple-icon">
              <i className="fas fa-compass" aria-hidden="true"></i>
            </div>
            <h3>How I Work</h3>
            <p className="institution-sub">Habits I bring to a team</p>

            <div className="interests-list">
              <div className="interest-item float-fast">
                <span className="i-emoji">🧪</span>
                <div>
                  <strong className="i-title">Build to learn</strong>
                  <span className="i-desc">
                    I turn each topic into a small working project
                  </span>
                </div>
              </div>
              <div className="interest-item float-medium delay-1">
                <span className="i-emoji">📝</span>
                <div>
                  <strong className="i-title">Document the work</strong>
                  <span className="i-desc">
                    Clear README files, setup steps and API notes
                  </span>
                </div>
              </div>
              <div className="interest-item float-slow delay-2">
                <span className="i-emoji">🧪</span>
                <div>
                  <strong className="i-title">Test the core</strong>
                  <span className="i-desc">
                    Pytest suites cover the API paths that matter
                  </span>
                </div>
              </div>
              <div className="interest-item float-medium delay-3">
                <span className="i-emoji">⚽</span>
                <div>
                  <strong className="i-title">Play football</strong>
                  <span className="i-desc">
                    Team sport keeps me steady under pressure
                  </span>
                </div>
              </div>
              <div className="interest-item float-fast delay-4">
                <span className="i-emoji">🛡️</span>
                <div>
                  <strong className="i-title">Practice security</strong>
                  <span className="i-desc">
                    CTF challenges, forensics labs and network defence
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
