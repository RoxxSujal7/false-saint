import type { ArtistEntry } from '../data/festival';

export interface PlayerSnapshot {
  artist: ArtistEntry | null;
  playing: boolean;
  progress: number; // 0..1
  durationSec: number;
  elapsedSec: number;
  soundEnabled: boolean;
}

type SnapshotListener = (snapshot: PlayerSnapshot) => void;

const PREVIEW_DURATION_SEC = 28;

export class FalseSaintAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private droneGain: GainNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private noiseBuffer: AudioBuffer | null = null;
  private freqData: Uint8Array<ArrayBuffer> | null = null;

  private soundEnabled = false;
  private currentArtist: ArtistEntry | null = null;
  private playing = false;
  private elapsedSec = 0;
  private stepIndex = 0;
  private stepTimer: number | null = null;
  private lastTickMs = 0;
  private rafId: number | null = null;
  private bassEnergy = 0;
  private syntheticBeat = 0;
  private listeners = new Set<SnapshotListener>();

  // Cached waveform peaks per artist id
  private waveformCache = new Map<string, number[]>();

  public subscribe(listener: SnapshotListener): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => this.listeners.delete(listener);
  }

  public getSnapshot(): PlayerSnapshot {
    return {
      artist: this.currentArtist,
      playing: this.playing,
      progress: PREVIEW_DURATION_SEC > 0 ? Math.min(1, this.elapsedSec / PREVIEW_DURATION_SEC) : 0,
      durationSec: PREVIEW_DURATION_SEC,
      elapsedSec: this.elapsedSec,
      soundEnabled: this.soundEnabled,
    };
  }

  private emit(): void {
    const snap = this.getSnapshot();
    this.listeners.forEach((fn) => fn(snap));
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 256;
      this.analyser.smoothingTimeConstant = 0.78;
      this.freqData = new Uint8Array(this.analyser.frequencyBinCount);

      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      // Build reusable noise buffer for hats/claps/industrial texture
      const sr = this.ctx.sampleRate;
      const buf = this.ctx.createBuffer(1, sr * 1.2, sr);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buf;

      // Build low atmospheric hall drone
      this.droneGain = this.ctx.createGain();
      this.droneGain.gain.value = 0.0001;

      const droneFilter = this.ctx.createBiquadFilter();
      droneFilter.type = 'lowpass';
      droneFilter.frequency.value = 140;
      droneFilter.Q.value = 2.4;

      const freqs = [41.2, 41.55, 82.41];
      freqs.forEach((f, idx) => {
        if (!this.ctx || !this.droneGain) return;
        const osc = this.ctx.createOscillator();
        osc.type = idx === 2 ? 'triangle' : 'sawtooth';
        osc.frequency.value = f;
        const g = this.ctx.createGain();
        g.gain.value = idx === 2 ? 0.08 : 0.16;
        osc.connect(g);
        g.connect(droneFilter);
        osc.start();
        this.droneOscs.push(osc);
      });

      droneFilter.connect(this.droneGain);
      this.droneGain.connect(this.masterGain);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setSoundEnabled(enabled: boolean): void {
    this.soundEnabled = enabled;
    if (enabled) {
      const ctx = this.ensureContext();
      if (ctx && this.masterGain && this.droneGain) {
        const now = ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.linearRampToValueAtTime(0.68, now + 0.35);
        this.droneGain.gain.cancelScheduledValues(now);
        this.droneGain.gain.linearRampToValueAtTime(this.playing ? 0.04 : 0.22, now + 0.55);
      }
    } else if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.25);
    }
    this.emit();
  }

  public isSoundEnabled(): boolean {
    return this.soundEnabled;
  }

  public playArtist(artist: ArtistEntry): void {
    const sameArtist = this.currentArtist?.id === artist.id;
    if (sameArtist && this.playing) {
      this.togglePlayPause();
      return;
    }

    if (!this.soundEnabled) {
      this.soundEnabled = true;
    }
    const ctx = this.ensureContext();
    if (ctx && this.masterGain && this.droneGain) {
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(0.72, now + 0.15);
      this.droneGain.gain.cancelScheduledValues(now);
      this.droneGain.gain.linearRampToValueAtTime(0.04, now + 0.25);
    }

    this.currentArtist = artist;
    this.playing = true;
    if (!sameArtist || this.elapsedSec >= PREVIEW_DURATION_SEC - 0.1) {
      this.elapsedSec = 0;
      this.stepIndex = 0;
    }
    this.startTransport();
    this.emit();
  }

  public togglePlayPause(): void {
    if (!this.currentArtist) return;
    if (this.playing) {
      this.playing = false;
      this.stopTransport();
      if (this.ctx && this.droneGain && this.soundEnabled) {
        const now = this.ctx.currentTime;
        this.droneGain.gain.cancelScheduledValues(now);
        this.droneGain.gain.linearRampToValueAtTime(0.22, now + 0.4);
      }
    } else {
      if (!this.soundEnabled) {
        this.soundEnabled = true;
      }
      const ctx = this.ensureContext();
      if (ctx && this.masterGain && this.droneGain) {
        const now = ctx.currentTime;
        this.masterGain.gain.linearRampToValueAtTime(0.72, now + 0.15);
        this.droneGain.gain.linearRampToValueAtTime(0.04, now + 0.2);
      }
      if (this.elapsedSec >= PREVIEW_DURATION_SEC - 0.1) {
        this.elapsedSec = 0;
        this.stepIndex = 0;
      }
      this.playing = true;
      this.startTransport();
    }
    this.emit();
  }

  public seek(ratio: number): void {
    if (!this.currentArtist) return;
    const clamped = Math.max(0, Math.min(1, ratio));
    this.elapsedSec = clamped * PREVIEW_DURATION_SEC;
    const stepsPerSec = (this.currentArtist.bpm / 60) * 4;
    this.stepIndex = Math.floor(this.elapsedSec * stepsPerSec) % 16;
    this.emit();
  }

  public closePlayer(): void {
    this.playing = false;
    this.stopTransport();
    this.currentArtist = null;
    this.elapsedSec = 0;
    if (this.ctx && this.droneGain && this.soundEnabled) {
      const now = this.ctx.currentTime;
      this.droneGain.gain.cancelScheduledValues(now);
      this.droneGain.gain.linearRampToValueAtTime(0.22, now + 0.45);
    }
    this.emit();
  }

  public dispose(): void {
    this.stopTransport();
    this.droneOscs.forEach((osc) => {
      try { osc.stop(); } catch { /* ignore */ }
    });
    this.droneOscs = [];
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.listeners.clear();
  }

  public getWaveform(artist: ArtistEntry, bars = 96): number[] {
    const key = `${artist.id}:${bars}`;
    const existing = this.waveformCache.get(key);
    if (existing) return existing;
    const out: number[] = [];
    let seed = 0;
    for (let i = 0; i < artist.id.length; i++) {
      seed = (seed * 31 + artist.id.charCodeAt(i)) % 997;
    }
    for (let i = 0; i < bars; i++) {
      const step = i % 16;
      const kick = artist.pattern[step] ? 0.65 : 0.0;
      const hat = artist.hatPattern[step] ? 0.28 : 0.0;
      const wave = 0.22 + 0.24 * Math.sin((i * 0.41 + seed) * 1.1) * Math.sin(i * 0.09 + 0.4);
      const envelope = Math.sin((i / (bars - 1)) * Math.PI);
      const val = Math.max(0.14, Math.min(1, (0.18 + kick * 0.65 + hat * 0.35 + Math.abs(wave) * 0.45) * (0.45 + 0.55 * envelope)));
      out.push(val);
    }
    this.waveformCache.set(key, out);
    return out;
  }

  public getBassLevel(): number {
    if (this.analyser && this.freqData && this.soundEnabled && this.ctx?.state === 'running') {
      this.analyser.getByteFrequencyData(this.freqData);
      let sum = 0;
      const bins = 8;
      for (let i = 0; i < bins; i++) {
        sum += this.freqData[i];
      }
      const raw = sum / (bins * 255);
      this.bassEnergy += (raw - this.bassEnergy) * 0.25;
      return Math.min(1, Math.max(this.bassEnergy, this.syntheticBeat * 0.5));
    }
    this.syntheticBeat *= 0.9;
    return this.syntheticBeat * 0.4;
  }

  private startTransport(): void {
    this.stopTransport();
    if (!this.currentArtist) return;
    const artist = this.currentArtist;
    const stepMs = (60 / artist.bpm / 4) * 1000;
    this.lastTickMs = performance.now();

    const runStep = () => {
      if (!this.playing || !this.currentArtist) return;
      this.triggerStep(this.currentArtist, this.stepIndex);
      this.stepIndex = (this.stepIndex + 1) % 16;
      this.stepTimer = window.setTimeout(runStep, stepMs);
    };
    runStep();

    const tick = (now: number) => {
      if (!this.playing || !this.currentArtist) return;
      const dt = (now - this.lastTickMs) / 1000;
      this.lastTickMs = now;
      this.elapsedSec += dt;
      if (this.elapsedSec >= PREVIEW_DURATION_SEC) {
        this.elapsedSec = 0;
      }
      this.emit();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  private stopTransport(): void {
    if (this.stepTimer !== null) {
      window.clearTimeout(this.stepTimer);
      this.stepTimer = null;
    }
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private triggerStep(artist: ArtistEntry, step: number): void {
    const isKick = artist.pattern[step] === 1;
    const isHat = artist.hatPattern[step] === 1;
    if (isKick) this.syntheticBeat = 1.0;

    if (!this.ctx || !this.masterGain || !this.soundEnabled || this.ctx.state !== 'running') {
      return;
    }

    const now = this.ctx.currentTime;

    if (isKick) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = artist.style === 'industrial' || artist.style === 'hard' ? 'triangle' : 'sine';
      const startFreq = artist.style === 'hard' ? 165 : artist.style === 'dub' ? 115 : 138;
      osc.frequency.setValueAtTime(startFreq, now);
      osc.frequency.exponentialRampToValueAtTime(artist.rootHz, now + 0.09);

      const amp = artist.style === 'dub' ? 0.42 : 0.52;
      gain.gain.setValueAtTime(amp, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (artist.style === 'dub' ? 0.36 : 0.28));

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.4);
    }

    // Sub bass / acid / modular pulse on offbeats
    if (step % 4 === 2 || (artist.style === 'acid' && step % 3 === 0)) {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = artist.style === 'acid' || artist.style === 'electro' ? 'sawtooth' : 'square';
      const ratio = step % 8 === 2 ? 1 : step % 8 === 6 ? 1.189 : 1.5;
      osc.frequency.setValueAtTime(artist.rootHz * (artist.style === 'electro' ? 2 : 1) * ratio, now);

      filter.type = 'lowpass';
      filter.Q.setValueAtTime(artist.style === 'acid' ? 9 : 3.2, now);
      const cutoff = artist.style === 'acid' ? 950 : artist.style === 'industrial' ? 520 : 340;
      filter.frequency.setValueAtTime(cutoff, now);
      filter.frequency.exponentialRampToValueAtTime(95, now + 0.16);

      gain.gain.setValueAtTime(artist.style === 'dub' ? 0.07 : 0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.2);
    }

    // Hi-hat / industrial percussion noise
    if (isHat && this.noiseBuffer) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.value = step % 4 === 2 ? 6200 : 8800;

      const gain = this.ctx.createGain();
      const dur = step % 4 === 2 && artist.room === 'Nave' ? 0.11 : 0.045;
      gain.gain.setValueAtTime(step % 4 === 2 ? 0.095 : 0.048, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      src.start(now);
      src.stop(now + dur + 0.02);
    }

    // Live set / dub chord shimmer
    if ((artist.live || artist.style === 'dub' || artist.style === 'closing') && step === 0) {
      const chord = [1, 1.189, 1.498];
      chord.forEach((m) => {
        if (!this.ctx || !this.masterGain) return;
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const g = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.value = artist.rootHz * 4 * m;
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(480, now);
        filter.frequency.exponentialRampToValueAtTime(160, now + 0.9);
        g.gain.setValueAtTime(0.032, now);
        g.gain.exponentialRampToValueAtTime(0.0008, now + 0.95);
        osc.connect(filter);
        filter.connect(g);
        g.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 1.0);
      });
    }
  }
}
