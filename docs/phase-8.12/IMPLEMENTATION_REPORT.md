# Phase 8.12 — Implementation Report

## Exactly `2` Tracked Source Files Modified
1. **`src/styles/main.css`** — Added `.hero-wordmark-layer::before` CSS crimson halftone behind `"Saint"`; set `.hero-wordmark { z-index: 1 }`; matched exact Live `#creedh`, `#creedp`, `.creed-stick`, `.creed-lower`, `.creed-seal` rules across desktop, `<=1023px`, and `<=760px` (eliminating `24px > 17px` tablet inversion and right-aligning mobile seal); added mobile SR-only header labels (`#sndLabel`/`#mnbLabel`) with `44×44px` touch targets; enlarged mobile `.hero-wordmark` and softened mobile halftone (`0.24`).
2. **`src/visuals/saintStage.ts`** — Removed smeared halftone dots from additive `streakMat` & gated `shimmer` on `uReduced`; tracked `ambientLight` / `coolFillLight` refs; added safe `onBeforeCompile` Fresnel crimson rim (`vMapUv`, `customProgramCacheKey`, untinted `rawTex` luminance, `pow(max(..., 1e-4), 4.6)`); gated Creed lighting/lift cleanly out across `lineupEnter` and `footerMode`; tucked `rimLight.z` behind forehead in Creed; attenuated mobile Creed rim (`0.15×`).

## Zero Unrelated Changes
- `src/main.ts`, `index.html`, `package.json`, `crossGeometry.ts`, `crossStage.ts`, `markStage.ts`, `stageFilm.ts`, `hallWireframe.ts`, `orbitalGlyphData.ts`: **untouched**.
- Zero new npm dependencies; zero new WebGL contexts.

## Build Verification
- `npx tsc --noEmit`: exit `0`
- `npx vite build --emptyOutDir false`: `2.21s` (`dist/assets/index-CPvdx65g.js`, `599.50 kB`, gzip `156.27 kB`; `dist/assets/index-DMakAIhj.css`, `49.23 kB`, gzip `11.27 kB`)
- `git diff --check`: exit `0`
