import React, { useState, useEffect } from 'react';
import Scene from './Scene';
import type { Preferences } from './prefs';
import { ArrowUpRight, ArrowRight, Compass } from 'lucide-react';

export default function Home({ prefs }: { prefs: Preferences }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const p = total > 0 ? window.scrollY / total : 0;
      setScrollProgress(p);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="mausoleum-page" style={{ minHeight: '320vh', position: 'relative' }}>
      {/* 1. Full-Screen Persistent 3D Gothic Cathedral Canvas */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      >
        <Scene
          kind="home"
          scrollProgress={scrollProgress}
          reducedMotion={prefs.reducedMotion}
          quality={prefs.qualityMode}
        />
      </div>

      {/* 2. Liquid Ghostlight Cursor Mask */}
      <div
        className="liquid-cursor-mask"
        style={{
          position: 'fixed',
          top: cursorPos.y - 140,
          left: cursorPos.x - 140,
          width: '280px',
          height: '280px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(143,168,163,0.12) 0%, rgba(0,0,0,0) 70%)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />

      {/* 3. Symmetrical Editorial Architectural HUD */}
      <div style={{ position: 'relative', zIndex: 10, pointerEvents: 'none' }}>
        {/* Symmetrical Hero Section */}
        <section
          style={{
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '7rem 2rem 3rem',
            textAlign: 'center',
          }}
        >
          {/* Top Title Grouping */}
          <div style={{ pointerEvents: 'auto', maxWidth: '780px' }}>
            <div className="eyebrow" style={{ justifyContent: 'center', marginBottom: '0.6rem' }}>
              <i /> THE INSTITUTE OF DIGITAL BEREAVEMENT
            </div>
            <h1
              className="monumental"
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 4.2rem)',
                letterSpacing: '0.15em',
                color: 'var(--aged-champagne)',
                margin: '0.2rem 0',
                textShadow: '0 4px 25px rgba(0,0,0,0.85)',
              }}
            >
              TABITUARY™
            </h1>
            <p
              style={{
                fontFamily: 'var(--font-editorial)',
                fontSize: 'clamp(1.4rem, 2.5vw, 2.0rem)',
                fontStyle: 'italic',
                color: 'var(--bone-ivory)',
                margin: '0.4rem 0',
              }}
            >
              Closure for your closures.
            </p>
            <p
              style={{
                color: 'var(--cemetery-ash)',
                fontSize: '0.92rem',
                letterSpacing: '0.04em',
                maxWidth: '460px',
                margin: '0.5rem auto 0',
              }}
            >
              An eternal resting place for the tabs we leave behind.
            </p>
          </div>

          {/* Bottom Symmetrical Action Links */}
          <div
            style={{
              pointerEvents: 'auto',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1.5rem',
            }}
          >
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <a href="#arrange" className="primary">
                01 / Arrange a Funeral <ArrowUpRight size={15} />
              </a>
              <a href="#cemetery" className="secondary">
                02 / Enter the Necropolis <ArrowRight size={15} />
              </a>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'var(--cemetery-ash)',
                fontSize: '0.75rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
              }}
            >
              <Compass size={14} /> Scroll down to walk through the nave
            </div>
          </div>
        </section>

        {/* Narrative Station II: The Hall of Forgotten Tutorials */}
        <section
          style={{
            height: '85vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            padding: '0 4rem',
            pointerEvents: 'auto',
          }}
        >
          <div
            style={{
              background: 'var(--bg-panel)',
              backdropFilter: 'blur(20px)',
              border: '1px solid var(--border-stone)',
              padding: '2.8rem 3rem',
              borderRadius: '2px',
              maxWidth: '500px',
              boxShadow: '0 20px 45px rgba(0,0,0,0.8)',
            }}
          >
            <span className="biz-kicker">STATION II · THE UNFINISHED REPOSITORIES</span>
            <h2 style={{ fontSize: '2.2rem', color: 'var(--bone-ivory)', margin: '0.4rem 0 0.8rem' }}>
              “Learn Python in 10 Hours”
            </h2>
            <p style={{ color: 'var(--cemetery-ash)', fontSize: '0.95rem', lineHeight: 1.6 }}>
              Open for 183 consecutive days. Faithfully pinned in the browser bar. Watched for precisely 4 minutes before abandonment.
            </p>
            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1.2rem', fontSize: '0.78rem', color: 'var(--aged-champagne)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              <span>✦ 247 MB RAM Released</span>
              <span>✦ Accidental Cmd + W</span>
            </div>
          </div>
        </section>

        {/* Narrative Station III: The Enterprise Parody */}
        <section
          style={{
            height: '85vh',
            display: 'flex',
            alignItems: 'center',
            padding: '0 4rem',
            pointerEvents: 'auto',
          }}
        >
          <div
            style={{
              background: 'var(--bg-panel)',
              backdropFilter: 'blur(20px)',
              border: '1px solid var(--border-stone)',
              padding: '2.8rem 3rem',
              borderRadius: '2px',
              maxWidth: '520px',
              boxShadow: '0 20px 45px rgba(0,0,0,0.8)',
            }}
          >
            <span className="biz-kicker">STATION III · BEREAVEMENT CAPITAL</span>
            <h2 style={{ fontSize: '2.2rem', color: 'var(--bone-ivory)', margin: '0.4rem 0 1.2rem' }}>
              14.7 Trillion Casualties
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.2rem' }}>
              <div>
                <strong style={{ display: 'block', fontSize: '2rem', color: 'var(--aged-champagne)', fontFamily: 'var(--font-serif)' }}>$1.2B</strong>
                <small style={{ color: 'var(--cemetery-ash)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Fictional Valuation</small>
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '2rem', color: 'var(--dried-burgundy)', fontFamily: 'var(--font-serif)' }}>100%</strong>
                <small style={{ color: 'var(--cemetery-ash)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Resurrection Denials</small>
              </div>
            </div>
            <p style={{ color: 'var(--cemetery-ash)', fontSize: '0.92rem' }}>
              Browser companies perfected opening tabs. Nobody perfected closing them. Tabituary monetizes that certainty.
            </p>
          </div>
        </section>

        {/* Narrative Station IV: Sacred Altar */}
        <section
          style={{
            height: '85vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '0 2rem',
            pointerEvents: 'auto',
          }}
        >
          <div
            style={{
              background: 'var(--bg-panel)',
              backdropFilter: 'blur(24px)',
              border: '1px solid var(--border-gold)',
              padding: '3rem 2.5rem',
              borderRadius: '2px',
              maxWidth: '620px',
              boxShadow: '0 25px 55px rgba(0,0,0,0.9)',
            }}
          >
            <span className="eyebrow" style={{ justifyContent: 'center' }}>
              THE MOMENT OF DISMISSAL
            </span>
            <h2 style={{ fontSize: '2.6rem', color: 'var(--bone-ivory)', margin: '0.8rem 0' }}>
              Some tabs deserve more than Cmd + W.
            </h2>
            <p style={{ color: 'var(--cemetery-ash)', fontSize: '1rem', maxWidth: '480px', margin: '0 auto 1.8rem' }}>
              Grant your departed tabs an official eulogy, luxury coffin, and permanent grave in the Necropolis.
            </p>
            <a href="#arrange" className="primary" style={{ padding: '0.95rem 2.4rem' }}>
              01 / Conduct a Funeral <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
