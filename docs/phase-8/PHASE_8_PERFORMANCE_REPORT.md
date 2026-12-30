# Phase 8 — Performance Audit (Gate B)

## Measured Runtime & Asset Footprint (`http://localhost:5173/`, `1916×1046`)
- **`DOMContentLoaded`:** `1,281 ms` *(dev server)*
- **Page `load`:** `1,772 ms` *(dev server)*
- **JS Heap (`performance.memory.usedJSHeapSize`):** **`23.2 MB`** (lean, zero leak signals)
- **WebGL contexts:** **`5`** (`#gl`, `#turn-gl`, `#mark-gl`, `#stageCanvas`, `#hdc`) + `3` 2D canvases — zero added
- **Fonts loaded:** **`8 / 8`**
- **Failed network requests:** **`0`**
- **Total `public/assets/` footprint:** `31` files, **`1.37 MB`** total (largest: `hall_base4-fc3708.webp` `345.3 KB`, `stage_face-085e9b.webp` `115.4 KB`, `st_front-405d16.webp` `84.3 KB`, `stage_cross-b5ca59.webp` `81.4 KB`).
- **Production build (`vite v6.4.6`, `5.55s`):**
  - `dist/index.html`: `20.46 kB` (`gzip: 5.23 kB`)
  - `dist/assets/index-B2nbSb6d.css`: `34.80 kB` (`gzip: 8.04 kB`)
  - `dist/assets/index-CITYdKwe.js`: `636.60 kB` (`gzip: 165.34 kB`) — pre-existing Three.js `>500 kB` chunk notice (non-blocking; optional future code-split).
- **Honest note:** `lighthouse` CLI is **not installed** in this environment; full Lighthouse Core Web Vitals (`LCP`, `CLS`, `INP`) and hardware GPU 60 FPS traces remain **not run** (and `performance.getEntriesByType('largest-contentful-paint')` returned `null`).
