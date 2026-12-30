# Implementation Corrections Summary

## Modified Source Files (Surgical, Zero New Dependencies)

| File | Changes Made | Issues Addressed |
|---|---|---|
| `src/visuals/stageFilm.ts` | Loaded local `stage_cross-b5ca59.webp` (`8×2` 16-frame spritesheet) into `uCross`; added slow alternating cycle (`~58%` closed-eyes face / `~26%` rotating metallic cross) bridged by horizontal block-glitch slices; tightened background key `smoothstep(0.008, 0.045)` so dark steel stays solid; static face under `prefers-reduced-motion`. | `VF-001` |
| `src/visuals/crossStage.ts` | Restored tilted `createOrbitalRing()` at `y = 0.24` (fading in smoothly for `tp > 0.36`), added `initGen` async font-redraw guard, and added additive horizontal crimson/white slice-glitch burst plane during `tp ∈ [0.15, 0.43]`. | `VF-003` |
| `src/visuals/saintStage.ts` | Replaced wide `dx * dy` `streakMesh` with compact elliptical Gaussian flare (`5.6×4.4` at `x = 2.55, y = 1.08`); added left-to-right `uReveal` sweep on `graffitiGlowMesh` (`2.2s`, instant under `prefers-reduced-motion`). | `VF-004`, `VF-005` |
| `src/visuals/hallWireframe.ts` | Added 5 crimson arched window glow fills, arched entrance doorway glow fill, radial additive red floor spill texture, and `NOW`/`entrance` 3/4 front-gable camera (`orbitTarget = 1.32, heightTarget = 3.25`); cleaned up refs in `disposeSceneResources()`. | `VF-011` |
| `src/visuals/sprayMarks.ts` | Rewrote `drawSprayOval()` with 3 organic brushed chalk-white core passes + fine hugging spray-can speckles, removing rigid vertical straight-line drips. | `VF-008`, `VF-009` |
| `src/styles/main.css` | Instant `visibility` on `#menu.open` + `0.18s` opacity, sleeker `76px` nav links, sibling greying + pure `#fff` active + red `→` arrow badge, bolder `8px` red halftone dot grid; `.stage-stick::before` top dark scrim + 2-line `#stageTitle`; `.pass-perf` punch notches + `.halftone-num` `0.22`; full-width borderless 3-column `#faq` with red `+` on left; instant `.cycle-badge` background snap; `#nights:hover` `opacity: 0.28`. | `VF-002`, `VF-006`, `VF-007`, `VF-009`, `VF-010`, `VF-012` |
| `index.html` | Removed extra `"Before you come. The short answers."` line inside `#faq` to match live video `f2310`. | `VF-010` |

## Build & Type-Check Verification

- `npx tsc --noEmit`: **PASS (`0` errors)**
- `npm run build`: **PASS** (pre-existing Vite >500 kB chunk warning due to Three.js unchanged)
- Live Playwright Console: **0 errors, 0 warnings**
- Mobile `390×844`: **`overflowX: false` (`scrollW: 375, innerW: 390`)**
