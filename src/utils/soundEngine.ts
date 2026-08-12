// Web Audio API Retro Sound Generator
class RetroSoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;

  private initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
  }

  public playKeyClick() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      // Randomize pitch slightly for organic typing feel
      const freq = 1200 + Math.random() * 400;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.03);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.04);
    } catch {
      // Ignore audio context errors before user gesture
    }
  }

  public playMouseClick() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(200, now + 0.02);

      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.03);
    } catch {}
  }

  public playYahooBuzz() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      
      // Dual tone pulse (Yahoo Messenger alert sound style)
      const tones = [587.33, 880]; // D5, A5
      tones.forEach((freq) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        osc.stop(now + 0.25);
      });
    } catch {}
  }

  public playDialUpSound(onComplete?: () => void) {
    if (this.isMuted) {
      if (onComplete) setTimeout(onComplete, 3000);
      return;
    }
    try {
      this.initCtx();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const masterGain = this.ctx.createGain();
      masterGain.gain.setValueAtTime(0.1, now);
      masterGain.connect(this.ctx.destination);

      // Phase 1: Dial tone (350Hz + 440Hz)
      const dial1 = this.ctx.createOscillator();
      const dial2 = this.ctx.createOscillator();
      dial1.type = 'sine';
      dial2.type = 'sine';
      dial1.frequency.setValueAtTime(350, now);
      dial2.frequency.setValueAtTime(440, now);

      const dialGain = this.ctx.createGain();
      dialGain.gain.setValueAtTime(0.1, now);
      dialGain.gain.setValueAtTime(0, now + 0.8);

      dial1.connect(dialGain);
      dial2.connect(dialGain);
      dialGain.connect(masterGain);

      dial1.start(now);
      dial2.start(now);
      dial1.stop(now + 0.8);
      dial2.stop(now + 0.8);

      // Phase 2: DTMF Tones (Dialing numbers)
      const dtmfStart = now + 0.9;
      for (let i = 0; i < 7; i++) {
        const tStart = dtmfStart + i * 0.12;
        const dtmfOsc = this.ctx.createOscillator();
        const dtmfGain = this.ctx.createGain();

        dtmfOsc.type = 'sine';
        dtmfOsc.frequency.setValueAtTime(941 + (i % 3) * 100, tStart);
        dtmfGain.gain.setValueAtTime(0.1, tStart);
        dtmfGain.gain.setValueAtTime(0, tStart + 0.08);

        dtmfOsc.connect(dtmfGain);
        dtmfGain.connect(masterGain);

        dtmfOsc.start(tStart);
        dtmfOsc.stop(tStart + 0.08);
      }

      // Phase 3: Screech & Handshake White Noise
      const screechStart = now + 1.8;
      const bufferSize = this.ctx.sampleRate * 1.5;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(2100, screechStart);
      filter.Q.setValueAtTime(5, screechStart);

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.08, screechStart);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, screechStart + 1.4);

      whiteNoise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(masterGain);

      whiteNoise.start(screechStart);
      whiteNoise.stop(screechStart + 1.5);

      if (onComplete) {
        setTimeout(onComplete, 3500);
      }
    } catch {
      if (onComplete) onComplete();
    }
  }

  public playDegauss() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(120, now);
      osc.frequency.exponentialRampToValueAtTime(30, now + 0.6);

      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.6);
    } catch {}
  }
}

export const soundEngine = new RetroSoundEngine();
