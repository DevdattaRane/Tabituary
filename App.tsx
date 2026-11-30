import React, { useState, useEffect } from 'react';
import Home from './Home';
import Journey from './Journey';
import Business from './Business';
import Cemetery from './Cemetery';
import Ceremony from './Ceremony';
import { preferences, savePreferences, Preferences } from './prefs';
import { audioManager } from './audio';
import { Volume2, VolumeX, Eye } from 'lucide-react';
import './global.css';

export default function App() {
  const [route, setRoute] = useState<string>(() => window.location.hash.slice(1) || 'home');
  const [prefs, setPrefs] = useState<Preferences>(preferences());
  const [volume, setVolume] = useState<number>(() => audioManager.getMasterVolume());
  const [isMuted, setIsMuted] = useState<boolean>(() => audioManager.getMuted());

  useEffect(() => {
    const handleHash = () => {
      const raw = window.location.hash.slice(1) || 'home';
      setRoute(raw);
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Listen to first user gesture anywhere on page to begin continuous Memorial Day playback
  useEffect(() => {
    const onFirstGesture = () => {
      audioManager.startOnUserGesture();
      window.removeEventListener('click', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
      window.removeEventListener('pointerdown', onFirstGesture);
    };

    window.addEventListener('click', onFirstGesture, { once: true });
    window.addEventListener('keydown', onFirstGesture, { once: true });
    window.addEventListener('pointerdown', onFirstGesture, { once: true });

    return () => {
      window.removeEventListener('click', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
      window.removeEventListener('pointerdown', onFirstGesture);
    };
  }, []);

  const toggleSound = () => {
    const nextMuted = audioManager.toggleMute();
    setIsMuted(nextMuted);
    const next = { ...prefs, soundEnabled: !nextMuted };
    setPrefs(next);
    savePreferences(next);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    audioManager.setMasterVolume(val);
    if (val > 0 && isMuted) {
      audioManager.setMuted(false);
      setIsMuted(false);
      const next = { ...prefs, soundEnabled: true };
      setPrefs(next);
      savePreferences(next);
    }
  };

  const toggleMotion = () => {
    const next = { ...prefs, reducedMotion: !prefs.reducedMotion };
    setPrefs(next);
    savePreferences(next);
  };

  // Route Parser
  const [baseRoute, param] = route.split('/');
  const cleanBase = baseRoute.split('?')[0];

  return (
    <div className={`tabituary-app ${prefs.reducedMotion ? 'reduced-motion' : ''}`}>
      {/* Header & Persistent Institutional Navigation */}
      <header className="tabituary-header">
        <a href="#home" className="tabituary-brand">
          <svg viewBox="0 0 100 100" fill="currentColor">
            <circle cx="50" cy="50" r="45" stroke="#D6B47C" strokeWidth="4" fill="none" />
            <path d="M30 35 H70 M50 35 V75" stroke="#D6B47C" strokeWidth="6" strokeLinecap="round" />
          </svg>
          TABITUARY™
        </a>

        <nav className="tabituary-nav" aria-label="Main directory">
          <a href="#home" className={cleanBase === 'home' ? 'active' : ''}>
            The Mausoleum
          </a>
          <a href="#arrange" className={cleanBase === 'arrange' ? 'active' : ''}>
            Arrange Funeral
          </a>
          <a href="#cemetery" className={cleanBase === 'cemetery' ? 'active' : ''}>
            Digital Cemetery
          </a>
          <a href="#analytics" className={cleanBase === 'analytics' ? 'active' : ''}>
            Grief Analytics
          </a>
          <a href="#pricing" className={cleanBase === 'pricing' ? 'active' : ''}>
            Coffin Atelier
          </a>
          <a href="#investors" className={cleanBase === 'investors' ? 'active' : ''}>
            Investor Relations
          </a>
        </nav>

        <div className="tabituary-controls">
          {/* Master Volume Slider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <button
              className={`control-btn ${!isMuted ? 'active' : ''}`}
              onClick={toggleSound}
              aria-label={isMuted ? 'Restore the atmosphere' : 'Silence the departed'}
              title={isMuted ? 'Restore the atmosphere (Unmute)' : 'Silence the departed (Mute)'}
            >
              {!isMuted ? <Volume2 size={14} /> : <VolumeX size={14} />}
              <span>{!isMuted ? 'Audio On' : 'Muted'}</span>
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              style={{
                width: '60px',
                height: '4px',
                accentColor: 'var(--aged-champagne)',
                cursor: 'pointer',
              }}
              title={`Master Volume: ${Math.round(volume * 100)}%`}
            />
          </div>

          <button
            className={`control-btn ${prefs.reducedMotion ? 'active' : ''}`}
            onClick={toggleMotion}
            aria-label="Toggle reduced motion"
            title="Reduced motion mode"
          >
            <Eye size={14} />
            <span>{prefs.reducedMotion ? 'Reduced' : 'Motion'}</span>
          </button>
        </div>
      </header>

      {/* Main Content Pages */}
      <main>
        {cleanBase === 'home' && <Home prefs={prefs} />}
        {cleanBase === 'arrange' && <Journey />}
        {cleanBase === 'ceremony' && <Ceremony funeralId={param || ''} />}
        {cleanBase === 'cemetery' && (
          <Cemetery subpage={param === 'heaven' ? 'heaven' : param === 'hell' ? 'hell' : undefined} />
        )}
        {cleanBase === 'analytics' && <Business page="analytics" />}
        {cleanBase === 'pricing' && <Business page="pricing" />}
        {cleanBase === 'investors' && <Business page="investors" />}
      </main>

      {/* Satirical Corporate Footer */}
      <footer className="tabituary-footer">
        <div className="footer-inner">
          <p className="footer-quote">
            “No browser tab should leave this world without a proper goodbye.”
          </p>
          <div className="footer-notes">
            <span>TABITUARY™ — Serving the digitally departed since 2026.</span>
            <span>All tab deaths are final.</span>
            <span>No refunds after burial.</span>
            <span>Your browser history will remember us.</span>
          </div>
          <div>
            <span className="footer-satire-badge">
              FICTIONAL DEATHTECH INSTITUTION · CREATED FOR USELESSATHON
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
