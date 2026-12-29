# Phase 2 — Audio Engine & DOM Thrash Fixes

## 1. Removed `syntheticBeat` Leak (`FS-010`) — FIXED
- Removed `syntheticBeat` property and impulse injection completely from `FalseSaintAudioEngine`.
- When `!soundEnabled || !ctx || ctx.state !== 'running'`, `getBassLevel()` decays internal `bassEnergy` to `0` and returns `0` — zero artificial beat activity while muted or suspended.
- Removed the unrequested Hero Hold counter button that previously flashed `019` at rest.

## 2. Upgraded Analyser FFT Resolution (`FS-010`) — FIXED
- Increased `analyser.fftSize` from `256` (`187.5 Hz/bin` → `0–1,500 Hz`) to **`2048`** (`23.4375 Hz/bin` at `48 kHz`).
- Dynamically calculates `startBin` and `endBin` from `ctx.sampleRate / analyser.fftSize` to isolate true bass frequencies (`20 Hz – 140 Hz`).

## 3. Web Audio `currentTime` Lookahead Scheduler & Pause/Resume Safety (`FS-011`) — FIXED
- Replaced jittery `window.setTimeout(runStep, stepMs)` with a lookahead scheduler (`LOOKAHEAD_MS = 25`, `SCHEDULE_AHEAD_SEC = 0.12`) anchored to `AudioContext.currentTime`.
- Added `cancelScheduledValues(now)` + `setValueAtTime(currentValue, now)` before every gain ramp including `togglePlayPause()` resume.
- Reset `stepIndex = 0` on 28s loop wrap so audio stays phase-locked to the visual playhead.
- Suspended `AudioContext` `280ms` after mute fade-out (with cancellation guard if unmuted mid-fade) so drone oscillators stop burning CPU silently while muted.
- Added `visibilitychange` handler to re-anchor `nextNoteTime` cleanly when returning from background tabs.

## 4. Eliminated 60Hz `innerHTML` DOM Thrashing (`FS-009`) — FIXED
- Split `FalseSaintAudioEngine` notifications into:
  - `subscribe()` — fires **only** when `artist?.id`, `playing`, or `soundEnabled` changes.
  - `subscribeProgress()` — fires on playback progress ticks to repaint **only** the waveform `<canvas>`.
- Replaced `playLabel.innerHTML = ...` with targeted `textContent` updates on existing `<b>` and `<span>` nodes.
- **Playwright Verified Evidence (650ms active playback, ≈39 animation frames):**
  - `mutationsDuring650msPlayback`: **`0`** (previously ~600 `innerHTML` mutations/sec!)
  - `attrChangesDuring650msPlayback`: **`0`**
  - Transport cycle verified: Start (`Odile Varga`, `112 BPM`) → Pause (`Play`) → Resume (`Pause`) → Switch (`Ilse Brandt`) → Close (`closed: true`).

## Remaining Limitation
- Headless Chromium cannot confirm subjective audible timbre/loudness; manual listening pass is recommended on real speakers/headphones.
