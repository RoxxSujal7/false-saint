# Phase 8.12 — Performance & Resource Regression Report

## Architectural & Error Invariants (`p812_after_verification.json`)
- **Canvas lazy init:** `initialCanvasCount = 6` → `afterCanvasCount = 8` (`5` WebGL2 + `3` 2D exact!).
- **Console / Runtime Errors:** **`0` errors**, **`0` console warnings** (zero GLSL shader compile warnings!), **`0` page errors**, **`0` network failures**.
- **Fonts:** `8 / 8` loaded cleanly.
- **New npm dependencies:** `0`.
- **New WebGL contexts / renderers / rAF loops / timers:** `0`.
- **Five-cycle full-page scroll JS heap:** `14.50, 17.52, 21.02, 24.11, 14.66 MB` — bounded sawtooth GC cycle with zero monotonic leak (`+0.16 MB` end-to-end vs cycle 1!).
- **Supplemental `agent-browser 0.45.1` (`CfT 159.0.8154.112`):** `ttfb: 5.0 ms`, `fcp: 304.0 ms`, `lcp: 436 ms`, `cls: 0.0`, `errors: []`.
- **Bundle delta:** `index-U554Rbtx.js (597.78 kB)` → `index-CPvdx65g.js (599.50 kB)` (`+1.72 kB`, `+0.53 kB` gzip).
- **Note:** No frame-rate improvement is claimed because no paired `ABBA` benchmark was executed in Phase 8.12.
