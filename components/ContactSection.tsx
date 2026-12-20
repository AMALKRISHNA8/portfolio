'use client';

import { useState, FormEvent } from 'react';

const EMAIL = 'amalkrishnacr8@gmail.com';
const LINKEDIN = 'https://linkedin.com/in/amal-krishna-a-k';
const GITHUB = 'https://github.com/AMALKRISHNA8';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  /**
   * No form service key is set, so the form builds a mail draft.
   * This keeps the contact path working with no backend.
   */
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = `Portfolio contact from ${name}`;
    const body = `${message}\n\n— ${name}\n${email}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section-padding">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">
            <i className="fas fa-paper-plane"></i> Contact
          </span>
          <h2 className="section-title">
            Let Us <span className="glow-text">Talk</span>
          </h2>
          <p className="section-subtitle">
            Open to entry-level software and security roles, and to project work
          </p>
        </div>

        <div className="contact-grid">
          <div className="glass-card contact-info-card float-slow">
            <h3>Amal Krishna A.K</h3>
            <p className="c-sub">
              B.Tech CSE (Cyber Security) student, SJCET Palai · Kerala, India
            </p>

            <div className="contact-links-list">
              <a href={`mailto:${EMAIL}`} className="c-link-box">
                <div className="c-icon">
                  <i className="fas fa-envelope" aria-hidden="true"></i>
                </div>
                <div>
                  <div className="c-label">Email</div>
                  <div className="c-val">{EMAIL}</div>
                </div>
              </a>

              <a
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="c-link-box"
              >
                <div className="c-icon blue-icon">
                  <i className="fab fa-linkedin-in" aria-hidden="true"></i>
                </div>
                <div>
                  <div className="c-label">LinkedIn</div>
                  <div className="c-val">linkedin.com/in/amal-krishna-a-k</div>
                </div>
              </a>

              <a
                href={GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="c-link-box"
              >
                <div className="c-icon purple-icon">
                  <i className="fab fa-github" aria-hidden="true"></i>
                </div>
                <div>
                  <div className="c-label">GitHub</div>
                  <div className="c-val">github.com/AMALKRISHNA8</div>
                </div>
              </a>
            </div>

            <button
              type="button"
              className={`btn-outline-cream contact-copy-btn${
                copied ? ' is-copied' : ''
              }`}
              onClick={copyEmail}
            >
              <i className={copied ? 'fas fa-check' : 'fas fa-copy'} aria-hidden="true"></i>{' '}
              {copied ? 'Email copied' : 'Copy email address'}
            </button>
            <p className="contact-copy-note" role="status">
              {copied ? 'The address is on your clipboard.' : ''}
            </p>
          </div>

          <div className="glass-card contact-form-card float-reverse">
            <h3>Send a Message</h3>
            <p className="c-sub">
              This form opens a mail draft on your device. No data is stored here.
            </p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Role, project or question. A few lines is enough."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                ></textarea>
              </div>

              <button type="submit" className="btn-cream form-submit-btn">
                <i className="fas fa-paper-plane" aria-hidden="true"></i> Open Mail
                Draft
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
