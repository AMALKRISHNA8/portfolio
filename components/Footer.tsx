const LINKS = [
  { label: 'GitHub', href: 'https://github.com/AMALKRISHNA8', icon: 'fab fa-github' },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/amal-krishna-a-k',
    icon: 'fab fa-linkedin-in',
  },
  { label: 'Email', href: 'mailto:amalkrishnacr8@gmail.com', icon: 'fas fa-envelope' },
];

export default function Footer() {
  return (
    <footer className="zero-g-footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <div className="satellite-wrapper float-slow" aria-hidden="true">
            <svg className="satellite-svg" viewBox="0 0 40 40" fill="none">
              <circle
                cx="20"
                cy="20"
                r="16"
                stroke="#00f0ff"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                opacity="0.5"
              />
              <circle cx="20" cy="20" r="4" fill="#00f0ff" />
              <rect x="6" y="18" width="6" height="4" fill="#38bdf8" rx="1" />
              <rect x="28" y="18" width="6" height="4" fill="#38bdf8" rx="1" />
            </svg>
          </div>
          <div className="footer-copy">
            <strong>Amal Krishna A.K</strong>
            <span>© {new Date().getFullYear()} Amal Krishna A.K</span>
            <span>Kerala, India · Built with Next.js and TypeScript</span>
          </div>
        </div>

        <div className="footer-right">
          <div className="footer-social-links">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={link.label}
                title={link.label}
              >
                <i className={link.icon} aria-hidden="true"></i>
              </a>
            ))}
          </div>
          <a href="#main" className="orbit-top-btn">
            <i className="fas fa-chevron-up" aria-hidden="true"></i> Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
