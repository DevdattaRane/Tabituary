import React, { useState, useEffect, useRef } from 'react';
import Scene from './Scene';
import type { Preferences } from './prefs';
import { ArrowUpRight, ArrowRight, Compass, ShieldAlert, Sparkles, Feather } from 'lucide-react';

export default function Home({ prefs }: { prefs: Preferences }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeStation, setActiveStation] = useState(0);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });

  // Liquid Cursor Pointer Tracker
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  // Track global scroll for camera flythrough down gothic mausoleum
  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const p = total > 0 ? window.scrollY / total : 0;
      setScrollProgress(p);

      if (p < 0.25) setActiveStation(0);
      else if (p < 0.55) setActiveStation(1);
      else if (p < 0.8) setActiveStation(2);
      else setActiveStation(3);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stations = [
    {
      kicker: 'STATION I · THE GRAND PORTAL',
      title: 'Every tab deserves a proper goodbye.',
      desc: 'Billions of digital companions are extinguished without ceremony or closure. We provide the solemn bereavement they earned.',
    },
    {
      kicker: 'STATION II · THE HALL OF FORGOTTEN TUTORIALS',
      title: '“Learn Python in 10 Hours”',
      desc: 'Open for 183 consecutive days. Faithfully pinned in the browser bar. Watched for precisely 4 minutes before abandonment.',
    },
    {
      kicker: 'STATION III · THE MEMORIAL OF VOLATILE RAM',
      title: '14.7 Trillion Addressable Casualties.',
      desc: 'No browser company perfected the closure experience. Tabituary monetizes that certainty with luxury caskets and perpetual memory.',
    },
    {
      kicker: 'STATION IV · THE SACRED DEPARTURE ALTAR',
      title: 'Some tabs deserve more than Cmd + W.',
      desc: 'Give your deceased research tabs, shopping carts, and unfinished drafts an eternal resting place in our digital cemetery.',
    },
  ];

  return (
    <div className="mausoleum-page" style={{ minHeight: '350vh', position: 'relative' }}>
      {/* 1. Full-Screen Persistent 3D Gothic Canvas */}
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

      {/* 2. Liquid Cursor Reveal Overlay */}
      <div
        className="liquid-cursor-mask"
        style={{
          position: 'fixed',
          top: cursorPos.y - 120,
          left: cursorPos.x - 120,
          width: '240px',
          height: '240px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,166,107,0.12) 0%, rgba(0,0,0,0) 70%)',
          pointerEvents: 'none',
          zIndex: 2,
          transition: 'transform 0.08s ease-out',
        }}
      />

      {/* 3. Spatial Narrative Journey (HUD layer over 3D world) */}
      <div style={{ position: 'relative', zIndex: 10, pointerEvents: 'none' }}>
        {/* Hero Section */}
        <section
          style={{
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '0 4rem',
            maxWidth: '900px',
            pointerEvents: 'auto',
          }}
        >
          <div className="eyebrow">
            <i /> EST. 2026 · DIGITAL DEATH-TECH · $1.2B VALUATION
          </div>
          <h1
            style={{
              fontSize: 'clamp(3rem, 6vw, 5.5rem)',
              lineHeight: 1.05,
              margin: '1rem 0',
              color: 'var(--ivory)',
              textShadow: '0 4px 30px rgba(0,0,0,0.9)',
            }}
          >
            Closure for your <em style={{ color: 'var(--gold-bright)' }}>closures.</em>
          </h1>
          <p
            style={{
              fontSize: '1.25rem',
              color: 'var(--stone)',
              maxWidth: '560px',
              textShadow: '0 2px 10px rgba(0,0,0,0.8)',
            }}
          >
            The world's premier digital bereavement institution for deceased browser tabs.
          </p>
          <div className="ctas" style={{ marginTop: '2rem' }}>
            <a href="#arrange" className="primary">
              Arrange a Funeral <ArrowUpRight size={18} />
            </a>
            <a href="#cemetery" className="secondary">
              Explore Cemetery <ArrowRight size={18} />
            </a>
          </div>

          <div style={{ marginTop: '4rem', display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--gold-dark)', fontSize: '0.8rem', letterSpacing: '0.15em' }}>
            <Compass size={16} /> SCROLL DOWN TO EXPLORE THE MAUSOLEUM CORRIDOR
          </div>
        </section>

        {/* Station 2: Hall of Forgotten Tutorials */}
        <section
          style={{
            height: '90vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            padding: '0 4rem',
            pointerEvents: 'auto',
          }}
        >
          <div
            style={{
              background: 'rgba(10, 10, 12, 0.85)',
              backdropFilter: 'blur(16px)',
              border: '1px solid var(--border-gold)',
              padding: '3rem',
              borderRadius: '4px',
              maxWidth: '520px',
              boxShadow: '0 20px 50px rgba(0,0,0,0.9)',
            }}
          >
            <span className="biz-kicker">{stations[1].kicker}</span>
            <h2 style={{ fontSize: '2.2rem', color: 'var(--ivory)', margin: '0.5rem 0 1rem' }}>
              {stations[1].title}
            </h2>
            <p style={{ color: 'var(--stone)', fontSize: '1rem', lineHeight: 1.6 }}>
              {stations[1].desc}
            </p>
            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', fontSize: '0.8rem', color: 'var(--gold-bright)' }}>
              <span>✦ 247 MB RAM Occupied</span>
              <span>✦ Accidental Cmd + W</span>
            </div>
          </div>
        </section>

        {/* Station 3: The Metrics & Corporate Parody */}
        <section
          style={{
            height: '90vh',
            display: 'flex',
            alignItems: 'center',
            padding: '0 4rem',
            pointerEvents: 'auto',
          }}
        >
          <div
            style={{
              background: 'rgba(10, 10, 12, 0.85)',
              backdropFilter: 'blur(16px)',
              border: '1px solid var(--border-subtle)',
              padding: '3rem',
              borderRadius: '4px',
              maxWidth: '560px',
              boxShadow: '0 20px 50px rgba(0,0,0,0.9)',
            }}
          >
            <span className="biz-kicker">{stations[2].kicker}</span>
            <h2 style={{ fontSize: '2.2rem', color: 'var(--ivory)', margin: '0.5rem 0 1.5rem' }}>
              {stations[2].title}
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
              <div>
                <strong style={{ display: 'block', fontSize: '2.2rem', color: 'var(--gold-bright)', fontFamily: 'var(--font-serif)' }}>$1.2B</strong>
                <small style={{ color: 'var(--stone)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Fictional Valuation</small>
              </div>
              <div>
                <strong style={{ display: 'block', fontSize: '2.2rem', color: 'var(--burgundy-bright)', fontFamily: 'var(--font-serif)' }}>100%</strong>
                <small style={{ color: 'var(--stone)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Resurrection Failure</small>
              </div>
            </div>
            <p style={{ color: 'var(--stone)', fontSize: '0.95rem' }}>{stations[2].desc}</p>
          </div>
        </section>

        {/* Station 4: Final Altar & CTA */}
        <section
          style={{
            height: '90vh',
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
              background: 'rgba(10, 10, 12, 0.9)',
              backdropFilter: 'blur(20px)',
              border: '1px solid var(--border-gold)',
              padding: '3.5rem 2.5rem',
              borderRadius: '4px',
              maxWidth: '680px',
              boxShadow: '0 25px 60px rgba(0,0,0,0.95)',
            }}
          >
            <span className="eyebrow" style={{ justifyContent: 'center' }}>
              THE MOMENT OF DISMISSAL
            </span>
            <h2 style={{ fontSize: '2.8rem', color: 'var(--ivory)', margin: '1rem 0' }}>
              {stations[3].title}
            </h2>
            <p style={{ color: 'var(--stone)', fontSize: '1.1rem', maxWidth: '500px', margin: '0 auto 2rem' }}>
              {stations[3].desc}
            </p>
            <a href="#arrange" className="primary" style={{ fontSize: '1rem', padding: '1rem 2.2rem' }}>
              Conduct a Ceremony <ArrowUpRight size={20} />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
