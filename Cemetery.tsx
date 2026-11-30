import React, { useState, useEffect } from 'react';
import { getFunerals, getMemorial, visit, Funeral } from './data';
import Scene from './Scene';
import { Flower2, Flame, Heart, RotateCcw, Search, Compass } from 'lucide-react';

export default function Cemetery({ subpage }: { subpage?: 'heaven' | 'hell' }) {
  const [funerals, setFunerals] = useState<Funeral[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [search, setSearch] = useState('');
  const [resurrecting, setResurrecting] = useState(false);
  const [resurrectStage, setResurrectStage] = useState(0);
  const [resurrectMsg, setResurrectMsg] = useState('');
  const [actionNotice, setActionNotice] = useState('');

  useEffect(() => {
    setFunerals(getFunerals().filter((f) => f.status === 'completed'));
  }, []);

  const selectedFuneral = funerals[selectedIndex] || funerals[0];
  const memorial = selectedFuneral ? getMemorial(selectedFuneral.id) : null;

  // Handle respect keyboard shortcut 'F'
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        (e.key === 'f' || e.key === 'F') &&
        !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
      ) {
        if (selectedFuneral) {
          visit(selectedFuneral.id, 'respects');
          setActionNotice('Respect successfully transmitted. [F key recorded]');
          setFunerals([...getFunerals().filter((f) => f.status === 'completed')]);
          setTimeout(() => setActionNotice(''), 2500);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedFuneral]);

  const handleAction = (type: 'flowers' | 'candles' | 'respects') => {
    if (!selectedFuneral) return;
    visit(selectedFuneral.id, type);
    setActionNotice(
      type === 'respects'
        ? 'Respect transmitted to the departed tab.'
        : type === 'flowers'
        ? 'A 3D flower arrangement has been placed beside the headstone.'
        : 'The eternal candle flame has been illuminated.'
    );
    setFunerals([...getFunerals().filter((f) => f.status === 'completed')]);
    setTimeout(() => setActionNotice(''), 3000);
  };

  // 7-Stage Resurrection Failure Protocol
  const handleResurrect = () => {
    if (!selectedFuneral) return;
    setResurrecting(true);
    setResurrectStage(1);

    const stages = [
      'Querying browser memory allocations for deleted DOM trees…',
      'Reconstructing fragmented cookies and sessionStorage…',
      'Negotiating with the Afterlife Daemon (Port 666)…',
      'Submitting Executive Waiver to Tabuary Board of Directors…',
      'Allocating 247 MB physical RAM to restore process (99%)…',
      'CRITICAL FAILURE: Resurrection denied. Closure is company policy.',
    ];

    let current = 0;
    const interval = setInterval(() => {
      current++;
      if (current < stages.length) {
        setResurrectStage(current + 1);
        setResurrectMsg(stages[current]);
      } else {
        clearInterval(interval);
        visit(selectedFuneral.id, 'resurrectionAttempts');
        setTimeout(() => {
          setResurrecting(false);
          setResurrectStage(0);
        }, 4500);
      }
    }, 1000);
  };

  return (
    <div className="cemetery-3d-world" style={{ position: 'relative', minHeight: '100vh', background: '#07080a' }}>
      {/* 1. Full-screen 3D Explorable World */}
      <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 1 }}>
        <Scene
          kind={subpage === 'heaven' ? 'heaven' : subpage === 'hell' ? 'hell' : 'cemetery'}
          selectedGraveIndex={selectedIndex}
        />
      </div>

      {/* 2. Spatial HUD & Navigation Controls */}
      <div style={{ position: 'relative', zIndex: 10, padding: '2rem 3rem', pointerEvents: 'none' }}>
        <header style={{ maxWidth: '650px', marginBottom: '1.5rem', pointerEvents: 'auto' }}>
          <span className="biz-kicker">
            {subpage === 'heaven'
              ? 'THE CELESTIAL ARCHIVE · TAB HEAVEN'
              : subpage === 'hell'
              ? 'THE ETERNAL POP-UP · TAB HELL'
              : 'THE NECROPOLIS · EXPLORABLE 3D CEMETERY'}
          </span>
          <h1 style={{ fontSize: '2.5rem', color: 'var(--ivory)', margin: '0.2rem 0 0.5rem' }}>
            {subpage === 'heaven'
              ? 'Resting Place of Fulfilled Tabs'
              : subpage === 'hell'
              ? 'The Realm of Tracking Cookies'
              : 'Perpetual Digital Resting Grounds'}
          </h1>
          <p style={{ color: 'var(--stone)', fontSize: '0.95rem' }}>
            {subpage === 'heaven'
              ? 'Where tabs that finished their assignments and paid their bills reside.'
              : subpage === 'hell'
              ? 'Where infinite loops, auto-playing video banners, and cookie prompts wander forever.'
              : 'Every completed funeral instantiates a physical tombstone in this cemetery.'}
          </p>

          <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1rem' }}>
            <a href="#cemetery" className={`control-btn ${!subpage ? 'active' : ''}`}>
              The Necropolis
            </a>
            <a href="#cemetery/heaven" className={`control-btn ${subpage === 'heaven' ? 'active' : ''}`}>
              ✦ Tab Heaven
            </a>
            <a href="#cemetery/hell" className={`control-btn ${subpage === 'hell' ? 'active' : ''}`}>
              ☠ Tab Hell
            </a>
          </div>
        </header>

        {actionNotice && (
          <div
            style={{
              maxWidth: '500px',
              padding: '0.75rem 1.25rem',
              background: 'rgba(201, 166, 107, 0.15)',
              border: '1px solid var(--gold-bright)',
              borderRadius: '4px',
              color: 'var(--gold-bright)',
              marginBottom: '1rem',
              pointerEvents: 'auto',
            }}
          >
            {actionNotice}
          </div>
        )}

        {/* Selected Memorial Inspector Card */}
        {selectedFuneral && memorial && (
          <div
            style={{
              maxWidth: '560px',
              background: 'rgba(12, 12, 15, 0.88)',
              backdropFilter: 'blur(16px)',
              border: '1px solid var(--border-gold)',
              borderRadius: '4px',
              padding: '2rem',
              pointerEvents: 'auto',
              boxShadow: '0 20px 50px rgba(0,0,0,0.85)',
            }}
          >
            <div className="eyebrow" style={{ marginBottom: '0.5rem' }}>
              GRAVE {selectedFuneral.graveId} · {selectedFuneral.packageId.toUpperCase()} CASKET
            </div>
            <h2 style={{ fontSize: '1.75rem', color: 'var(--ivory)', margin: '0.2rem 0' }}>
              {selectedFuneral.title}
            </h2>
            <p style={{ color: 'var(--stone)', fontSize: '0.85rem' }}>
              Lived: {selectedFuneral.ageValue} {selectedFuneral.ageUnit} · Cause: {selectedFuneral.causeOfDeath} · RAM: {selectedFuneral.estimatedRamMB} MB
            </p>

            <blockquote style={{ fontFamily: 'var(--font-editorial)', fontStyle: 'italic', margin: '1rem 0', color: 'var(--gold-bright)' }}>
              "{selectedFuneral.eulogy}"
            </blockquote>

            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginTop: '1rem' }}>
              <button className="primary" onClick={() => handleAction('flowers')}>
                <Flower2 size={15} /> Flowers ({memorial.flowers})
              </button>
              <button className="secondary" onClick={() => handleAction('candles')}>
                <Flame size={15} /> Light Candle ({memorial.candles})
              </button>
              <button className="secondary" onClick={() => handleAction('respects')}>
                <Heart size={15} /> Pay Respects [F] ({memorial.respects})
              </button>
              <button
                className="secondary"
                style={{ borderColor: 'var(--burgundy-bright)', color: '#ff8899' }}
                onClick={handleResurrect}
                disabled={resurrecting}
              >
                <RotateCcw size={15} /> Resurrect
              </button>
            </div>

            {resurrecting && (
              <div
                style={{
                  marginTop: '1.25rem',
                  padding: '1rem',
                  background: 'rgba(74, 14, 25, 0.5)',
                  border: '1px solid var(--burgundy-bright)',
                  borderRadius: '4px',
                }}
              >
                <span className="biz-kicker" style={{ color: '#ff8899' }}>
                  RESURRECTION SEQUENCE (STAGE {resurrectStage}/6)
                </span>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#ffccd5', marginTop: '0.35rem' }}>
                  {resurrectMsg}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Camera Grave Switcher Toolbar */}
        <div
          style={{
            position: 'fixed',
            bottom: '2rem',
            left: '3rem',
            right: '3rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'rgba(10, 10, 12, 0.85)',
            backdropFilter: 'blur(12px)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '4px',
            padding: '0.75rem 1.5rem',
            pointerEvents: 'auto',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontSize: '0.75rem', letterSpacing: '0.1em', color: 'var(--gold-antique)', textTransform: 'uppercase' }}>
              Select Headstone ({funerals.length} Interred):
            </span>
            <div style={{ display: 'flex', gap: '0.4rem', overflowX: 'auto', maxWidth: '600px' }}>
              {funerals.map((f, idx) => (
                <button
                  key={f.id}
                  onClick={() => setSelectedIndex(idx)}
                  className={`control-btn ${idx === selectedIndex ? 'active' : ''}`}
                  style={{ whiteSpace: 'nowrap' }}
                >
                  {f.title.slice(0, 18)}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <button
              className="control-btn"
              onClick={() => setSelectedIndex((selectedIndex - 1 + funerals.length) % funerals.length)}
            >
              ← Previous Grave
            </button>
            <button
              className="control-btn"
              onClick={() => setSelectedIndex((selectedIndex + 1) % funerals.length)}
            >
              Next Grave →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
