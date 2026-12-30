# Phase 8.5 — Performance & Regression Report

## 1. Build & Type Checks
- **`npx tsc --noEmit`:** **`PASS`** (`TSC_EXIT=0`, `0` errors)
- **`npm run build` (`vite build`):** **`PASS`** (`BUILD_EXIT=0`, `2.41s`, `dist/assets/index-vFaJ31W5.css 47.45 kB`, `dist/assets/index-BRGnNF4v.js 644.83 kB` — only `+4.15 kB` JS added for `SC-45` + `SC-46`!)
- Existing Vite `>500 kB` Three.js chunk-size warning unchanged.

## 2. Protected Architecture & Resource Invariants
- **Canvases:** **`8` exact** (`gl`, `slot-spray`, `turn-gl`, `mark-gl`, `stageCanvas`, `hdc`, `tixSpray`, `pwc`) = **`5` WebGL + `3` 2D**.
- **New `THREE.WebGLRenderer` instances:** **`0`**.
- **New npm dependencies:** **`0`**.
- **Protected chambers:** `#creed 2510px (240vh)`, `#turn 3347px (320vh)` exact.
- **Resource cleanup:** `footerEnvRT` disposed inside `SaintStage.disposeSceneResources()`.

## 3. Runtime Browser & Performance Evidence (`p85_verify_report.json`)
- **Console errors:** `0` | **Page errors:** `0` | **Failed requests:** `0` | **Broken images:** `0`.
- **Long tasks during sample:** **`0`**.
- **JS Heap (`performance.memory`):** **`13.64 MB` used / `15.35 MB` total**.
- **Frame-time distribution (`45` `rAF` samples in headless software SwiftShader):** `p50: 483.3ms`, `p95: 549.9ms`, `max: 566.6ms` *(**honest disclosure:** headless Chromium without GPU uses CPU SwiftShader rasterization for 5 WebGL contexts; these numbers are NOT real-user GPU FPS benchmarks!)*.
- **`.smk` 3D back-face regression gate:** **`PASS`** (`left: 48% / 216.2px`, `top: 24.5% / 110.4px`, `smrFilter: "none"`, `smfBoxShadow: "rgba(0, 0, 0, 0.58) 0px 3px 8px 0px"`, `p85-smk-back-verified.png`).
- **Menu `Escape` focus return:** **`PASS`** (`open: false, focusId: "mnb"`).
- **Reduced motion:** **`PASS`** (`hasRv: false, gateHidden: true`).
- **Responsive overflow (`9/9`):** **`PASS`** (`overflowX: false` on all 9 viewports).

## 4. Not Run / Limits
- Real-GPU FPS / Core Web Vitals (Lighthouse), `axe-core`, physical mobile device touch tests, post-polish tablet `768×1024` Footer screenshot, and `renderer.info` draw-call telemetry export were **not run**.
