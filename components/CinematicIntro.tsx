'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './CinematicIntro.module.css';
import { finishIntro } from '@/lib/introState';

const NAME = 'AMAL KRISHNA A.K';
const LEAVE_AT = 2900;
const END_AT = 3600;

export default function CinematicIntro() {
  const [hidden, setHidden] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const timers = useRef<number[]>([]);

  /* Particles behind the initials */
  useEffect(() => {
    if (hidden) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;

    type Dot = { x: number; y: number; r: number; vx: number; vy: number; a: number };
    const dots: Dot[] = [];

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const count = width < 640 ? 38 : 64;
    for (let i = 0; i < count; i += 1) {
      dots.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.5 + 0.5,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        a: Math.random() * 0.55 + 0.2,
      });
    }

    window.addEventListener('resize', resize);
    let raf = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const dot of dots) {
        dot.x += dot.vx;
        dot.y += dot.vy;
        if (dot.x < -10) dot.x = width + 10;
        if (dot.x > width + 10) dot.x = -10;
        if (dot.y < -10) dot.y = height + 10;
        if (dot.y > height + 10) dot.y = -10;

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 229, 255, ${dot.a})`;
        ctx.shadowColor = 'rgba(0, 229, 255, 0.8)';
        ctx.shadowBlur = 8;
        ctx.fill();
      }

      ctx.shadowBlur = 0;
      for (let i = 0; i < dots.length; i += 1) {
        for (let j = i + 1; j < dots.length; j += 1) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110) {
            ctx.strokeStyle = `rgba(120, 180, 255, ${(1 - dist / 110) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [hidden]);

  /* Timing: show once per session, and let the hero know when to appear */
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const alreadySeen = sessionStorage.getItem('ak-intro-seen') === '1';

    if (reduceMotion || alreadySeen) {
      setHidden(true);
      finishIntro();
      return;
    }

    sessionStorage.setItem('ak-intro-seen', '1');
    document.documentElement.classList.add('intro-lock');

    timers.current.push(
      window.setTimeout(() => setLeaving(true), LEAVE_AT),
      window.setTimeout(() => finishIntro(), END_AT),
      window.setTimeout(() => {
        setHidden(true);
        document.documentElement.classList.remove('intro-lock');
      }, END_AT + 250)
    );

    return () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
      timers.current = [];
      document.documentElement.classList.remove('intro-lock');
    };
  }, []);

  const skip = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
    setLeaving(true);
    finishIntro();
    document.documentElement.classList.remove('intro-lock');
    window.setTimeout(() => setHidden(true), 700);
  };

  if (hidden) return null;

  return (
    <div
      className={`${styles.root} ${leaving ? styles.leaving : ''}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className={styles.particles} />

      <div className={styles.content}>
        <div className={styles.markWrap}>
          <span className={styles.markGlow} />
          <span className={`${styles.markLetter} ${styles.markA}`}>A</span>
          <span className={`${styles.markLetter} ${styles.markK}`}>K</span>
        </div>

        <p className={styles.name}>
          {NAME.split('').map((char, index) => (
            <span
              key={`${char}-${index}`}
              className={styles.nameChar}
              style={{ animationDelay: `${0.55 + index * 0.045}s` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </p>

        <p className={styles.role}>Cyber Security · Software Development</p>

        <div className={styles.bar}>
          <span />
        </div>
      </div>

      <button type="button" className={styles.skip} onClick={skip}>
        Skip intro
      </button>
    </div>
  );
}
