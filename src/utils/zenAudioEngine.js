/**
 * Generative Japanese Lo-Fi Chillhop Engine (Web Audio API)
 * 72 BPM warm Rhodes electric piano chords (Dm9 -> G13 -> Cmaj9 -> A7sus4),
 * soft lo-fi boom-bap drums, and gentle pentatonic melody notes.
 */

const LOFI_CHORDS = [
  [146.83, 220.00, 261.63, 329.63], // Dm9 (D3, A3, C4, E4)
  [196.00, 246.94, 293.66, 329.63], // G6/9 (G3, B3, D4, E4)
  [130.81, 196.00, 246.94, 293.66], // Cmaj9 (C3, G3, B3, D4)
  [110.00, 196.00, 261.63, 329.63], // Am7 (A2, G3, C4, E4)
];

// Consonant Japanese pentatonic melody notes (C major / A minor pentatonic: C, D, E, G, A)
const MELODY_POOL = [
  [523.25, 440.00, 392.00, 329.63], // C5, A4, G4, E4
  [440.00, 392.00, 329.63, 293.66], // A4, G4, E4, D4
  [392.00, 440.00, 523.25, 587.33], // G4, A4, C5, D5
  [329.63, 392.00, 440.00, 523.25], // E4, G4, A4, C5
];

class ZenAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.lofiFilter = null;
    this.delayNode = null;
    this.noiseBuffer = null;
    this.isPlaying = false;
    this.volume = 0.6;
    this.stepTimer = null;
    this.step = 0;
    this.bar = 0;
  }

  initContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioCtx();

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

    // Warm vintage tape low-pass filter
    this.lofiFilter = this.ctx.createBiquadFilter();
    this.lofiFilter.type = 'lowpass';
    this.lofiFilter.frequency.setValueAtTime(1450, this.ctx.currentTime);
    this.lofiFilter.Q.setValueAtTime(0.7, this.ctx.currentTime);

    // Subtle warm tape delay
    this.delayNode = this.ctx.createDelay(1.0);
    this.delayNode.delayTime.setValueAtTime(0.31, this.ctx.currentTime);

    const feedback = this.ctx.createGain();
    feedback.gain.setValueAtTime(0.24, this.ctx.currentTime);

    const delayFilter = this.ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.setValueAtTime(1100, this.ctx.currentTime);

    this.delayNode.connect(delayFilter);
    delayFilter.connect(feedback);
    feedback.connect(this.delayNode);
    delayFilter.connect(this.lofiFilter);

    this.lofiFilter.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);

    // Pre-generate soft noise buffer for brushed snare & hi-hat
    const bufferSize = this.ctx.sampleRate * 0.5;
    this.noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = this.noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
  }

  playRhodesChord(chordIndex) {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    const chord = LOFI_CHORDS[chordIndex % LOFI_CHORDS.length];

    chord.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      // Pure sine + gentle 2nd harmonic = warm Rhodes electric piano
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((idx % 2 === 0 ? 1 : -1) * 3.5, now);

      overtone.type = 'sine';
      overtone.frequency.setValueAtTime(freq * 2, now);

      const overtoneGain = this.ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.14, now);
      overtoneGain.gain.exponentialRampToValueAtTime(0.01, now + 1.2);

      // Soft attack, long warm sustain
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.13, now + 0.045);
      gain.gain.exponentialRampToValueAtTime(0.055, now + 1.4);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

      osc.connect(gain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(gain);

      gain.connect(this.lofiFilter);
      gain.connect(this.delayNode);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + 3.3);
      overtone.stop(now + 3.3);
    });
  }

  playMelodyNote(freq) {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.085, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);

    osc.connect(gain);
    gain.connect(this.lofiFilter);
    gain.connect(this.delayNode);

    osc.start(now);
    osc.stop(now + 1.4);
  }

  playKick() {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(105, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.32, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.25);
  }

  playSnare() {
    if (!this.ctx || !this.isPlaying || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;

    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1250, now);
    filter.Q.setValueAtTime(0.8, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.lofiFilter);

    noise.start(now);
    noise.stop(now + 0.16);
  }

  playHat() {
    if (!this.ctx || !this.isPlaying || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;

    const noise = this.ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(5200, now);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.025, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.lofiFilter);

    noise.start(now);
    noise.stop(now + 0.05);
  }

  runStep() {
    if (!this.isPlaying) return;

    const stepInBar = this.step % 16;
    if (stepInBar === 0) {
      this.playRhodesChord(this.bar);
      this.bar++;
    }

    // Relaxed 16-step lo-fi drum groove
    if (stepInBar === 0 || stepInBar === 6 || stepInBar === 10) {
      this.playKick();
    }
    if (stepInBar === 4 || stepInBar === 12) {
      this.playSnare();
    }
    if (stepInBar % 2 === 0) {
      this.playHat();
    }

    // Sparse, melodic Japanese pentatonic Rhodes notes
    if (stepInBar === 2 || stepInBar === 7 || stepInBar === 14) {
      const phrase = MELODY_POOL[(this.bar - 1) % MELODY_POOL.length];
      const note = phrase[(stepInBar === 2 ? 0 : stepInBar === 7 ? 1 : 2) % phrase.length];
      this.playMelodyNote(note);
    }

    this.step++;
    // 72 BPM 16th note = ~208ms, with gentle lo-fi swing on odd steps
    const swingMs = stepInBar % 2 === 0 ? 222 : 194;
    this.stepTimer = setTimeout(() => this.runStep(), swingMs);
  }

  async start() {
    this.initContext();
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.step = 0;
    this.bar = 0;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(this.volume, now + 0.8);

    this.runStep();
  }

  stop() {
    if (!this.isPlaying || !this.ctx) return;
    this.isPlaying = false;
    clearTimeout(this.stepTimer);

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.5);
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.ctx && this.masterGain && this.isPlaying) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
  }

  /**
   * Realistic wooden Shoji sliding door sound effect (wood rail glide + soft latch)
   */
  async playShojiSlideSound() {
    try {
      this.initContext();
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      const now = this.ctx.currentTime;

      // 1. Soft wooden latch tap at start
      const tapOsc = this.ctx.createOscillator();
      const tapGain = this.ctx.createGain();
      tapOsc.type = 'triangle';
      tapOsc.frequency.setValueAtTime(160, now);
      tapOsc.frequency.exponentialRampToValueAtTime(58, now + 0.09);
      tapGain.gain.setValueAtTime(0.001, now);
      tapGain.gain.linearRampToValueAtTime(0.28 * Math.max(0.35, this.volume), now + 0.01);
      tapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
      tapOsc.connect(tapGain);
      tapGain.connect(this.ctx.destination);
      tapOsc.start(now);
      tapOsc.stop(now + 0.15);

      // 2. Smooth wooden track sliding friction (filtered noise sweep)
      const dur = 1.15;
      const bufSize = Math.floor(this.ctx.sampleRate * dur);
      const slideBuf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const data = slideBuf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.7;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = slideBuf;

      const bandpass = this.ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(420, now);
      bandpass.frequency.exponentialRampToValueAtTime(210, now + 0.55);
      bandpass.frequency.exponentialRampToValueAtTime(280, now + dur);
      bandpass.Q.setValueAtTime(1.6, now);

      const slideGain = this.ctx.createGain();
      const peak = 0.24 * Math.max(0.4, this.volume);
      slideGain.gain.setValueAtTime(0.0001, now);
      slideGain.gain.linearRampToValueAtTime(peak, now + 0.14);
      slideGain.gain.linearRampToValueAtTime(peak * 0.75, now + 0.75);
      slideGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      noise.connect(bandpass);
      bandpass.connect(slideGain);
      slideGain.connect(this.ctx.destination);
      noise.start(now);
      noise.stop(now + dur + 0.05);
    } catch {
      // Ignore if browser blocks audio before user gesture
    }
  }

  /**
   * Soft washi-shutter / window opening whoosh + pentatonic chime for each section
   */
  async playWindowOpenSound(sectionIndex = 0) {
    try {
      this.initContext();
      if (this.ctx.state !== 'running') return;
      const now = this.ctx.currentTime;

      // Gentle air/paper whoosh
      const dur = 0.48;
      const bufSize = Math.floor(this.ctx.sampleRate * dur);
      const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buf;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(520, now);
      filter.frequency.exponentialRampToValueAtTime(240, now + dur);
      filter.Q.setValueAtTime(1.2, now);

      const whooshGain = this.ctx.createGain();
      const volScale = Math.max(0.25, this.volume);
      whooshGain.gain.setValueAtTime(0.0001, now);
      whooshGain.gain.linearRampToValueAtTime(0.07 * volScale, now + 0.08);
      whooshGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      noise.connect(filter);
      filter.connect(whooshGain);
      whooshGain.connect(this.ctx.destination);
      noise.start(now);
      noise.stop(now + dur + 0.02);

      // Soft Japanese pentatonic chime unique to each window
      const chimeNotes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 587.33, 659.25];
      const freq = chimeNotes[sectionIndex % chimeNotes.length];

      const chime = this.ctx.createOscillator();
      const chimeGain = this.ctx.createGain();
      chime.type = 'sine';
      chime.frequency.setValueAtTime(freq, now);

      chimeGain.gain.setValueAtTime(0.0001, now);
      chimeGain.gain.linearRampToValueAtTime(0.06 * volScale, now + 0.015);
      chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);

      chime.connect(chimeGain);
      chimeGain.connect(this.ctx.destination);
      chime.start(now);
      chime.stop(now + 0.9);
    } catch {
      // Ignore if audio context is not yet unlocked
    }
  }
}

export const zenAudio = new ZenAudioEngine();
