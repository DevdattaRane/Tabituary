import React, { useState, useEffect } from 'react';
import { getFunerals, complete, Funeral } from './data';
import Scene from './Scene';
import { CheckCircle2, ArrowRight, Printer, Sparkles } from 'lucide-react';

export default function Ceremony({ funeralId }: { funeralId: string }) {
  const [funeral, setFuneral] = useState<Funeral | null>(null);
  const [stage, setStage] = useState(0); // 0 to 6
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const list = getFunerals();
    const target = list.find((f) => f.id === funeralId) || list[0];
    if (target) {
      setFuneral(target);
      if (target.status === 'completed') {
        setCompleted(true);
        setStage(6);
      }
    }
  }, [funeralId]);

  // Cinematic 7-Stage Cutscene Timeline
  useEffect(() => {
    if (completed || !funeral) return;

    const timer = setInterval(() => {
      setStage((prev) => {
        if (prev < 5) return prev + 1;
        complete(funeral.id);
        setCompleted(true);
        clearInterval(timer);
        return 6;
      });
    }, 4500);

    return () => clearInterval(timer);
  }, [funeral, completed]);

  const handleSkip = () => {
    if (funeral && !completed) {
      complete(funeral.id);
      setCompleted(true);
      setStage(6);
    }
  };

  if (!funeral) {
    return (
      <div style={{ textAlign: 'center', padding: '8rem 2rem' }}>
        <h2>Entering Ceremonial Chamber…</h2>
      </div>
    );
  }

  const stageDescriptions = [
    { title: 'STAGE I · THE SACRED ENTRANCE', text: 'The camera approaches the central ceremonial catafalque through the gothic nave.' },
    { title: 'STAGE II · REMEMBRANCE & RECOGNITION', text: `For ${funeral.ageValue} ${funeral.ageUnit}, "${funeral.title}" remained patient in your browser.` },
    { title: 'STAGE III · THE SACRED EULOGY', text: funeral.eulogy },
    { title: 'STAGE IV · THE FINAL DEPARTURE', text: 'The luxury casket lid opens. The departed browser tab descends into rest.' },
    { title: 'STAGE V · PARTICLE DISINTEGRATION', text: 'The digital mesh dissolves into 3,000 luminous golden ash particles.' },
    { title: 'STAGE VI · ETERNAL ARCHIVAL', text: 'Your tab has successfully entered eternal loading. Cache forever consecrated.' },
  ];

  return (
    <div className="ceremony-container" style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      {/* 1. Full-Viewport Cinematic 3D Scene */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1 }}>
        <Scene kind="ceremony" coffinId={funeral.coffinId} title={funeral.title} stage={stage} />
      </div>

      {/* 2. Cinematic Letterbox & Spatial HUD */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '2.5rem 3.5rem',
          pointerEvents: 'none',
        }}
      >
        {/* Top Header bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', pointerEvents: 'auto' }}>
          <div>
            <span className="eyebrow">CHAMBER OF ETERNAL LOADING · RITUAL CUTSCENE</span>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--ivory)', margin: '0.2rem 0' }}>
              {funeral.title}
            </h1>
          </div>
          {!completed && (
            <button
              onClick={handleSkip}
              className="control-btn"
              style={{ background: 'rgba(10, 10, 12, 0.8)', borderColor: 'var(--border-gold)', color: 'var(--gold-bright)' }}
            >
              Skip Cutscene ⏭
            </button>
          )}
        </div>

        {/* Bottom Dialogue / Eulogy Prompter */}
        {!completed ? (
          <div
            style={{
              maxWidth: '750px',
              margin: '0 auto',
              background: 'rgba(8, 8, 10, 0.85)',
              backdropFilter: 'blur(20px)',
              border: '1px solid var(--border-gold)',
              borderRadius: '4px',
              padding: '2rem 2.5rem',
              textAlign: 'center',
              boxShadow: '0 20px 50px rgba(0,0,0,0.9)',
              pointerEvents: 'auto',
            }}
          >
            <span className="biz-kicker" style={{ color: 'var(--gold-bright)' }}>
              {stageDescriptions[Math.min(stage, 5)].title}
            </span>
            <p
              style={{
                fontFamily: 'var(--font-editorial)',
                fontSize: '1.35rem',
                color: 'var(--ivory)',
                fontStyle: 'italic',
                margin: '0.8rem 0 1.2rem',
                lineHeight: 1.5,
              }}
            >
              "{stageDescriptions[Math.min(stage, 5)].text}"
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem' }}>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <span
                  key={i}
                  style={{
                    width: '12px',
                    height: '6px',
                    borderRadius: '3px',
                    background: i <= stage ? 'var(--gold-bright)' : 'rgba(255,255,255,0.1)',
                  }}
                />
              ))}
            </div>
          </div>
        ) : (
          /* Concluded Overlay */
          <div
            style={{
              maxWidth: '650px',
              margin: '0 auto',
              background: 'rgba(8, 8, 10, 0.92)',
              backdropFilter: 'blur(24px)',
              border: '1px solid var(--gold-bright)',
              borderRadius: '4px',
              padding: '2.5rem',
              textAlign: 'center',
              pointerEvents: 'auto',
              boxShadow: '0 25px 60px rgba(0,0,0,0.95)',
            }}
          >
            <CheckCircle2 size={46} style={{ color: 'var(--gold-bright)', margin: '0 auto 1rem' }} />
            <h2 style={{ fontSize: '2rem', color: 'var(--ivory)', margin: '0 0 0.5rem' }}>
              Your tab has entered eternal loading.
            </h2>
            <p style={{ color: 'var(--stone)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
              The burial is finalized. A physical grave has been instantiated in the 3D cemetery under ID <strong>{funeral.graveId}</strong>.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#cemetery" className="primary">
                Visit Grave in 3D Cemetery <ArrowRight size={16} />
              </a>
              <button className="secondary" onClick={() => window.print()}>
                <Printer size={16} /> Print Death Certificate
              </button>
              <a href="#arrange" className="secondary">
                Arrange Another
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
