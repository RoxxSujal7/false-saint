# Phase 7.2 — Regression Report

| Check | Result | Evidence |
|---|---|---|
| `npx tsc --noEmit` | **PASS** | Exit `0`, zero TypeScript errors |
| `npm run build` (`vite v6.4.6`) | **PASS** | `4.91s`, `index-B2nbSb6d.css 34.80 kB`, `index-u48Q4Ed4.js 636.50 kB` (pre-existing Three.js `>500 kB` notice) |
| Browser console errors / warnings | **PASS** | `0` errors, `0` warnings |
| Fonts loaded | **PASS** | `8 / 8` |
| WebGL contexts / 2D canvases | **PASS** | `5` WebGL + `3` 2D (unchanged, zero added) |
| 9-viewport matrix (`1916×1046` → `375×812`) | **PASS** | `overflowX: false` and `brokenImgs: 0` on all **`9 / 9`** viewports |
| Turn forward / reverse determinism | **PASS** | `p72-turn-24-morph.png` ≡ `p72-turn-24-rev.png` |
| Spread / Stage / Tickets regression | **PASS** | `p72-spread.png`, `p72-stage.png`, `p72-tickets.png` |
| Not run | — | Unit tests (none configured), Lighthouse, axe-core, real mobile device touch testing |
