import React, { useState, useEffect } from 'react';
import { getFunerals, complete, Funeral } from './data';
import Scene from './Scene';
import { Sparkles, ArrowRight, CheckCircle2, FileText, Printer } from 'lucide-react';

export default function Ceremony({ funeralId }: { funeralId: string }) {
  const [funeral, setFuneral] = useState<Funeral | null>(null);
  const [step, setStep] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const list = getFunerals();
    const target = list.find((f) => f.id === funeralId) || list[0];
    if (target) {
      setFuneral(target);
      if (target.status === 'completed') {
        setCompleted(true);
        setStep(5);
      }
    }
  }, [funeralId]);

  // Stepped Ceremony Sequence
  useEffect(() => {
    if (completed || !funeral) return;

    const timer = setInterval(() => {
      setStep((prev) => {
        if (prev < 4) return prev + 1;
        // Complete funeral
        complete(funeral.id);
        setCompleted(true);
        clearInterval(timer);
        return 5;
      });
    }, 4000);

    return () => clearInterval(timer);
  }, [funeral, completed]);

  const handleSkip = () => {
    if (funeral && !completed) {
      complete(funeral.id);
      setCompleted(true);
      setStep(5);
    }
  };

  if (!funeral) {
    return (
      <div style={{ textAlign: 'center', padding: '6rem 2rem' }}>
        <h2>Loading Funeral Chamber…</h2>
      </div>
    );
  }

  const ceremonySteps = [
    {
      title: 'ENTERING THE SACRED CHAMBER',
      desc: 'We gather today to honour a devoted digital companion.',
    },
    {
      title: 'REMEMBRANCE OF PURPOSE',
      desc: `For ${funeral.ageValue} ${funeral.ageUnit}, "${funeral.title}" remained patient in your browser window.`,
    },
    {
      title: 'THE FINAL DEPARTURE',
      desc: `Tragically taken by ${funeral.causeOfDeath.toLowerCase()}, releasing ${funeral.estimatedRamMB} MB of RAM.`,
    },
    {
      title: 'EULOGY & DISSOLUTION',
      desc: funeral.eulogy,
    },
    {
      title: 'ETERNAL REST ASSIGNED',
      desc: `Interred in the ${funeral.coffinId} casket. Grave identifier: ${funeral.graveId}.`,
    },
  ];

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '3rem 2rem 6rem' }}>
      <header className="j-head">
        <small>Sacred Ceremony · Chamber of Eternal Loading</small>
        <h1>{completed ? 'Service Concluded' : 'Ceremony in Progress'}</h1>
        <p>A dignified transition from the active tab bar into eternal digital repose.</p>
      </header>

      {/* 3D Visualizer during ceremony */}
      <div style={{ height: '420px', background: 'radial-gradient(circle at center, #1b1610 0%, #050505 100%)', border: '1px solid var(--border-gold)', borderRadius: '4px', overflow: 'hidden', position: 'relative', marginBottom: '2rem' }}>
        <Scene kind="ceremony" coffinId={funeral.coffinId} title={funeral.title} progress={step * 20} />
        {!completed && (
          <button
            onClick={handleSkip}
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              padding: '0.4rem 0.8rem',
              background: 'rgba(0,0,0,0.6)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--stone)',
              borderRadius: '2px',
              fontSize: '0.75rem',
              cursor: 'pointer',
            }}
          >
            Skip to Conclusion ⏭
          </button>
        )}
      </div>

      {/* Ceremony Narrative Progress */}
      {!completed ? (
        <div style={{ background: 'var(--bg-panel)', border: '1px solid var(--border-gold)', padding: '2rem', borderRadius: '4px', textAlign: 'center' }}>
          <span className="eyebrow" style={{ justifyContent: 'center', marginBottom: '0.75rem' }}>
            {ceremonySteps[Math.min(step, 4)].title}
          </span>
          <p style={{ fontFamily: 'var(--font-editorial)', fontSize: '1.4rem', color: 'var(--ivory)', fontStyle: 'italic', maxWidth: '700px', margin: '0 auto 1.5rem' }}>
            "{ceremonySteps[Math.min(step, 4)].desc}"
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem' }}>
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: i <= step ? 'var(--gold-bright)' : 'var(--bg-charcoal)',
                  border: '1px solid var(--gold-dark)',
                  display: 'inline-block',
                }}
              />
            ))}
          </div>
        </div>
      ) : (
        /* Completion View & Certificate */
        <div>
          <div style={{ background: 'var(--bg-panel)', border: '1px solid var(--gold-antique)', padding: '2rem', borderRadius: '4px', textAlign: 'center', marginBottom: '3rem' }}>
            <CheckCircle2 size={42} style={{ color: 'var(--gold-bright)', margin: '0 auto 1rem' }} />
            <h2 style={{ fontSize: '1.75rem', color: 'var(--ivory)' }}>
              Your tab has successfully entered eternal loading.
            </h2>
            <p style={{ color: 'var(--stone)', maxWidth: '600px', margin: '0.5rem auto 1.5rem' }}>
              The burial is finalized. A perpetual grave has been registered in the Necropolis under ID <strong>{funeral.graveId}</strong>.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#cemetery" className="primary">
                Visit Grave in Cemetery <ArrowRight size={16} />
              </a>
              <button
                className="secondary"
                onClick={() => window.print()}
              >
                <Printer size={16} /> Print Official Certificate
              </button>
              <a href="#arrange" className="secondary">
                Arrange Another Funeral
              </a>
            </div>
          </div>

          {/* Render Official Death Certificate */}
          <article className="j-paper">
            <small>TABITUARY™ · THE SUPREME REGISTRAR OF DIGITAL LOSS</small>
            <h2>Certificate of Digital Death</h2>
            <p>This document officially certifies the irrevocable closure of</p>
            <h3>{funeral.title}</h3>
            <p style={{ maxWidth: '500px', margin: '1rem auto' }}>
              After <strong>{funeral.ageValue} {funeral.ageUnit}</strong> of faithful open status, this entity perished due to <em>{funeral.causeOfDeath.toLowerCase()}</em>, relinquishing an estimated {funeral.estimatedRamMB} MB of volatile memory.
            </p>
            <blockquote>“{funeral.lastWords || 'May my cache be forever preserved.'}”</blockquote>
            <p style={{ fontSize: '0.85rem', color: '#705637', marginTop: '1.5rem' }}>
              INTERRED ON {new Date(funeral.completedAt || funeral.createdAt).toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
            <div className="j-seal" aria-hidden="true">
              ✦
            </div>
            <i>Office of the Registrar · TABITUARY™ FaaS</i>
            <small style={{ marginTop: '1rem', letterSpacing: '0.2em' }}>{funeral.graveId}</small>
          </article>
        </div>
      )}
    </div>
  );
}
