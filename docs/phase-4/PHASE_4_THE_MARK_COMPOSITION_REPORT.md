# Phase 4 — `#turn` & `THE MARK` Composition Report (`FS-019`)

## 1. `#turn` Split Curtain Reconstruction
- Replaced the inverted static `.turn-bg { inset: 0 0 32% 0; }` cutoff with a full-bleed dark burgundy radial chamber + subtle 3px film-grain overlay clipped by CSS custom property `--turn-seam`:
  - `p < 0.08`: `--turn-seam: 100%` (pure black entry matching `ref-11-turn-early.png`, seam opacity `0`).
  - `0.08 → 0.42`: cubic ease-out lifts seam `100% → 14%`, unveiling the full faceted gunmetal cross and crimson bevel glow.
  - `0.42 → 0.72`: holds majestically `14% → 24%` (`p4-v2-turn-mid.png`).
  - `0.72 → 1.00`: eases down `24% → 68%`, framing the lower crimson-edged dagger tip cleanly beneath the seam (`p4-v2-turn-late.png`, matching `ref-08-turn-full.png`).
- Added `.turn-seam` — razor-thin `1px` glowing crimson horizontal split bar tracking `--turn-seam`.
- Fixed `.turn-cap` font from monospace `'M'` to clean sans-serif `'I', sans-serif` matching `ref-05-turn.png`.
- Set `.turn-content { pointer-events: none; }` so pointer drag reaches `#turnStage` directly (`data-cur="Turn"`, `cursor: grab/grabbing`).

## 2. `THE MARK` Dedicated Live 3D Composition (`src/visuals/markStage.ts`)
- Replaced static `<img src="./assets/img/mc-e5e40a.webp">` in `#spread .sp-frame-mark` with live WebGL canvas `.mark-gl` (`443×554` at `1440×900`, fallback `<img>` retained cleanly at `opacity: 0` and restored automatically if WebGL context is lost).
- **Animated crimson smoke ribbon backdrop:** Full-bleed GLSL `ShaderMaterial` using 2-stage domain-warped 4-octave FBM generating sinuous looping rose-crimson smoke tendrils over deep `#060103` burgundy ground (matching `ref-12-spread.png`).
- **Foreground stack:** Shared faceted gunmetal diamond-ridge cross (`scale: 0.86`) + delicate etched metallic `"FALSE SAINT"` orbital ring (`scale: 0.92`).
- **Lifecycle:** Observed by `IntersectionObserver` (`#spread`) and `ResizeObserver` (`#markStage`), paused when offscreen or hidden, reduced-motion aware, full disposal on `pagehide`.
