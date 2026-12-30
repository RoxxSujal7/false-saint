# Phase 8.1 — Performance & Regression Report

## Bundle, Build & Type Check (`task-2314`)
- **`npx tsc --noEmit`:** **PASS** (`0` errors, strict mode)
- **`npm run build` (`vite v6.4.6`):** **PASS** (`3.38s`)
  - `dist/index.html`: `20.46 kB | gzip: 5.23 kB`
  - `dist/assets/index-Bv9BoOp2.css`: `37.78 kB | gzip: 8.66 kB` *(tiny growth from P8 CSS for `html.rv`, `#menu` clip-path, `#foot` sticky curtain, reduced-motion overrides)*
  - `dist/assets/index-SrUHziMX.js`: `637.54 kB | gzip: 165.59 kB` *(pre-existing Three.js `>500 kB` chunk warning; unchanged dependency footprint)*
- **New npm dependencies installed:** **`0`** (no GSAP, no Lenis, no extra runtimes).

## Rendering & Canvas Budget
- **WebGL contexts:** **`5`** (unchanged): `gl` (`1916×1046`), `turn-gl` (`1916×1046`), `.mark-gl` (`602×752`), `stageCanvas` (`1916×1046`), `hdc` (`1030×520`).
- **2D canvases:** **`3`** (unchanged): `slot-spray` (`856×105`), `tixSpray` (`604×207`), `pwc` (`1307×40`).
- **Total canvases:** **`8`** (zero new canvases added).

## Compositor & Lifecycle Hygiene
- Every new Phase 8.1 animation uses **compositor-friendly properties** (`transform`, `opacity`, `clip-path`, `filter: brightness` on hover only). Zero `width`/`height`/`top`/`left` layout-thrashing animations added.
- `#foot.vis` toggle inside `loop()` guards against DOM thrashing: `if (showFoot !== footSecEl.classList.contains('vis'))`.
- `rvIo` (`IntersectionObserver`) is properly disconnected inside `pagehide` (non-persisted) alongside existing `ro`, `io`, listeners, intervals, WebGL stages, and audio engine.
- Zero new `requestAnimationFrame` loops introduced.

## Broken Assets & Console Health
- Images checked (`steps/2281`): `13 / 13` loaded, **`0` broken images** (`brokenImgs: []`).
- Console errors: **`0`** (`[]`).
- Uncaught page errors: **`0`** (`[]`).

## Performance Audits Not Run
- **`lighthouse` CLI:** Not installed / not run in this environment.
- **Physical mobile GPU/battery profiling:** Not run (verified via Playwright viewport emulation only).
- **WebGL SwiftShader caveat:** Headless software WebGL renders ~`1 FPS`, so programmatic jumps require `rAF` settling before screenshots; hardware GPU rendering runs at full frame rate.
