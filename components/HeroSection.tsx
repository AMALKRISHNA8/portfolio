'use client';

import { useEffect, useRef, useState, PointerEvent } from 'react';
import styles from './HeroSection.module.css';
import fx from './HeroEffects.module.css';
import stage from './HeroStage.module.css';
import Magnetic from './Magnetic';
import { onIntroFinished } from '@/lib/introState';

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

const FLOATERS = [
  { label: 'Nmap', icon: 'fas fa-network-wired', left: '6%', top: '9%', delay: '0s' },
  { label: 'Python', icon: 'fab fa-python', left: '84%', top: '70%', delay: '1.6s' },
  { label: 'Wireshark', icon: 'fas fa-wave-square', left: '4%', top: '66%', delay: '2.8s' },
  { label: 'FastAPI', icon: 'fas fa-bolt', left: '88%', top: '30%', delay: '0.9s' },
];

const PARTICLES = [
  { left: '12%', top: '22%', delay: '0s' },
  { left: '28%', top: '68%', delay: '2.2s', violet: true },
  { left: '46%', top: '14%', delay: '4.1s' },
  { left: '62%', top: '82%', delay: '1.2s', violet: true },
  { left: '78%', top: '18%', delay: '3.3s' },
  { left: '91%', top: '54%', delay: '5.4s' },
];

const ROLES = [
  'Cyber Security',
  'Software Developer',
  'Full-Stack Web Apps',
  'Python Security Tools',
];

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [typed, setTyped] = useState(ROLES[0].length);
  const [deleting, setDeleting] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduceMotion) {
      setIsVisible(true);
      return;
    }

    const stop = onIntroFinished(() => setIsVisible(true));
    /* Safety net: show the hero even if the intro never reports back. */
    const fallback = window.setTimeout(() => setIsVisible(true), 6000);

    return () => {
      stop();
      window.clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReducedMotion(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  /* Typewriter for the role line in the eyebrow. Starts once the hero shows. */
  useEffect(() => {
    if (!isVisible || reducedMotion) return;
    const current = ROLES[roleIndex];
    let timer: number;

    if (!deleting) {
      if (typed < current.length) {
        timer = window.setTimeout(() => setTyped((n) => n + 1), 65);
      } else {
        timer = window.setTimeout(() => setDeleting(true), 1800);
      }
    } else if (typed > 0) {
      timer = window.setTimeout(() => setTyped((n) => n - 1), 32);
    } else {
      timer = window.setTimeout(() => {
        setRoleIndex((i) => (i + 1) % ROLES.length);
        setDeleting(false);
      }, 220);
    }

    return () => window.clearTimeout(timer);
  }, [isVisible, reducedMotion, roleIndex, typed, deleting]);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el || event.pointerType !== 'mouse') return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--px', px.toFixed(3));
    el.style.setProperty('--py', py.toFixed(3));
  };

  const handlePointerLeave = () => {
    const el = heroRef.current;
    if (!el) return;
    el.style.setProperty('--px', '0');
    el.style.setProperty('--py', '0');
  };

  return (
    <section
      id="hero"
      className={styles.hero}
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className={fx.aurora} aria-hidden="true" />
      <div className={stage.gridDrift} aria-hidden="true" />
      <div className={stage.particles} aria-hidden="true">
        {PARTICLES.map((p) => (
          <span
            key={`${p.left}-${p.top}`}
            className={`${stage.particle} ${p.violet ? stage.particleViolet : ''}`}
            style={{ left: p.left, top: p.top, animationDelay: p.delay }}
          />
        ))}
      </div>
      <div className={styles.mouseGlow} aria-hidden="true" />
      <div className={styles.scanline} aria-hidden="true" />

      <div className={styles.floaters} aria-hidden="true">
        {FLOATERS.map((item) => (
          <span
            key={item.label}
            className={`${styles.floater} ${fx.parallaxChip}`}
            style={{ left: item.left, top: item.top, animationDelay: item.delay }}
          >
            <i className={item.icon} /> {item.label}
          </span>
        ))}
      </div>

      <div className={`${styles.container} ${isVisible ? `${styles.visible} ${stage.visible}` : ''}`}>
        <div className={styles.content}>
          <div className={styles.metaRow}>
            <span className={`${styles.statusPill} ${stage.statusPillFx}`}>
              <span className={styles.statusDot} aria-hidden="true" />
              Open to Entry-Level Roles · Graduating 2027
            </span>
            <span className={styles.locationTag}>
              <i className="fas fa-location-dot" aria-hidden="true" />
              Kerala, India
            </span>
          </div>

          <p
            className={styles.nameEyebrow}
            aria-label="Amal Krishna A.K — Cyber Security & Software Developer"
          >
            <span className={stage.rolePrefix} aria-hidden="true">
              Amal Krishna A.K —{' '}
            </span>
            <span className={stage.roleText} aria-hidden="true">
              {reducedMotion
                ? 'Cyber Security & Software Developer'
                : ROLES[roleIndex].slice(0, typed)}
            </span>
            <span className={stage.caret} aria-hidden="true" />
          </p>

          <h1 className={`${styles.headline} ${stage.headlineType}`}>
            <span className={stage.headlineLine}>
              <span className={`${stage.word} ${stage.word1}`}>Building</span>{' '}
              <span className={`${stage.word} ${stage.word2}`}>
                <span className={`${styles.headlineAccent} ${fx.headlineAccent}`}>Secure</span>
              </span>{' '}
              <span className={`${stage.word} ${stage.word3}`}>
                <span className={stage.headlineSerif}>Digital</span>
              </span>
            </span>
            <br />
            <span className={stage.headlineLine}>
              <span className={`${stage.word} ${stage.word4}`}>
                <span className={stage.headlineEnd}>Experiences.</span>
              </span>
            </span>
            <span className={stage.headlineRule} aria-hidden="true" />
          </h1>

          <p className={styles.description}>
            Final-year B.Tech CSE (Cyber Security) student at SJCET Palai. I build
            full-stack web applications and Python security tools, and I am looking
            for my first software or security role.
          </p>

          <div className={styles.actions}>
            <Magnetic>
              <a
                href="#projects"
                className={`${styles.primaryBtn} ${stage.primaryFx} ${stage.focusRing}`}
              >
                Explore My Work{' '}
                <i className={`fas fa-arrow-right ${stage.btnArrow}`} aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic strength={7}>
              <a
                href="https://github.com/AMALKRISHNA8/Resume"
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.secondaryBtn} ${stage.focusRing}`}
              >
                <i className="fas fa-file-lines" aria-hidden="true" /> View Resume
                Source
              </a>
            </Magnetic>
          </div>

          <div className={styles.socials}>
            <a
              href="https://github.com/AMALKRISHNA8"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.socialLink} ${stage.focusRing}`}
            >
              <i className="fab fa-github" aria-hidden="true" /> GitHub
            </a>
            <span className={styles.socialDivider} aria-hidden="true" />
            <a
              href="https://linkedin.com/in/amal-krishna-a-k"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.socialLink} ${stage.focusRing}`}
            >
              <i className="fab fa-linkedin-in" aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </div>

        <div className={styles.visualStage} aria-hidden="true">
          <div className={stage.radarWrap}>
            <span className={stage.radarHalo} />
            <div className={`${styles.radar} ${fx.radarParallax}`}>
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
            <span className={fx.corePulse} />
            <span className={`${fx.corePulse} ${fx.corePulseLate}`} />
            <div className={fx.orbit}>
              <span className={`${fx.orbitNode} ${fx.orbitNode1}`} />
              <span className={`${fx.orbitNode} ${fx.orbitNode2}`} />
            </div>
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
          </div>
          <div className={styles.radarLabels}>
            <span>scan // 43 MHz</span>
            <span className={styles.radarStatus}>
              <i className="fas fa-circle" aria-hidden="true" /> SIGNAL LOCKED
            </span>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className={`${fx.scrollCue} ${stage.focusRing}`}
        aria-label="Scroll to the about section"
      >
        <span className={fx.scrollMouse} aria-hidden="true">
          <span className={fx.scrollWheel} />
        </span>
        <span>Scroll to explore</span>
      </a>

      <div className={`${styles.marquee} ${fx.tickerFade}`} aria-hidden="true">
        <div className={`${styles.marqueeTrack} ${fx.tickerTrack}`}>
          {[...TICKER, ...TICKER].map((word, i) => (
            <span key={`${word}-${i}`} className={`${styles.marqueeItem} ${fx.tickerItem}`}>
              {word}
              <i className="fas fa-asterisk" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
