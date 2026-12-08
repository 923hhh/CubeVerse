/**
 * Scene-Synced Procedural Japanese Ambience Soundscape (Web Audio API, zero external assets).
 * Supports:
 *  - Soft rainfall & awning raindrop plinks
 *  - Countryside Enoden train proximity rumble & distant Fumikiri crossing bell ("kan-kan")
 *  - Delayed distant rolling thunder synced to lightning flashes
 *  - Summer glass Furin wind chime & gentle clear-night crickets (ultra restrained & cozy)
 */
export class RainSoundscape {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.rainGain = null;
    this.subwayGain = null;
    this.noiseBuffer = null;
    this.enabled = false;
    this.rainFactor = 0.0;
    this.dropTimer = 0;
    this.bellTimer = 0;
    this.chimeTimer = 6.0;
    this.cricketTimer = 4.5;
    this.thunderDelay = -1;
  }

  _init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0001;
    this.masterGain.connect(this.ctx.destination);

    // 1. Pink-ish noise buffer (3 seconds looping) for steady soft rainfall & thunder
    const sampleRate = this.ctx.sampleRate;
    const len = sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, len, sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.035;
      b6 = white * 0.115926;
    }
    this.noiseBuffer = buffer;

    const rainSrc = this.ctx.createBufferSource();
    rainSrc.buffer = buffer;
    rainSrc.loop = true;

    const rainBand = this.ctx.createBiquadFilter();
    rainBand.type = 'bandpass';
    rainBand.frequency.value = 1250;
    rainBand.Q.value = 0.45;

    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0.04;

    rainSrc.connect(rainBand);
    rainBand.connect(this.rainGain);
    this.rainGain.connect(this.masterGain);
    rainSrc.start();

    // 2. Low-pass muffled rumble for passing Enoden local train
    const subSrc = this.ctx.createBufferSource();
    subSrc.buffer = buffer;
    subSrc.loop = true;

    const subLP = this.ctx.createBiquadFilter();
    subLP.type = 'lowpass';
    subLP.frequency.value = 130;

    this.subwayGain = this.ctx.createGain();
    this.subwayGain.gain.value = 0.0;

    subSrc.connect(subLP);
    subLP.connect(this.subwayGain);
    this.subwayGain.connect(this.masterGain);
    subSrc.start();
  }

  toggle() {
    this._init();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.enabled = !this.enabled;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(this.enabled ? 0.82 : 0.0001, now, 0.25);
    return this.enabled;
  }

  setRainFactor(factor) {
    this.rainFactor = factor;
    if (!this.ctx || !this.rainGain) return;
    const target = factor > 0.05 ? Math.max(0.08, factor * 0.42) : 0.025;
    this.rainGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.35);
  }

  triggerLightningThunder() {
    if (!this.enabled) return;
    this.thunderDelay = 0.55 + Math.random() * 0.5;
  }

  update(dt, { worldId = 'shrine', season = 'autumn', nightFactor = 0, trainPresence = 0, crossingActive = false } = {}) {
    if (!this.enabled || !this.ctx || !this.subwayGain) return;
    const now = this.ctx.currentTime;

    // 1. Passing Enoden train rumble (only audible when train glides nearby!)
    const subTarget = trainPresence * 0.55;
    this.subwayGain.gain.setTargetAtTime(subTarget, now, 0.16);

    // 2. Soft nostalgic Japanese Fumikiri crossing bell ("kan-kan") when crossing gates drop
    if (worldId === 'countryside' && crossingActive) {
      this.bellTimer -= dt;
      if (this.bellTimer <= 0) {
        this.bellTimer = 0.62;
        this._playCrossingBell();
      }
    } else {
      this.bellTimer = 0.15;
    }

    // 3. Delayed rolling thunder after storm lightning flash
    if (this.thunderDelay >= 0) {
      this.thunderDelay -= dt;
      if (this.thunderDelay < 0) {
        this._playThunder();
      }
    }

    // 4. Subtle awning raindrop plinks during rain
    if (this.rainFactor > 0.15) {
      this.dropTimer -= dt;
      if (this.dropTimer <= 0) {
        this.dropTimer = (0.35 + Math.random() * 0.9) / Math.max(0.3, this.rainFactor);
        this._playDroplet();
      }
    }

    // 5. Summer glass Furin wind chime (delicate & occasional in Shrine & Countryside)
    if (season === 'summer' && (worldId === 'shrine' || worldId === 'countryside')) {
      this.chimeTimer -= dt;
      if (this.chimeTimer <= 0) {
        this.chimeTimer = 8.5 + Math.random() * 8.0;
        this._playFurinChime();
      }
    }

    // 6. Gentle distant clear-night bell-crickets (Spring/Summer/Autumn nights, no heavy rain)
    if (nightFactor > 0.65 && season !== 'winter' && this.rainFactor < 0.2) {
      this.cricketTimer -= dt;
      if (this.cricketTimer <= 0) {
        this.cricketTimer = 4.2 + Math.random() * 5.0;
        this._playCricket();
      }
    }
  }

  _playDroplet() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const baseFreq = 900 + Math.random() * 1400;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.42, now + 0.055);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.014 * this.rainFactor, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  _playCrossingBell() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    for (const freq of [712, 748]) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.012, now + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.44);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.46);
    }
  }

  _playThunder() {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(95, now);
    lp.frequency.exponentialRampToValueAtTime(42, now + 2.4);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.52, now + 0.22);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

    src.connect(lp);
    lp.connect(g);
    g.connect(this.masterGain);
    src.start(now);
    src.stop(now + 2.7);
  }

  _playFurinChime() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const base = 2280 + Math.random() * 180;
    for (const [mul, amp, dur] of [[1.0, 0.009, 1.3], [2.02, 0.004, 0.8]]) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base * mul, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(amp, now + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + dur + 0.05);
    }
  }

  _playCricket() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const freq = 3850 + Math.random() * 240;
    for (let k = 0; k < 3; k++) {
      const t0 = now + k * 0.095;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(0.0045, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.07);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t0);
      osc.stop(t0 + 0.075);
    }
  }
}
