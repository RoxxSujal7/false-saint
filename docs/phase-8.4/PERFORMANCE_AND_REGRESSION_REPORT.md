# Phase 8.4 — Performance & Regression Report

## 1. Build & Type Checks
- **`npx tsc --noEmit`:** **`PASS`** (`TSC_EXIT=0`, `0` errors)
- **`npm run build` (`vite build`):** **`PASS`** (`BUILD_EXIT=0`, `5.22s`, `dist/assets/index-C85-ykcx.css 47.38 kB`, `dist/assets/index-DFaCoIGj.js 640.68 kB`)
- **Note:** Vite emitted its standard existing chunk-size warning (`>500 kB` for Three.js bundle — unchanged).

## 2. Canvas & Dependency Invariants
- **Total canvases:** **`8`** (`gl`, `slot-spray`, `turn-gl`, `mark-gl`, `stageCanvas`, `hdc`, `tixSpray`, `pwc`) — **`5` WebGL + `3` 2D**, zero extra canvases added.
- **New npm dependencies added:** **`0`**.
- **Video-scrub workers / external CDNs added:** **`0`**.

## 3. Runtime Browser QA (`verify_p84.py`)
- **Console errors:** **`0`** (Live reference had `0` console errors, `1` uncaught page error: `Cannot read properties of null (reading 'setTransform')`).
- **Page errors:** **`0`**.
- **Failed network requests:** **`0`**.
- **Broken images after full-page scroll:** **`0`**.
- **Sticker `.smk` 3D front/hover/mid/back/unflip:** **`PASS`** (dirty regression caught & fixed — `p84_sticker_regression_strip.jpg`).
- **Keyboard Menu (`Escape` focus return):** **`PASS`** (`opened: true → open: false, focusId: "mnb"`).
- **Reduced motion (`prefers-reduced-motion: reduce`):** **`PASS`** (`hasRv: false, gateHidden: true`).
- **Responsive overflow (`9/9` viewports):** **`PASS` (`overflowX: false` on ALL 9)**: `1920×1080`, `1916×1046`, `1440×900`, `1280×720`, `1024×768`, `768×1024`, `430×932`, `390×844`, `360×800`. *(Live reference itself overflowed `+13px` on `430`, `390`, `360px`.)*

## 4. Checks NOT Run (Honest Disclosure)
- **Lighthouse:** Not run (unavailable / not executed in this phase).
- **`axe-core`:** Not run.
- **Physical mobile device touch testing:** Not run (verified via headless Chromium responsive viewports only).
- **Frame-time profiler (`FPS` / heap snapshots):** Not systematically benchmarked beyond Playwright smoothness & software-WebGL completion.
