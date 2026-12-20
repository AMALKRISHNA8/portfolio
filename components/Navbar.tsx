'use client';

import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';

const SECTION_IDS = ['about', 'skills', 'projects', 'experience', 'contact'];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 20);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress((scrollTop / docHeight) * 100);
      }

      let current = '';
      const marker = scrollTop + 140;
      for (const id of SECTION_IDS) {
        const section = document.getElementById(id);
        if (!section) continue;
        const top = section.getBoundingClientRect().top + scrollTop;
        if (top <= marker) current = id;
      }
      if (
        scrollTop > 0 &&
        window.innerHeight + scrollTop >=
          document.documentElement.scrollHeight - 4
      ) {
        current = 'contact';
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <div
        className={styles.scrollProgress}
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
      <nav
        className={`${styles.navbar} ${isScrolled ? styles.navbarScrolled : ''}`}
        aria-label="Primary navigation"
      >
        <div className={styles.navInner}>
          <a href="#hero" className={styles.brand} onClick={closeMenu}>
            <span className={styles.brandMark}>AK</span>
            <span className={styles.brandName}>Amal Krishna A.K.</span>
          </a>

          <ul
            className={`${styles.navLinks} ${isOpen ? styles.navLinksOpen : ''}`}
          >
            <li>
              <a
                href="#about"
                className={`${styles.navLink} ${
                  activeSection === 'about' ? styles.navLinkActive : ''
                }`}
                aria-current={activeSection === 'about' ? 'location' : undefined}
                onClick={closeMenu}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#skills"
                className={`${styles.navLink} ${
                  activeSection === 'skills' ? styles.navLinkActive : ''
                }`}
                aria-current={activeSection === 'skills' ? 'location' : undefined}
                onClick={closeMenu}
              >
                Skills
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className={`${styles.navLink} ${
                  activeSection === 'projects' ? styles.navLinkActive : ''
                }`}
                aria-current={activeSection === 'projects' ? 'location' : undefined}
                onClick={closeMenu}
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#experience"
                className={`${styles.navLink} ${
                  activeSection === 'experience' ? styles.navLinkActive : ''
                }`}
                aria-current={
                  activeSection === 'experience' ? 'location' : undefined
                }
                onClick={closeMenu}
              >
                Experience
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className={`${styles.navLink} ${
                  activeSection === 'contact' ? styles.navLinkActive : ''
                }`}
                aria-current={activeSection === 'contact' ? 'location' : undefined}
                onClick={closeMenu}
              >
                Contact
              </a>
            </li>
          </ul>

          <div className={styles.navActions}>
            <a
              href="https://github.com/AMALKRISHNA8"
              className={styles.iconLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <i className="fab fa-github" />
            </a>
            <a
              href="https://linkedin.com/in/amal-krishna-a-k"
              className={styles.iconLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <i className="fab fa-linkedin-in" />
            </a>
            <a href="#contact" className={styles.ctaLink}>
              Hire Me
            </a>

            <button
              type="button"
              className={`${styles.hamburger} ${isOpen ? styles.hamburgerOpen : ''}`}
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
              onClick={() => setIsOpen((prev) => !prev)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
