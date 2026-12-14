'use client';

import { useEffect, useState } from 'react';
import styles from './HeroSection.module.css';

const BOOT_LINES = [
  'boot ak//portfolio',
  'load profile: amal_krishna_ak',
  'set focus: cyber_security',
  'render view: ok',
];

const TICKER = [
  'Cyber Security',
  'Software Development',
  'Post-Quantum Cryptography',
  'Network Analysis',
  'Python',
  'Next.js',
  'Linux',
];

const BLIPS = [
  { left: 30, top: 32, delay: '0s' },
  { left: 66, top: 24, delay: '0.7s' },
  { left: 74, top: 62, delay: '1.4s' },
  { left: 38, top: 72, delay: '2.1s' },
  { left: 56, top: 46, delay: '2.8s' },
];

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [bootStep, setBootStep] = useState(0);
  const [bootDone, setBootDone] = useState(false);
  const [resumeNotice, setResumeNotice] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const alreadySeen = sessionStorage.getItem('ak-boot-seen') === '1';

    if (reduceMotion || alreadySeen) {
      setBootStep(BOOT_LINES.length - 1);
      setBootDone(true);
      setIsVisible(true);
      return;
    }

    sessionStorage.setItem('ak-boot-seen', '1');

    const timers: number[] = [];
    BOOT_LINES.forEach((_, i) => {
      timers.push(
        window.setTimeout(() => setBootStep(i), 180 + i * 320)
      );
    });
    timers.push(
      window.setTimeout(() => setBootDone(true), 180 + BOOT_LINES.length * 320)
    );
    timers.push(
      window.setTimeout(
        () => setIsVisible(true),
        180 + BOOT_LINES.length * 320 + 220
      )
    );

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  const handleResumeClick = () => setResumeNotice(true);

  return (
    <section id="hero" className={styles.hero}>
      <div
        className={`${styles.boot} ${bootDone ? styles.bootOut : ''}`}
        aria-hidden="true"
      >
        <div className={styles.bootInner}>
          <div className={styles.bootMark}>AK</div>
          <div className={styles.bootLines}>
            {BOOT_LINES.map((line, i) => (
              <span
                key={line}
                className={`${styles.bootLine} ${
                  i <= bootStep ? styles.bootLineOn : ''
                }`}
              >
                <b>&gt;</b> {line}
              </span>
            ))}
          </div>
          <div className={styles.bootBar}>
            <span
              style={{
                width: `${((bootStep + 1) / BOOT_LINES.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      <div className={styles.scanline} aria-hidden="true" />

      <div
        className={`${styles.container} ${isVisible ? styles.visible : ''}`}
      >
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

          <p className={styles.nameEyebrow}>
            Portfolio / 2026 — Cyber Security &amp; Software
          </p>

          <h1 className={styles.headline}>
            Building <span className={styles.headlineAccent}>Secure</span>{' '}
            <span className={styles.headlineOutline}>Digital</span>
            <br />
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
          <div className={styles.radar}>
            <span className={`${styles.ring} ${styles.ring1}`} />
            <span className={`${styles.ring} ${styles.ring2}`} />
            <span className={`${styles.ring} ${styles.ring3}`} />
            <span className={styles.crossX} />
            <span className={styles.crossY} />
            <span className={styles.sweep} />
            {BLIPS.map((b) => (
              <span
                key={`${b.left}-${b.top}`}
                className={styles.blip}
                style={{
                  left: `${b.left}%`,
                  top: `${b.top}%`,
                  animationDelay: b.delay,
                }}
              />
            ))}
            <div className={styles.core}>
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
                  fill="rgba(0, 229, 255, 0.05)"
                />
                <path
                  d="M60 24L88 35.5V57.5C88 76.2 76 91.8 60 96.2C44 91.8 32 76.2 32 57.5V35.5L60 24Z"
                  stroke="rgba(255,255,255,0.25)"
                  strokeWidth="1.2"
                />
                <circle cx="60" cy="58" r="10" stroke="#00e5ff" strokeWidth="1.8" />
                <circle cx="60" cy="58" r="3" fill="#00e5ff" />
              </svg>
            </div>
            <span className={`${styles.corner} ${styles.cornerTL}`} />
            <span className={`${styles.corner} ${styles.cornerTR}`} />
            <span className={`${styles.corner} ${styles.cornerBL}`} />
            <span className={`${styles.corner} ${styles.cornerBR}`} />
          </div>
          <div className={styles.radarLabels}>
            <span>scan // 43 MHz</span>
            <span className={styles.radarStatus}>
              <i className="fas fa-circle" aria-hidden="true" /> SIGNAL LOCKED
            </span>
          </div>
        </div>
      </div>

      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.marqueeTrack}>
          {[...TICKER, ...TICKER].map((word, i) => (
            <span key={`${word}-${i}`} className={styles.marqueeItem}>
              {word}
              <i className="fas fa-asterisk" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
