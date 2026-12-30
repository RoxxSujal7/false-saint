# Implementation Changelog (Three-Way Animation Reconstruction)

## Code Files Modified (3 files, zero new dependencies, zero new WebGL contexts)

1. **`src/visuals/saintStage.ts`**
   - **`3W-01` (P0):** Separated `st_front-405d16.webp` into a **bare crimson plaster chest base texture** (horizontal row-interpolation inpainting strictly inside white-paint bounds `x: 0.348..0.734`, `y: 0.748..0.896`, `minGB > 138`) + dedicated `graffitiOverlayMat` `ShaderMaterial` mesh driven by `uReveal` (`0 → 1` left-to-right from `t = 0.55s → 4.55s` **triggered on Gate exit** via `startHeroIntro()`!). Removed chest graffiti from `emissiveMap` so bare chest renders cleanly on entry.
   - **`3W-02` (P0):** Raised Hero desktop Saint scale `0.89 → 1.03` (`targetY = 0.08`, desktop camera `z = 7.95`) so left wingtip grazes top edge cleanly matching `f0300` / `af-live-04`.
   - **`3W-03` (P0):** Enhanced `streakMat` shader with subtle **crimson halftone dot aura** blooming behind `"Saint"` + restrained **horizontal wind-shear scanline ripples**; added subtle reduced-motion-gated **pixel-block dash accents** (`glitchAccentsMat`).
   - **`3W-05` (P1):** Saturated crimson chiaroscuro lighting (`keyLight: 0xff0a24 / 3.25`, `wingWhiteLight: 0xff3858 / 0.48`, `backLight: 0xff0828 / 22`, `toneMappingExposure: 1.12`) eliminating peach/salmon highlight shift.
   - Proper cleanup in `clearSceneRefs()` and `disposeSceneResources()`.

2. **`src/styles/main.css`**
   - **`3W-02` (P0):** Widened desktop `.hero-wordmark` (`left/right: 1.5vw`, `font-size: clamp(92px, 19.5vw, 355px)`).
   - **`3W-04` (P1):** Added post-gate `.hero-bottom` opacity fade-in (`0.85s ease 0.55s`, instant under `prefers-reduced-motion`). Extended `#creed` to **`240vh`** (`2510px` at `1046px`, exact live match!) and `#turn` to **`280vh`** (`2929px`).
   - **`3W-09` (P3):** Centered `#tickets .tix-hd` and `#tickets .passes` cleanly at tablet (`<= 1023px`, `max-width: 560px; margin-inline: auto; padding-inline: 16px;`) and mobile (`<= 760px`, `margin-inline: auto;`).

3. **`src/main.ts`**
   - **`3W-01` (P0):** Invoked `saintStage?.startHeroIntro()` inside `enterSite()`.
   - **`3W-08` (P3):** Added passive `window.addEventListener('scroll', clearCursorState, { passive: true })` (and cleaned up in `pagehide`).
