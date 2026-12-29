# Phase 1 — Web Audio API & Reactive Lighting Forensic Audit

**Source File:** `src/audio/engine.ts` (413 lines)  
**Consumers:** `src/main.ts` (`loop()`, `audio.subscribe()`, `drawWaveform()`)  
**Audio Assets:** **NONE** — 100% live procedural synthesis via Web Audio API (`OscillatorNode`, `BiquadFilterNode`, `AudioBufferSourceNode` white noise). Zero external `.mp3`/`.wav`/`.ogg` files or `MediaElementAudioSourceNode`.

---

## 1. Signal Graph Trace

```text
[Kick Oscillator] ──────────────────────────┐
[Sub / Acid Osc → Lowpass BiquadFilter] ────┼──► masterGain ──► AnalyserNode (fftSize: 256) ──► ctx.destination
[Noise Buffer → Highpass BiquadFilter] ─────┤      (0.0001..0.72)    (smoothing: 0.78)
[Chord Sawtooth Oscs → Lowpass Filter] ─────┤
[Hall Drone (3 Oscs: 41.2, 41.55, 82.41 Hz)─┘
  → Lowpass (140Hz, Q=2.4) → droneGain]
```

| Stage | Config (`src/audio/engine.ts`) | Forensic Assessment |
|---|---|---|
| `AudioContext` creation | Lazy on first user gesture (`ensureContext()`, lines 63–118) | **GOOD:** Respects browser autoplay policy; never auto-creates on page load. |
| Resume on suspended | `if (this.ctx.state === 'suspended') void this.ctx.resume().catch(() => {});` | **GOOD** — prevents unhandled promise rejections; **subtle race:** `triggerStep()` returns early while `ctx.state !== 'running'`, so the first beat after clicking may drop silently. |
| `AnalyserNode` | `fftSize = 256` (`128` bins), `smoothingTimeConstant = 0.78` | At `48kHz`, each bin spans `187.5 Hz`! Summing bins `0..7` (`getBassLevel()`, lines 255–260) covers **`0 Hz → 1,500 Hz`** — NOT just sub-bass (`20–120 Hz`)! Vocals, snare body, and acid mid-bass heavily bleed into "bass energy". |
| Silent mode handling | `setSoundEnabled(false)` ramps `masterGain` to `0.0001` over `0.25s` | **BUG (`engine.ts:261–263, 297`):** `droneOscs` keep oscillating continuously at zero gain consuming CPU, and `syntheticBeat` still fires on every kick even when muted! |
| Resume ramp safety | `togglePlayPause()` lines 187–189 | **BUG:** Calls `linearRampToValueAtTime()` **without** `cancelScheduledValues(now)` first (unlike `setSoundEnabled()` and `playArtist()`), risking abrupt gain jumps on rapid toggle. |
| Step transport clock | `this.stepTimer = window.setTimeout(runStep, stepMs)` (`engine.ts:276`) | **HIGH TIMING BUG:** JavaScript `setTimeout` is subject to main-thread jank and background-tab throttling (often `10–100ms+` jitter at `146–150 BPM`). Should use lookahead scheduling with `ctx.currentTime`. |
| Waveform synchronization | `getWaveform()` (`engine.ts:231–249`) hashes `artist.id`, `pattern`, and `hatPattern` into 92–96 static bars | **Note:** Waveform shape is deterministic from the sequencer pattern (honest procedural representation). **Progress sync:** Driven by wall-clock `performance.now()` inside a second `rAF` loop (`engine.ts:280–289`), NOT `ctx.currentTime`. |
| Preview loop wrap | `if (this.elapsedSec >= 28) this.elapsedSec = 0;` (`engine.ts:283–285`) | Wraps visual progress bar at 28s, **does NOT reset `stepIndex`**, causing musical phase drift relative to the visual playhead after loop 1. |
| `seek(ratio)` | Updates `elapsedSec` and `stepIndex` (`engine.ts:199–206`) | Works cleanly on click; does not re-anchor `lastTickMs`, though `tick` handles delta safely. |
| Resource cleanup (`dispose()`) | Stops `droneOscs`, closes `AudioContext`, clears `listeners` (`engine.ts:219–229`) | **Clean** — though transient per-step oscillators rely solely on `.stop()` GC (normal in Web Audio). Does not explicitly disconnect `masterGain`/`analyser` before `close()`. |

---

## 2. CRITICAL BUG: `syntheticBeat` Fake Bass Leak (`src/audio/engine.ts:261–263, 297`)

```ts
public getBassLevel(): number {
  if (this.analyser && this.freqData && this.soundEnabled && this.ctx?.state === 'running') {
    ...
    return Math.min(1, Math.max(this.bassEnergy, this.syntheticBeat * 0.5)); // <-- mixes fake impulse!
  }
  this.syntheticBeat *= 0.9;
  return this.syntheticBeat * 0.4; // <-- emits fake bass even when muted or suspended!
}
```

**Verified Impact:**
1. **Saint lighting does NOT reflect purely real analyser bass energy** — `Math.max(this.bassEnergy, this.syntheticBeat * 0.5)` blends in a hardcoded kick trigger impulse (`1.0`).
2. When sound is **off** or **AudioContext is suspended**, `getBassLevel()` still returns up to `0.4` from decaying `syntheticBeat`.
3. Directly observed in `local-resp-768-hero.png`, `local-resp-390-hero.png`, and `local-resp-375-hero.png`: the Hero counter displays **`019`** even with no button held and after closing the player!

---

## 3. Summary Assessment

- **Honesty / Transparency:** `README.md` accurately discloses that audio is synthesized live via Web Audio API and never fakes external recordings.
- **Technical Verdict:** **Needs Targeted Fixes** (higher `fftSize: 1024/2048` for genuine sub-bass bins `< 140 Hz`, remove `syntheticBeat` fallback leak, replace `setTimeout` transport with Web Audio lookahead clock, add `cancelScheduledValues` in `togglePlayPause()`, reset `stepIndex` on 28s loop wrap, suspend `AudioContext` when muted instead of keeping 3 oscillators burning CPU, and stop emitting `subscribe()` at 60Hz).
