const GROUPS = [
  {
    title: 'Programming',
    icon: 'fas fa-code',
    iconClass: '',
    items: [
      { icon: 'fab fa-python', label: 'Python' },
      { icon: 'fas fa-database', label: 'SQL' },
      { icon: 'fas fa-file-code', label: 'TypeScript' },
      { icon: 'fab fa-js', label: 'JavaScript' },
      { icon: 'fab fa-html5', label: 'HTML & CSS' },
    ],
  },
  {
    title: 'Frontend',
    icon: 'fas fa-display',
    iconClass: 'purple-icon',
    items: [
      { icon: 'fab fa-react', label: 'React' },
      { icon: 'fas fa-n', label: 'Next.js' },
      { icon: 'fas fa-wind', label: 'Tailwind CSS' },
      { icon: 'fas fa-bolt', label: 'Vite' },
      { icon: 'fas fa-mobile-screen', label: 'React Native' },
      { icon: 'fas fa-palette', label: 'UI/UX Basics' },
    ],
  },
  {
    title: 'Backend',
    icon: 'fas fa-server',
    iconClass: 'emerald-icon',
    items: [
      { icon: 'fas fa-bolt', label: 'FastAPI' },
      { icon: 'fab fa-node-js', label: 'Node.js' },
      { icon: 'fas fa-route', label: 'Express' },
      { icon: 'fas fa-plug', label: 'REST APIs' },
      { icon: 'fas fa-key', label: 'JWT Auth' },
      { icon: 'fas fa-diagram-project', label: 'SQLAlchemy' },
    ],
  },
  {
    title: 'Databases',
    icon: 'fas fa-database',
    iconClass: 'amber-icon',
    items: [
      { icon: 'fas fa-hard-drive', label: 'SQLite' },
      { icon: 'fas fa-elephant', label: 'PostgreSQL' },
      { icon: 'fas fa-leaf', label: 'MongoDB' },
      { icon: 'fas fa-table-columns', label: 'Schema Design' },
    ],
  },
  {
    title: 'Cybersecurity',
    icon: 'fas fa-shield-virus',
    iconClass: 'cyan-icon',
    fullWidth: true,
    items: [
      { icon: 'fas fa-network-wired', label: 'Nmap' },
      { icon: 'fas fa-wave-square', label: 'Wireshark' },
      { icon: 'fas fa-compact-disc', label: 'FTK Imager' },
      { icon: 'fas fa-search', label: 'Autopsy' },
      { icon: 'fas fa-file-code', label: 'HxD' },
      { icon: 'fas fa-file-contract', label: 'EnCase' },
      { icon: 'fas fa-user-shield', label: 'IDS / IPS' },
      { icon: 'fas fa-chart-line', label: 'SIEM' },
      { icon: 'fab fa-linux', label: 'Linux Hardening' },
      { icon: 'fas fa-fingerprint', label: 'Digital Forensics' },
      { icon: 'fas fa-lock', label: 'Cryptography' },
      { icon: 'fas fa-sitemap', label: 'Networking' },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="section-padding">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">
            <i className="fas fa-layer-group"></i> Technical Skills
          </span>
          <h2 className="section-title">
            What I Build <span className="glow-text">And Defend</span>
          </h2>
          <p className="section-subtitle">
            Grouped by programming, frontend, backend, databases and security
          </p>
        </div>

        <div className="skills-categories-grid">
          {GROUPS.map((group, index) => (
            <div
              key={group.title}
              className={`glass-card skill-cat-card ${
                index % 3 === 0
                  ? 'float-slow'
                  : index % 3 === 1
                  ? 'float-medium'
                  : 'float-fast'
              } ${group.fullWidth ? 'full-width-cat' : ''}`}
            >
              <div className="cat-header">
                <div className={`cat-icon ${group.iconClass}`}>
                  <i className={group.icon} aria-hidden="true"></i>
                </div>
                <h3>{group.title}</h3>
                <span className="cat-count">{group.items.length}</span>
              </div>
              <div className="chips-container">
                {group.items.map((item) => (
                  <span key={item.label} className="skill-badge highlight">
                    <i className={item.icon} aria-hidden="true"></i> {item.label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
