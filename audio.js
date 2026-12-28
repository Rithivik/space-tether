/**
 * Lightweight Web Audio synthesizer for Space Tether.
 * Zero external assets required; gracefully handles autoplay limits.
 */
(function (global) {
  const STORAGE_KEY = "space-tether-sound-enabled";

  class SoundManager {
    constructor() {
      const saved = this._readStorage();
      this.enabled = saved === null ? true : saved === "true";
      this.ctx = null;
      this.masterGain = null;
      this.ambientGain = null;
      this.ambientStarted = false;
    }

    _readStorage() {
      try {
        return localStorage.getItem(STORAGE_KEY);
      } catch {
        return null;
      }
    }

    _writeStorage(val) {
      try {
        localStorage.setItem(STORAGE_KEY, String(val));
      } catch {
        // Ignore storage errors (private mode, restricted context)
      }
    }

    _ensureContext() {
      if (!this.ctx) {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.enabled ? 0.55 : 0;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    _startAmbient() {
      if (this.ambientStarted || !this.ctx || !this.masterGain) return;
      this.ambientStarted = true;

      const ambientGain = this.ctx.createGain();
      ambientGain.gain.value = 0.0;
      this.ambientGain = ambientGain;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 260;
      filter.Q.value = 1.4;

      const osc1 = this.ctx.createOscillator();
      osc1.type = "sine";
      osc1.frequency.value = 55; // Deep A1 orbital drone

      const osc2 = this.ctx.createOscillator();
      osc2.type = "triangle";
      osc2.frequency.value = 82.41; // E2 fifth harmony

      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.type = "sine";
      lfo.frequency.value = 0.14;
      lfoGain.gain.value = 55;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(ambientGain);
      ambientGain.connect(this.masterGain);

      const now = this.ctx.currentTime;
      osc1.start(now);
      osc2.start(now);
      lfo.start(now);

      ambientGain.gain.setTargetAtTime(this.enabled ? 0.16 : 0, now, 0.8);
    }

    unlock() {
      const ctx = this._ensureContext();
      if (!ctx) return;
      this._startAmbient();
    }

    isEnabled() {
      return this.enabled;
    }

    setEnabled(enabled) {
      this.enabled = Boolean(enabled);
      this._writeStorage(this.enabled);

      const ctx = this._ensureContext();
      if (ctx) {
        this._startAmbient();
        const now = ctx.currentTime;
        this.masterGain.gain.setTargetAtTime(this.enabled ? 0.55 : 0, now, 0.04);
        if (this.ambientGain) {
          this.ambientGain.gain.setTargetAtTime(this.enabled ? 0.16 : 0, now, 0.12);
        }
      }

      if (this.enabled) {
        this.playToggleOn();
      }
      return this.enabled;
    }

    toggle() {
      return this.setEnabled(!this.enabled);
    }

    _playTone({ freqStart, freqEnd = freqStart, duration = 0.1, type = "sine", volume = 0.18, delay = 0 }) {
      if (!this.enabled) return;
      const ctx = this._ensureContext();
      if (!ctx || !this.masterGain) return;
      this._startAmbient();

      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, now);
      if (freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
      }

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.015, duration * 0.25));
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    playHover() {
      this._playTone({ freqStart: 540, freqEnd: 620, duration: 0.045, type: "sine", volume: 0.045 });
    }

    playClick() {
      this._playTone({ freqStart: 420, freqEnd: 680, duration: 0.085, type: "triangle", volume: 0.12 });
    }

    playToggleOn() {
      this._playTone({ freqStart: 440, freqEnd: 587.33, duration: 0.09, type: "sine", volume: 0.13, delay: 0 });
      this._playTone({ freqStart: 659.25, freqEnd: 880, duration: 0.14, type: "sine", volume: 0.11, delay: 0.055 });
    }

    playLaunch() {
      this._playTone({ freqStart: 196, freqEnd: 587.33, duration: 0.34, type: "triangle", volume: 0.18, delay: 0 });
      this._playTone({ freqStart: 392, freqEnd: 783.99, duration: 0.28, type: "sine", volume: 0.12, delay: 0.06 });
    }

    playTether(attached) {
      if (attached) {
        // Tactile magnetic latch clack + bright lock confirmation ping
        this._playTone({ freqStart: 190, freqEnd: 110, duration: 0.055, type: "square", volume: 0.07, delay: 0 });
        this._playTone({ freqStart: 360, freqEnd: 780, duration: 0.11, type: "triangle", volume: 0.14, delay: 0.015 });
        this._playTone({ freqStart: 880, freqEnd: 1120, duration: 0.09, type: "sine", volume: 0.08, delay: 0.065 });
      } else {
        // Clean unlatch pop + gentle downward release chirp
        this._playTone({ freqStart: 560, freqEnd: 240, duration: 0.11, type: "triangle", volume: 0.12, delay: 0 });
        this._playTone({ freqStart: 320, freqEnd: 165, duration: 0.085, type: "sine", volume: 0.08, delay: 0.03 });
      }
    }

    playJump() {
      this._playTone({ freqStart: 220, freqEnd: 460, duration: 0.12, type: "sine", volume: 0.11 });
    }

    playLaunchBurst() {
      this._playTone({ freqStart: 160, freqEnd: 520, duration: 0.2, type: "sawtooth", volume: 0.08 });
      this._playTone({ freqStart: 340, freqEnd: 760, duration: 0.16, type: "triangle", volume: 0.09, delay: 0.02 });
    }

    playLand() {
      this._playTone({ freqStart: 170, freqEnd: 88, duration: 0.08, type: "triangle", volume: 0.09 });
    }

    playRespawn() {
      this._playTone({ freqStart: 280, freqEnd: 560, duration: 0.14, type: "sine", volume: 0.1 });
      this._playTone({ freqStart: 420, freqEnd: 680, duration: 0.16, type: "sine", volume: 0.08, delay: 0.06 });
    }

    playAnchorLock() {
      this._playTone({ freqStart: 620, freqEnd: 880, duration: 0.075, type: "sine", volume: 0.055 });
    }

    playReelTick(reelingIn) {
      this._playTone({
        freqStart: reelingIn ? 360 : 280,
        freqEnd: reelingIn ? 430 : 220,
        duration: 0.045,
        type: "triangle",
        volume: 0.032,
      });
    }

    playSwingRelease(strong) {
      if (strong) {
        this._playTone({ freqStart: 300, freqEnd: 620, duration: 0.14, type: "triangle", volume: 0.12 });
        this._playTone({ freqStart: 540, freqEnd: 880, duration: 0.16, type: "sine", volume: 0.08, delay: 0.04 });
      } else {
        this.playTether(false);
      }
    }

    playSwingWhoosh() {
      this._playTone({ freqStart: 180, freqEnd: 290, duration: 0.13, type: "sine", volume: 0.04 });
    }

    playPickup() {
      // Sparkling two-step collectible chime
      this._playTone({ freqStart: 523.25, freqEnd: 659.25, duration: 0.085, type: "triangle", volume: 0.13, delay: 0 });
      this._playTone({ freqStart: 783.99, freqEnd: 1046.5, duration: 0.16, type: "sine", volume: 0.13, delay: 0.06 });
      this._playTone({ freqStart: 1318.5, freqEnd: 1568, duration: 0.14, type: "sine", volume: 0.07, delay: 0.11 });
    }

    playLevelClear() {
      // Warm ascending mission-complete fanfare with soft harmonic shimmer
      this._playTone({ freqStart: 523.25, freqEnd: 523.25, duration: 0.13, type: "triangle", volume: 0.14, delay: 0 });
      this._playTone({ freqStart: 659.25, freqEnd: 659.25, duration: 0.13, type: "triangle", volume: 0.14, delay: 0.11 });
      this._playTone({ freqStart: 783.99, freqEnd: 783.99, duration: 0.14, type: "triangle", volume: 0.14, delay: 0.22 });
      this._playTone({ freqStart: 1046.5, freqEnd: 1046.5, duration: 0.36, type: "sine", volume: 0.16, delay: 0.33 });
      this._playTone({ freqStart: 523.25, freqEnd: 523.25, duration: 0.38, type: "sine", volume: 0.08, delay: 0.33 });
    }

    playCheckpoint() {
      this._playTone({ freqStart: 440, freqEnd: 554.37, duration: 0.085, type: "sine", volume: 0.1, delay: 0 });
      this._playTone({ freqStart: 659.25, freqEnd: 880, duration: 0.14, type: "triangle", volume: 0.1, delay: 0.07 });
    }

    playHit() {
      // Distinct shield-impact thud + electric buzz crackle
      this._playTone({ freqStart: 170, freqEnd: 52, duration: 0.22, type: "sawtooth", volume: 0.14, delay: 0 });
      this._playTone({ freqStart: 110, freqEnd: 40, duration: 0.2, type: "triangle", volume: 0.16, delay: 0.025 });
      this._playTone({ freqStart: 460, freqEnd: 190, duration: 0.09, type: "square", volume: 0.06, delay: 0 });
    }

    playRepair() {
      this._playTone({ freqStart: 392, freqEnd: 523.25, duration: 0.11, type: "triangle", volume: 0.12, delay: 0 });
      this._playTone({ freqStart: 523.25, freqEnd: 783.99, duration: 0.14, type: "sine", volume: 0.12, delay: 0.08 });
    }
  }

  global.SoundManager = SoundManager;
})(window);
