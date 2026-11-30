// Centralized Layered Audio Manager for TABITUARY™
// Handles 3 independent channels: Background Music, Funeral Ambience (Crowd Crying), and FX (Star Wars Death)

const BG_MUSIC_SRC = encodeURI('/audio/🥀 Funeral (Free Music) - MEMORIAL DAY by Alex Productions 🇮🇹.mp3');
const CRYING_SRC = encodeURI('/audio/Crowd crying - sound effect #paracetamolsounds.mp3');
const STAR_WARS_SRC = encodeURI('/audio/star-wars-death.mp3');

class AudioManager {
  private bgAudio: HTMLAudioElement | null = null;
  private cryingAudio: HTMLAudioElement | null = null;
  private deathAudio: HTMLAudioElement | null = null;

  private isMuted: boolean = false;
  private masterVolume: number = 1.0;
  private bgBaseVolume: number = 0.3;
  private cryingBaseVolume: number = 0.45;
  private deathBaseVolume: number = 0.75;

  private isStarted: boolean = false;
  private isCeremonyActive: boolean = false;
  private isDucked: boolean = false;
  private starWarsTimer: number | null = null;

  constructor() {
    if (typeof window === 'undefined') return;

    // Load initial mute state from local preferences
    try {
      const prefs = JSON.parse(localStorage.getItem('tabituary:v1:preferences') || '{}');
      // Default to muted: false once user interacts, but if user explicitly saved muted state respect it
      this.isMuted = prefs.soundEnabled === false;
    } catch {
      this.isMuted = false;
    }

    this.initAudioElements();
  }

  private initAudioElements() {
    if (typeof window === 'undefined') return;

    // 1. Background Music Channel (Memorial Day)
    this.bgAudio = new Audio(BG_MUSIC_SRC);
    this.bgAudio.loop = true;
    this.bgAudio.volume = 0; // starts at 0 for fade in
    this.bgAudio.preload = 'auto';

    // 2. Funeral Ambience Channel (Crowd Crying)
    this.cryingAudio = new Audio(CRYING_SRC);
    this.cryingAudio.loop = true;
    this.cryingAudio.volume = 0;
    this.cryingAudio.preload = 'auto';

    // 3. Sound Effects Channel (Star Wars Death)
    this.deathAudio = new Audio(STAR_WARS_SRC);
    this.deathAudio.loop = false;
    this.deathAudio.volume = this.deathBaseVolume * this.masterVolume;
    this.deathAudio.preload = 'auto';
  }

  // Permitted First-Interaction Trigger
  public startOnUserGesture() {
    if (this.isStarted || !this.bgAudio) return;
    this.isStarted = true;

    if (!this.isMuted) {
      this.playBackgroundMusic();
    }
  }

  // Play and smooth fade-in for Background Music (2.0s)
  public playBackgroundMusic() {
    if (!this.bgAudio || this.isMuted) return;

    this.bgAudio.play().then(() => {
      this.fadeVolume(
        this.bgAudio!,
        this.isDucked ? 0.15 : this.bgBaseVolume * this.masterVolume,
        2000
      );
    }).catch(() => {
      // Autoplay blocked until interaction
    });
  }

  // Smooth Volume Fader Utility
  private fadeVolume(element: HTMLAudioElement, targetVol: number, durationMs: number, onEnd?: () => void) {
    const startVol = element.volume;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1.0, elapsed / durationMs);
      element.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * progress));

      if (progress < 1.0) {
        requestAnimationFrame(step);
      } else {
        if (onEnd) onEnd();
      }
    };

    requestAnimationFrame(step);
  }

  // ==========================================
  // Funeral Ceremony Lifecycle
  // ==========================================
  public startCeremony() {
    this.isCeremonyActive = true;
    this.clearScheduledStarWars();

    // 1. Fade in Crowd Crying (1.5s)
    if (this.cryingAudio && !this.isMuted) {
      this.cryingAudio.currentTime = 0;
      this.cryingAudio.volume = 0;
      this.cryingAudio.play().then(() => {
        this.fadeVolume(
          this.cryingAudio!,
          this.isDucked ? 0.2 : this.cryingBaseVolume * this.masterVolume,
          1500
        );
      }).catch(() => {});
    }

    // 2. Schedule Unexpected Star Wars Death Sound (Random delay 3 to 14 seconds)
    const randomDelay = (Math.floor(Math.random() * 11) + 3) * 1000;
    this.starWarsTimer = window.setTimeout(() => {
      if (this.isCeremonyActive && !this.isMuted) {
        this.playStarWarsDeath();
      }
    }, randomDelay);
  }

  // Adjust crying intensity based on ceremony stage
  public updateCeremonyStage(stage: number) {
    if (!this.cryingAudio || !this.isCeremonyActive || this.isMuted) return;

    if (stage === 4) {
      // Disintegration peak: slightly more intense
      this.fadeVolume(this.cryingAudio, 0.65 * this.masterVolume, 800);
    } else if (stage >= 5) {
      // Final repose: fade out
      this.fadeVolume(this.cryingAudio, 0, 1500, () => {
        this.cryingAudio?.pause();
      });
    }
  }

  public endCeremony() {
    this.isCeremonyActive = false;
    this.clearScheduledStarWars();

    if (this.cryingAudio) {
      this.fadeVolume(this.cryingAudio, 0, 1200, () => {
        this.cryingAudio?.pause();
        if (this.cryingAudio) this.cryingAudio.currentTime = 0;
      });
    }
  }

  private playStarWarsDeath() {
    if (!this.deathAudio || this.isMuted) return;
    this.deathAudio.currentTime = 0;
    this.deathAudio.volume = Math.min(1.0, this.deathBaseVolume * this.masterVolume);
    this.deathAudio.play().catch(() => {});
  }

  private clearScheduledStarWars() {
    if (this.starWarsTimer !== null) {
      clearTimeout(this.starWarsTimer);
      this.starWarsTimer = null;
    }
  }

  // ==========================================
  // Audio Ducking for Eulogy Speech Synthesis
  // ==========================================
  public duckAudio(active: boolean) {
    this.isDucked = active;
    if (this.isMuted) return;

    if (this.bgAudio) {
      const targetBg = active ? 0.15 : this.bgBaseVolume * this.masterVolume;
      this.fadeVolume(this.bgAudio, targetBg, 600);
    }

    if (this.cryingAudio && this.isCeremonyActive) {
      const targetCrying = active ? 0.2 : this.cryingBaseVolume * this.masterVolume;
      this.fadeVolume(this.cryingAudio, targetCrying, 600);
    }
  }

  // ==========================================
  // Global Controls & Mute Policy
  // ==========================================
  public toggleMute(): boolean {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;

    if (this.isMuted) {
      if (this.bgAudio) this.bgAudio.pause();
      if (this.cryingAudio) this.cryingAudio.pause();
      if (this.deathAudio) this.deathAudio.pause();
    } else {
      if (this.bgAudio) {
        this.playBackgroundMusic();
      }
      if (this.isCeremonyActive && this.cryingAudio) {
        this.cryingAudio.play().catch(() => {});
        this.fadeVolume(this.cryingAudio, this.cryingBaseVolume * this.masterVolume, 1000);
      }
    }
  }

  public setMasterVolume(vol: number) {
    this.masterVolume = Math.max(0, Math.min(1, vol));

    if (this.bgAudio) {
      this.bgAudio.volume = (this.isDucked ? 0.15 : this.bgBaseVolume) * this.masterVolume;
    }
    if (this.cryingAudio) {
      this.cryingAudio.volume = (this.isDucked ? 0.2 : this.cryingBaseVolume) * this.masterVolume;
    }
    if (this.deathAudio) {
      this.deathAudio.volume = this.deathBaseVolume * this.masterVolume;
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public getMasterVolume(): number {
    return this.masterVolume;
  }
}

export const audioManager = new AudioManager();
