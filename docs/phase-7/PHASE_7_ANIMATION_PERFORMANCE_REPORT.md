# Phase 7 — Animation & Performance Report

## 1. Runtime Integrity & Canvas Audit

Verified directly via Playwright DOM inspection (`http://localhost:5173/`, `1440×900`):

- **Total `<canvas>` elements:** `8`
  - **WebGL canvases (`5`, unchanged from Phase 6 — zero added contexts!):** `#gl` (`1440×900`), `#turn-gl` (`1440×900`), `#mark-gl` (`448×560`), `#stageCanvas` (`1440×900`), `#hdc` (`758×520`).
  - **2D utility canvases (`3`):** `.slot-spray` (`626×104`), `#tixSpray` (`446×206`), `#pwc` (`300×40`).
- **New dependencies added:** `0` (`three ^0.172.0`, `vite ^6.1.0`, `typescript ^5.7.3`).
- **Fonts loaded:** `8 / 8`.
- **Broken images:** `0`.
- **Console errors / warnings:** `0` / `0`.

## 2. WebGL Resource Hygiene (`src/visuals/hallWireframe.ts`)

- Added `nowHiddenGroup`, `nowOcclusionGroup`, and `areaLabelSprites` — all children are traversed/disposed by existing scene traversal, and references are explicitly cleared (`clear()` / `null`) inside `disposeSceneResources()`.
- Reused existing `saintStage` lights and camera without allocating extra render passes or textures.
- **Pre-existing build warning:** Vite chunk-size notice (`>500 kB` single bundle due to Three.js; `dist/assets/index-CLMuuQFQ.js 629.99 kB | gzip: 163.56 kB`) — unchanged.

## 3. CSS & Compositing

- `#lineup` hover uses GPU-composited `transform: translateX(8px)` + `color` transition (`0.18s` / `0.2s cubic-bezier(0.2, 0.7, 0.2, 1)`).
- `#nights2` `NAVE` hover uses pure CSS `:has(.slot-guest-btn:hover)::after` with zero JS listeners.
- **Honest note:** No Lighthouse/Core Web Vitals or sustained 60 FPS GPU profiler trace was captured in Phase 7; headless software WebGL (`SwiftShader`) renders slower than hardware GPUs and explains why rapid scripted jumps needed explicit settle delays (`animations: 'disabled'` or `waitForTimeout(350)`).
