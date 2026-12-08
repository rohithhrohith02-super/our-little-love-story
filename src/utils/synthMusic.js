/**
 * Gentle Web Audio API romantic music-box / soft-piano synthesizer.
 * Plays original melodies with zero external assets or copyright issues,
 * and unlocks cleanly on mobile browsers when invoked from a user tap/click.
 */

const NOTE_FREQ = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, B5: 987.77,
  C6: 1046.5,
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
};

const MELODIES = {
  "tulip-waltz": {
    stepSeconds: 0.42,
    steps: [
      { melody: "E5", bass: "C3" }, { melody: "G5" }, { melody: "C6" },
      { melody: "B5", bass: "G3" }, { melody: "A5" }, { melody: "G5" },
      { melody: "F5", bass: "F3" }, { melody: "E5" }, { melody: "D5" },
      { melody: "E5", bass: "C3" }, { melody: "G5" }, { melody: null },
      { melody: "A5", bass: "A3" }, { melody: "G5" }, { melody: "F5" },
      { melody: "E5", bass: "E3" }, { melody: "D5" }, { melody: "C5" },
      { melody: "D5", bass: "G3" }, { melody: "E5" }, { melody: "D5" },
      { melody: "C5", bass: "C3" }, { melody: "E5" }, { melody: "G5" },
    ],
  },
  "starlight-promise": {
    stepSeconds: 0.48,
    steps: [
      { melody: "G4", bass: "C3" }, { melody: "C5" }, { melody: "E5" }, { melody: "G5" },
      { melody: "F5", bass: "F3" }, { melody: "E5" }, { melody: "D5" }, { melody: "C5" },
      { melody: "A4", bass: "A3" }, { melody: "C5" }, { melody: "E5" }, { melody: "A5" },
      { melody: "G5", bass: "G3" }, { melody: "F5" }, { melody: "E5" }, { melody: "D5" },
      { melody: "E5", bass: "C3" }, { melody: "G5" }, { melody: "C6" }, { melody: "B5" },
      { melody: "A5", bass: "F3" }, { melody: "G5" }, { melody: "F5" }, { melody: "E5" },
      { melody: "D5", bass: "G3" }, { melody: "E5" }, { melody: "D5" }, { melody: "C5" },
    ],
  },
  "forever-always": {
    stepSeconds: 0.45,
    steps: [
      { melody: "C5", bass: "C3" }, { melody: "E5" }, { melody: "G5" },
      { melody: "A5", bass: "F3" }, { melody: "G5" }, { melody: "E5" },
      { melody: "F5", bass: "D3" }, { melody: "D5" }, { melody: "B4" },
      { melody: "C5", bass: "C3" }, { melody: "G4" }, { melody: "C5" },
      { melody: "E5", bass: "A3" }, { melody: "A5" }, { melody: "G5" },
      { melody: "F5", bass: "F3" }, { melody: "E5" }, { melody: "D5" },
      { melody: "E5", bass: "G3" }, { melody: "D5" }, { melody: "B4" },
      { melody: "C5", bass: "C3" }, { melody: null }, { melody: null },
    ],
  },
};

export class RomanticSynthPlayer {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.timerId = null;
    this.isPlaying = false;
    this.melodyId = "tulip-waltz";
    this.currentTime = 0;
    this.duration = 48;
    this.stepIndex = 0;
    this.lastTick = 0;
    this.onTimeUpdate = null;
    this.onEnded = null;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.28;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setTrack(melodyId = "tulip-waltz", targetDuration = 48) {
    this.stopTimer();
    this.melodyId = MELODIES[melodyId] ? melodyId : "tulip-waltz";
    const def = MELODIES[this.melodyId];
    // Play full cycles to approximate targetDuration
    const cycleLen = def.steps.length * def.stepSeconds;
    const cycles = Math.max(2, Math.round(targetDuration / cycleLen));
    this.duration = Math.round(cycles * cycleLen);
    this.currentTime = 0;
    this.stepIndex = 0;
    if (this.isPlaying) {
      this.startLoop();
    }
  }

  playNote(freq, duration = 0.9, gainPeak = 0.22, type = "sine") {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain || !freq) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const oscHarmonic = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    // Subtle music-box shimmer octave harmonic
    oscHarmonic.type = "triangle";
    oscHarmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.18, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(noteGain);
    oscHarmonic.connect(harmonicGain);
    harmonicGain.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    oscHarmonic.start(now);
    osc.stop(now + duration + 0.05);
    oscHarmonic.stop(now + duration + 0.05);
  }

  play() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.currentTime >= this.duration) {
      this.currentTime = 0;
      this.stepIndex = 0;
    }
    this.isPlaying = true;
    this.startLoop();
  }

  pause() {
    this.isPlaying = false;
    this.stopTimer();
  }

  seek(seconds) {
    const clamped = Math.max(0, Math.min(this.duration, seconds));
    this.currentTime = clamped;
    const def = MELODIES[this.melodyId];
    this.stepIndex = Math.floor(clamped / def.stepSeconds) % def.steps.length;
    this.onTimeUpdate?.(this.currentTime, this.duration);
  }

  startLoop() {
    this.stopTimer();
    const def = MELODIES[this.melodyId];
    this.lastTick = performance.now();

    const triggerStep = () => {
      if (!this.isPlaying) return;
      const step = def.steps[this.stepIndex % def.steps.length];
      if (step.melody && NOTE_FREQ[step.melody]) {
        this.playNote(NOTE_FREQ[step.melody], def.stepSeconds * 2.1, 0.24, "sine");
      }
      if (step.bass && NOTE_FREQ[step.bass]) {
        this.playNote(NOTE_FREQ[step.bass], def.stepSeconds * 3.0, 0.12, "triangle");
      }
      this.stepIndex += 1;
    };

    triggerStep();

    let accumulated = 0;
    this.timerId = window.setInterval(() => {
      if (!this.isPlaying) return;
      const now = performance.now();
      const dt = (now - this.lastTick) / 1000;
      this.lastTick = now;

      this.currentTime = Math.min(this.duration, this.currentTime + dt);
      accumulated += dt;

      if (accumulated >= def.stepSeconds) {
        accumulated -= def.stepSeconds;
        triggerStep();
      }

      this.onTimeUpdate?.(this.currentTime, this.duration);

      if (this.currentTime >= this.duration) {
        this.pause();
        this.onEnded?.();
      }
    }, 100);
  }

  stopTimer() {
    if (this.timerId) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  destroy() {
    this.pause();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

/**
 * Play a tiny celebratory chime on password unlock or gift open.
 */
export function playSparkleChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = ctx.currentTime + idx * 0.08;
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.exponentialRampToValueAtTime(0.12, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.5);
    });
    window.setTimeout(() => ctx.close().catch(() => {}), 1000);
  } catch {
    // Ignore if audio context is blocked
  }
}
