# Phase 7.1 — Regression Report

| Check | Result | Evidence |
|---|---|---|
| `npx tsc --noEmit` | **PASS** | Exit `0`, zero TypeScript errors |
| `npm run build` (`vite v6.4.6`) | **PASS** | `8.13s`, `index-B2nbSb6d.css 34.80 kB`, `index-BMniDosB.js 636.27 kB` (pre-existing Three.js `>500 kB` notice) |
| Browser console errors / warnings | **PASS** | `0` errors, `0` warnings |
| Fonts loaded | **PASS** | `8 / 8` |
| WebGL contexts / 2D canvases | **PASS** | `5` WebGL + `3` 2D (unchanged, zero added contexts) |
| 9-viewport matrix (`1916×1046` → `375×812`) | **PASS** | `overflowX: false` and `brokenImgs: 0` on all **`9 / 9`** viewports |
| `#turn` `320vh` match | **PASS** | `3347.19px` @ `1916×1046`, `2880px` @ `1440×900` |
| `#turn` morph & reverse determinism | **PASS** | `p71-turn-30-mid.png` ≡ `p71-turn-30-rev.png` |
| `.hero-bottom` pre-gate flash fix | **PASS** | `hbOpLocked: "0"`, `hbTransLocked: "none"` |
| `3W-08` cursor scroll hit-test | **PASS** | Clears to `""` on empty `#spread` background |
| Menu keyboard focus open/close | **PASS** | `menuFocusIn: true`, `menuFocusReturn: true` |
| Not run | — | Unit tests (none configured), Lighthouse, automated axe-core, real mobile device testing |
