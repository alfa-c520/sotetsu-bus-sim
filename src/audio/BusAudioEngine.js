export class BusAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.engineGroup = null;
    this.isMuted = false;
    this.initialized = false;
    this.specId = 'erga';

    // ウィンカーリレー管理
    this._winkerTimer = 0;
    this._winkerTickHigh = true;
    this._wasWinkerOn = false;
  }

  init(spec) {
    if (spec?.id) this.specId = spec.id;
    if (this.initialized) {
      this._reconfigureEngineNodes(spec);
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.isMuted ? 0 : 0.42;
    this.masterGain.connect(this.ctx.destination);

    this._buildEngineNodes(spec);
    this.initialized = true;
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.42, this.ctx.currentTime, 0.04);
    }
  }

  toggleMute() {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  _buildEngineNodes(spec) {
    const ctx = this.ctx;
    const engineBus = ctx.createGain();
    engineBus.gain.value = 0.34;
    engineBus.connect(this.masterGain);

    // 主機音（エルガ=歯切れよい直4ノコギリ、エアロスター=重厚直6三角+ノコギリ）
    const osc1 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc1.frequency.value = 28;

    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.value = 56;

    const subOsc = ctx.createOscillator();
    subOsc.type = 'sine';
    subOsc.frequency.value = 14;

    // ディーゼル燃焼ノック/振動フィルタ
    const engineFilter = ctx.createBiquadFilter();
    engineFilter.type = 'lowpass';
    engineFilter.frequency.value = 190;
    engineFilter.Q.value = 2.6;

    const g1 = ctx.createGain();
    g1.gain.value = 0.45;
    const g2 = ctx.createGain();
    g2.gain.value = 0.35;
    const gSub = ctx.createGain();
    gSub.gain.value = 0.55;

    // ターボ過給ホイッスル
    const turboOsc = ctx.createOscillator();
    turboOsc.type = 'sine';
    turboOsc.frequency.value = 1650;
    const turboGain = ctx.createGain();
    turboGain.gain.value = 0;

    // ロードノイズ（連続ホワイトノイズ）
    const noiseLen = ctx.sampleRate * 2;
    const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
    const ch = noiseBuf.getChannelData(0);
    for (let i = 0; i < noiseLen; i++) ch[i] = Math.random() * 2 - 1;
    this.noiseBuffer = noiseBuf;

    const roadNoise = ctx.createBufferSource();
    roadNoise.buffer = noiseBuf;
    roadNoise.loop = true;
    const roadFilter = ctx.createBiquadFilter();
    roadFilter.type = 'bandpass';
    roadFilter.frequency.value = 320;
    roadFilter.Q.value = 0.8;
    const roadGain = ctx.createGain();
    roadGain.gain.value = 0;

    osc1.connect(g1).connect(engineFilter);
    osc2.connect(g2).connect(engineFilter);
    subOsc.connect(gSub).connect(engineFilter);
    engineFilter.connect(engineBus);

    turboOsc.connect(turboGain).connect(this.masterGain);
    roadNoise.connect(roadFilter).connect(roadGain).connect(this.masterGain);

    osc1.start();
    osc2.start();
    subOsc.start();
    turboOsc.start();
    roadNoise.start();

    this.engineGroup = {
      osc1,
      osc2,
      subOsc,
      engineFilter,
      engineBus,
      g1,
      g2,
      gSub,
      turboOsc,
      turboGain,
      roadGain,
    };

    if (spec) this._reconfigureEngineNodes(spec);
  }

  _reconfigureEngineNodes(spec) {
    if (!spec || !this.engineGroup) return;
    this.specId = spec.id;
    const g = this.engineGroup;
    if (spec.id === 'erga') {
      g.osc1.type = 'sawtooth';
      g.osc2.type = 'square';
      g.g2.gain.value = 0.18;
      g.engineFilter.Q.value = 3.2;
    } else {
      g.osc1.type = 'sawtooth';
      g.osc2.type = 'triangle';
      g.g2.gain.value = 0.48;
      g.engineFilter.Q.value = 1.9;
    }
  }

  update(dt, state) {
    if (!this.initialized || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const g = this.engineGroup;

    const rpm = Math.max(520, state.rpm || 600);
    const rpmRatio = (rpm - 550) / 2000;
    const throttle = state.throttle || 0;

    // エルガ(直4) vs エアロスター(直6) の発火周波数差
    const baseHz = this.specId === 'erga' ? (rpm / 60) * 2.0 : (rpm / 60) * 1.5;
    g.osc1.frequency.setTargetAtTime(baseHz, now, 0.04);
    g.osc2.frequency.setTargetAtTime(baseHz * (this.specId === 'erga' ? 2.0 : 1.5), now, 0.04);
    g.subOsc.frequency.setTargetAtTime(baseHz * 0.5, now, 0.04);

    // アイドリング振動＋負荷に応じたカットオフ
    const cutoff = (this.specId === 'erga' ? 170 : 145) + rpmRatio * 420 + throttle * 210;
    g.engineFilter.frequency.setTargetAtTime(cutoff, now, 0.05);

    const engVol = 0.24 + throttle * 0.14 + rpmRatio * 0.08;
    g.engineBus.gain.setTargetAtTime(engVol, now, 0.05);

    // ターボ音
    const turboLevel = Math.max(0, (rpmRatio - 0.25) * throttle) * (this.specId === 'erga' ? 0.032 : 0.018);
    g.turboOsc.frequency.setTargetAtTime(1400 + rpmRatio * 1850, now, 0.06);
    g.turboGain.gain.setTargetAtTime(turboLevel, now, 0.08);

    // ロードノイズ
    const speedNorm = Math.min(1, Math.abs(state.speedKmh || 0) / 65);
    g.roadGain.gain.setTargetAtTime(speedNorm * 0.09, now, 0.08);

    // ウィンカーリレー音（約0.75秒サイクル）
    const winkerActive = Boolean(state.winkerLeft || state.winkerRight || state.hazard);
    if (winkerActive) {
      if (!this._wasWinkerOn) {
        this._winkerTimer = 0;
        this._winkerTickHigh = true;
        this._playWinkerClick(true);
      }
      this._winkerTimer += dt;
      if (this._winkerTimer >= 0.375) {
        this._winkerTimer -= 0.375;
        this._winkerTickHigh = !this._winkerTickHigh;
        this._playWinkerClick(this._winkerTickHigh);
      }
    }
    this._wasWinkerOn = winkerActive;
  }

  _playWinkerClick(high) {
    if (!this.initialized || this.isMuted) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(high ? 1320 : 980, now);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);
    osc.connect(gain).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.03);
  }

  playAirBrakeRelease() {
    if (!this.initialized || !this.noiseBuffer || this.isMuted) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const hp = ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(3100, now);
    hp.frequency.exponentialRampToValueAtTime(1250, now + 0.24);
    hp.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.32, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);

    src.connect(hp).connect(gain).connect(this.masterGain);
    src.start(now);
    src.stop(now + 0.28);
  }

  playKneelingSound(lowering = true) {
    if (!this.initialized || !this.noiseBuffer || this.isMuted) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(lowering ? 1800 : 900, now);
    bp.Q.value = 2.0;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.75);

    src.connect(bp).connect(gain).connect(this.masterGain);
    src.start(now);
    src.stop(now + 0.8);
  }

  playDoorOperation(opening = true) {
    if (!this.initialized || this.isMuted) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    // 1) 開閉警告ブザー（ピピッ）
    [0, 0.14].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(opening ? 988 : 784, now + offset);
      gain.gain.setValueAtTime(0.08, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.09);
      osc.connect(gain).connect(this.masterGain);
      osc.start(now + offset);
      osc.stop(now + offset + 0.1);
    });

    // 2) エア作動音（シュー＋ガチャン）
    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2200, now + 0.12);
      bp.Q.value = 1.6;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.001, now + 0.12);
      ng.gain.linearRampToValueAtTime(0.22, now + 0.16);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
      src.connect(bp).connect(ng).connect(this.masterGain);
      src.start(now + 0.12);
      src.stop(now + 0.62);
    }
  }

  playAnnouncementChime() {
    if (!this.initialized || this.isMuted) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    // 4音路線バスチャイム（ド・ミ・ソ・ド）
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const t = now + i * 0.16;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.14, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
      osc.connect(gain).connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.38);
    });
  }

  playStopRequestBell() {
    if (!this.initialized || this.isMuted) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    // 降車ボタン「ピンポーン♪」
    const notes = [
      { f: 1174.66, t: 0, dur: 0.22 },
      { f: 880.0, t: 0.18, dur: 0.55 },
    ];
    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.f, now + n.t);
      gain.gain.setValueAtTime(0.001, now + n.t);
      gain.gain.linearRampToValueAtTime(0.18, now + n.t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.dur);
      osc.connect(gain).connect(this.masterGain);
      osc.start(now + n.t);
      osc.stop(now + n.t + n.dur + 0.02);
    });
  }

  playShiftShock() {
    if (!this.initialized || this.isMuted || this.specId !== 'aerostar') return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(75, now);
    osc.frequency.exponentialRampToValueAtTime(36, now + 0.14);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  playRedLightViolationBuzzer() {
    if (!this.initialized || this.isMuted) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    // 信号無視警告ブザー（2連発「ブーッ！ブーッ！」）
    [0, 0.30].forEach((offset) => {
      const start = now + offset;
      const dur = 0.24;

      const osc1 = ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(220, start);

      const osc2 = ctx.createOscillator();
      osc2.type = 'square';
      osc2.frequency.setValueAtTime(226, start);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1400, start);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.22, start + 0.015);
      gain.gain.setValueAtTime(0.22, start + dur - 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

      osc1.connect(lp);
      osc2.connect(lp);
      lp.connect(gain).connect(this.masterGain);

      osc1.start(start);
      osc2.start(start);
      osc1.stop(start + dur + 0.01);
      osc2.stop(start + dur + 0.01);
    });
  }

  playFareBoxChime() {
    if (!this.initialized || this.isMuted) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    // 運賃箱・ICカード乗車チャイム（「ピッ♪」）
    [
      { freq: 1760, offset: 0, dur: 0.055 },
      { freq: 2349.32, offset: 0.055, dur: 0.085 },
    ].forEach((tone) => {
      const t = now + tone.offset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(tone.freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.11, t + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, t + tone.dur);
      osc.connect(gain).connect(this.masterGain);
      osc.start(t);
      osc.stop(t + tone.dur + 0.01);
    });
  }

  playAlightChime() {
    if (!this.initialized || this.isMuted) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    // 中扉降車感知音（控えめな単音）
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(660, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.06, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
    osc.connect(gain).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  /**
   * 狭隘路・障害物への30cm未満接近時に短い警告ビープ音を鳴らす
   */
  playProximityBeep(distanceCm = 25) {
    if (!this.initialized || !this.ctx || this.isMuted) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const clamped = Math.max(0, Math.min(30, Number(distanceCm) || 0));
    const freq = 1150 + ((30 - clamped) / 30) * 530;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
    osc.connect(gain).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.075);
  }
}
