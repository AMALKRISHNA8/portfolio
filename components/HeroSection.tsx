'use client';

import { useState, useEffect } from 'react';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [resumeNotice, setResumeNotice] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 120);
    return () => clearTimeout(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((-normY * 14).toFixed(2)),
      y: Number((normX * 14).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const handleResumeClick = () => {
    setResumeNotice(true);
  };

  return (
    <section
      id="hero"
      className={`${styles.hero} ${isVisible ? styles.visible : ''}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.metaRow}>
            <span className={styles.statusPill}>
              <span className={styles.statusDot} aria-hidden="true" />
              Open to Entry-Level Opportunities
            </span>
            <span className={styles.locationTag}>
              <i className="fas fa-location-dot" aria-hidden="true" />
              Kerala, India
            </span>
          </div>

          <p className={styles.nameEyebrow}>AMAL KRISHNA A.K.</p>

          <h1 className={styles.headline}>
            Building <span className={styles.headlineAccent}>Secure</span> Digital
            Experiences.
          </h1>

          <p className={styles.description}>
            I&apos;m a Computer Science and Engineering student specializing in
            Cyber Security, interested in building practical software solutions
            and exploring digital security.
          </p>

          <div className={styles.actions}>
            <a href="#projects" className={styles.primaryBtn}>
              Explore My Work <i className="fas fa-arrow-right" aria-hidden="true" />
            </a>
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={handleResumeClick}
            >
              <i className="fas fa-download" aria-hidden="true" /> Download Resume
            </button>
          </div>

          {resumeNotice && (
            <p className={styles.resumeNotice} role="status">
              Resume PDF is not uploaded yet — please reach out via the Contact
              section for a copy.
            </p>
          )}

          <div className={styles.socials}>
            <a
              href="https://github.com/amalkrishna8"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              <i className="fab fa-github" aria-hidden="true" /> GitHub
            </a>
            <span className={styles.socialDivider} aria-hidden="true" />
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
            >
              <i className="fab fa-linkedin-in" aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </div>

        <div className={styles.visualStage} aria-hidden="true">
          <div
            className={styles.cyberScene}
            style={{
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            }}
          >
            <div className={styles.ringOuter} />
            <div className={styles.ringMiddle} />
            <div className={styles.ringInner} />
            <div className={styles.coreShield}>
              <svg
                viewBox="0 0 120 120"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={styles.shieldSvg}
              >
                <path
                  d="M60 10L102 27V58C102 84.5 84.2 106.4 60 112C35.8 106.4 18 84.5 18 58V27L60 10Z"
                  stroke="#00e5ff"
                  strokeWidth="2"
                  fill="rgba(0, 229, 255, 0.06)"
                />
                <path
                  d="M60 24L88 35.5V57.5C88 76.2 76 91.8 60 96.2C44 91.8 32 76.2 32 57.5V35.5L60 24Z"
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="1.2"
                />
                <circle cx="60" cy="58" r="10" stroke="#00e5ff" strokeWidth="1.8" />
                <circle cx="60" cy="58" r="3" fill="#00e5ff" />
              </svg>
            </div>
            <div className={styles.telemetryTop}>SEC // CSE</div>
            <div className={styles.telemetryBottom}>SYS.READY</div>
          </div>
        </div>
      </div>
    </section>
  );
}
