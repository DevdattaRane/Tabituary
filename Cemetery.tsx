import React, { useState, useEffect } from 'react';
import { getFunerals, getMemorial, visit, Funeral } from './data';
import Scene from './Scene';
import { Flower2, Flame, Heart, RotateCcw, FileText, Search, Sparkles } from 'lucide-react';

export default function Cemetery({ subpage }: { subpage?: 'heaven' | 'hell' }) {
  const [funerals, setFunerals] = useState<Funeral[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [filterDestination, setFilterDestination] = useState<'all' | 'cemetery' | 'heaven' | 'hell'>(
    subpage || 'all'
  );
  const [resurrecting, setResurrecting] = useState(false);
  const [resurrectStage, setResurrectStage] = useState(0);
  const [resurrectMsg, setResurrectMsg] = useState('');
  const [actionNotice, setActionNotice] = useState('');

  useEffect(() => {
    setFunerals(getFunerals().filter((f) => f.status === 'completed'));
  }, []);

  const selectedFuneral = funerals.find((f) => f.id === selectedId) || funerals[0];
  const memorial = selectedFuneral ? getMemorial(selectedFuneral.id) : null;

  const filtered = funerals.filter((f) => {
    const matchesSearch = f.title.toLowerCase().includes(search.toLowerCase()) || f.graveId.toLowerCase().includes(search.toLowerCase());
    if (filterDestination === 'heaven') return matchesSearch && (f.destination === 'heaven' || f.isDemo);
    if (filterDestination === 'hell') return matchesSearch && f.destination === 'hell';
    return matchesSearch;
  });

  const handleAction = (type: 'flowers' | 'candles' | 'respects') => {
    if (!selectedFuneral) return;
    visit(selectedFuneral.id, type);
    setActionNotice(
      type === 'respects'
        ? 'Respect successfully transmitted. [F]'
        : type === 'flowers'
        ? 'Flowers placed upon the digital memorial.'
        : 'Candle illuminated for eternity.'
    );
    setFunerals([...getFunerals().filter((f) => f.status === 'completed')]);
    setTimeout(() => setActionNotice(''), 3000);
  };

  // Resurrection sequence with 7-stage satire failure
  const handleResurrect = () => {
    if (!selectedFuneral) return;
    setResurrecting(true);
    setResurrectStage(1);
    setResurrectMsg('Locating deceased browser tab in local cache…');

    const stages = [
      'Locating deceased tab in local cache…',
      'Reconstructing fragmented DOM nodes…',
      'Negotiating with the afterlife protocol (RFC-666)…',
      'Submitting corporate waiver to Executive Afterlife…',
      'Syncing RAM allocation back to system memory (99%)…',
      'CRITICAL EXCEPTION: Resurrection denied. Closure is company policy.',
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
          setResurrectMsg('');
        }, 4000);
      }
    }, 900);
  };

  return (
    <div className="cemetery-view">
      <header className="j-head">
        <small>The Necropolis · Sacred Digital Grounds</small>
        <h1>
          {subpage === 'heaven'
            ? 'The Celestial Archive (Tab Heaven)'
            : subpage === 'hell'
            ? 'The Eternal Pop-up (Tab Hell)'
            : 'The Digital Cemetery'}
        </h1>
        <p>
          {subpage === 'heaven'
            ? 'Here rest the tabs that achieved what they were opened to do.'
            : subpage === 'hell'
            ? 'Reserved for tracking scripts, infinite loops, and pop-up ads.'
            : 'Perpetual memory for tabs that served loyally before the final Cmd + W.'}
        </p>
      </header>

      {/* 3D Scene Viewport */}
      <div className="cemetery-viewport">
        <Scene
          kind={subpage === 'heaven' ? 'heaven' : subpage === 'hell' ? 'hell' : 'cemetery'}
          coffinId={selectedFuneral?.coffinId}
          title={selectedFuneral?.title}
        />
        <div style={{ position: 'absolute', bottom: '1rem', left: '1.5rem', background: 'rgba(0,0,0,0.7)', padding: '0.5rem 1rem', border: '1px solid var(--border-gold)', borderRadius: '2px' }}>
          <span style={{ fontSize: '0.75rem', letterSpacing: '0.1em', color: 'var(--gold-bright)' }}>
            CURRENT MEMORIAL: {selectedFuneral ? selectedFuneral.title : 'None selected'}
          </span>
        </div>
      </div>

      {/* Interactive Controls & Filters */}
      <div className="cemetery-tools">
        <input
          type="search"
          className="cemetery-search"
          placeholder="Search memorials by tab name or grave ID…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            className={`control-btn ${filterDestination === 'all' ? 'active' : ''}`}
            onClick={() => setFilterDestination('all')}
          >
            All Graves
          </button>
          <a
            href="#cemetery/heaven"
            className={`control-btn ${subpage === 'heaven' ? 'active' : ''}`}
          >
            Tab Heaven ✦
          </a>
          <a
            href="#cemetery/hell"
            className={`control-btn ${subpage === 'hell' ? 'active' : ''}`}
          >
            Tab Hell ☠
          </a>
        </div>
      </div>

      {actionNotice && (
        <div style={{ padding: '0.75rem 1rem', background: 'var(--gold-glow)', border: '1px solid var(--gold-antique)', color: 'var(--gold-bright)', marginBottom: '1.5rem', borderRadius: '4px', textAlign: 'center' }}>
          {actionNotice}
        </div>
      )}

      {/* Selected Memorial Detailed Actions */}
      {selectedFuneral && memorial && (
        <div style={{ background: 'var(--bg-panel)', border: '1px solid var(--border-gold)', borderRadius: '4px', padding: '2rem', marginBottom: '3rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="eyebrow" style={{ marginBottom: '0.5rem' }}>
                GRAVE {selectedFuneral.graveId} · {selectedFuneral.packageId.toUpperCase()} CLOSURE
              </span>
              <h2 style={{ fontSize: '1.75rem', color: 'var(--ivory)' }}>{selectedFuneral.title}</h2>
              <p style={{ color: 'var(--stone)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                Lived for {selectedFuneral.ageValue} {selectedFuneral.ageUnit} · Cause: {selectedFuneral.causeOfDeath} · Consumed {selectedFuneral.estimatedRamMB} MB RAM
              </p>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="primary" onClick={() => handleAction('flowers')}>
                <Flower2 size={16} /> Leave Flowers ({memorial.flowers})
              </button>
              <button className="secondary" onClick={() => handleAction('candles')}>
                <Flame size={16} /> Light Candle ({memorial.candles})
              </button>
              <button className="secondary" onClick={() => handleAction('respects')}>
                <Heart size={16} /> Pay Respects [F] ({memorial.respects})
              </button>
              <button
                className="secondary"
                style={{ borderColor: 'var(--burgundy-bright)', color: '#ff8899' }}
                onClick={handleResurrect}
                disabled={resurrecting}
              >
                <RotateCcw size={16} /> Attempt Resurrection
              </button>
            </div>
          </div>

          <blockquote style={{ fontFamily: 'var(--font-editorial)', fontSize: '1.2rem', fontStyle: 'italic', margin: '1.5rem 0', color: 'var(--gold-bright)' }}>
            "{selectedFuneral.eulogy}"
          </blockquote>

          {resurrecting && (
            <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(74, 14, 25, 0.4)', border: '1px solid var(--burgundy-bright)', borderRadius: '4px' }}>
              <span className="biz-kicker" style={{ color: '#ff8899' }}>
                RESURRECTION PROTOCOL IN PROGRESS (STAGE {resurrectStage}/6)
              </span>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: '#ffccd5', marginTop: '0.5rem' }}>
                {resurrectMsg}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Grid of Graves */}
      <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--gold-antique)' }}>
        Interred Browser Tabs ({filtered.length})
      </h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {filtered.map((f) => {
          const m = getMemorial(f.id);
          const isSelected = f.id === selectedId;
          return (
            <div
              key={f.id}
              className="grave-card"
              style={{
                borderColor: isSelected ? 'var(--gold-bright)' : undefined,
                background: isSelected ? 'var(--bg-charcoal)' : undefined,
                cursor: 'pointer',
              }}
              onClick={() => setSelectedId(f.id)}
            >
              <div className="grave-card-header">
                <span>{f.graveId}</span>
                <span>{f.coffinId}</span>
              </div>
              <h3>{f.title}</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--stone)' }}>
                {f.ageValue} {f.ageUnit} · {f.causeOfDeath}
              </p>
              <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem', color: 'var(--gold-dark)', marginTop: '0.5rem' }}>
                <span>🌸 {m.flowers}</span>
                <span>🕯️ {m.candles}</span>
                <span>🖤 {m.respects}</span>
                {m.resurrectionAttempts > 0 && <span style={{ color: '#ff8899' }}>↺ {m.resurrectionAttempts} failed</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
