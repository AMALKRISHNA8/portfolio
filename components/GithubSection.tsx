const REPOS = [
  {
    name: 'spend-wise-',
    lang: 'TypeScript',
    desc: 'Full-stack personal finance app. React, FastAPI and SQLite.',
    url: 'https://github.com/AMALKRISHNA8/spend-wise-',
  },
  {
    name: 'Secureops-project',
    lang: 'Python',
    desc: 'Security event monitoring platform with a rule-based detection engine.',
    url: 'https://github.com/AMALKRISHNA8/Secureops-project',
  },
  {
    name: 'security-port-scanner',
    lang: 'Python',
    desc: 'Network assessment engine with a Next.js results dashboard.',
    url: 'https://github.com/AMALKRISHNA8/security-port-scanner',
  },
  {
    name: 'AttendTrack',
    lang: 'TypeScript',
    desc: 'Attendance tracking web app built with React and Vite.',
    url: 'https://github.com/AMALKRISHNA8/AttendTrack',
  },
];

const LANG_COLOR: Record<string, string> = {
  TypeScript: '#3178c6',
  Python: '#3776ab',
};

export default function GithubSection() {
  return (
    <section id="github" className="section-padding">
      <div className="container">
        <div className="glass-card github-callout-card float-slow">
          <div className="github-callout-grid">
            <div className="github-text-side">
              <span className="section-tag">
                <i className="fab fa-github"></i> GitHub
              </span>
              <h2 className="callout-title">
                Code I Keep <span className="glow-text">Public</span>
              </h2>
              <p className="callout-desc">
                A selection of public repositories, each with a README that lists
                the setup steps. Open one to read the source, or visit my profile
                for the full list of work.
              </p>
              <a
                href="https://github.com/AMALKRISHNA8"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary float-btn"
              >
                <i className="fab fa-github" aria-hidden="true"></i> Visit GitHub
                Profile <i className="fas fa-external-link-alt" aria-hidden="true"></i>
              </a>
            </div>

            <div className="github-repo-list">
              {REPOS.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="github-repo-card"
                >
                  <div className="github-repo-top">
                    <i className="fas fa-book-bookmark" aria-hidden="true"></i>
                    <span className="github-repo-name">{repo.name}</span>
                    <i
                      className="fas fa-arrow-up-right-from-square"
                      aria-hidden="true"
                    ></i>
                  </div>
                  <p className="github-repo-desc">{repo.desc}</p>
                  <div className="github-repo-bottom">
                    <span className="github-repo-lang">
                      <span
                        className="github-lang-dot"
                        style={{ background: LANG_COLOR[repo.lang] ?? '#00e5ff' }}
                        aria-hidden="true"
                      />
                      {repo.lang}
                    </span>
                    <span className="github-repo-open" aria-hidden="true">
                      View repo <i className="fas fa-arrow-right" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
