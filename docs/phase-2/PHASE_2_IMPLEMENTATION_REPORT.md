# Phase 2 — Implementation Report

**Objective:** Stabilize motion, cursor, gate transition, mobile hero layering, audio engine, 60Hz DOM updates, WebGL resource disposal, off-screen culling, and CSS safety without reconstructing Phase 3–5 3D centrepieces.

## Files Modified (Strict Phase 2 Scope)

- `index.html` — Added `html.gate-lock`, moved `.hero-wordmark` into `.hero-wordmark-layer` before `<canvas id="gl">`, removed `<div class="hero-light-ctrl">`.
- `src/main.ts` — Sticky `sectionProgress()` word reveals (`#creedh`, `#turnCrossText`, `#stageTitle`), immediate cursor clear + `translate3d()`, gate `transitionend` + `820ms` fallback, `.hm-detail` inner wrapper, removed orphaned Hold control code, split `audio.subscribe()` vs. `subscribeProgress()` with zero `innerHTML` churn, tracked & cleared all 3 `setInterval` handles + `rafId` + `ResizeObserver` + `IntersectionObserver` + `visibilitychange` + dynamic `prefers-reduced-motion` scroll behavior + `html.gate-lock`/`html.menu-open`.
- `src/audio/engine.ts` — Removed `syntheticBeat`, upgraded `AnalyserNode` `fftSize` `256 → 2048` with dynamic `20–140 Hz` bin mapping, replaced `setTimeout` step clock with `AudioContext.currentTime` lookahead scheduler (`25ms` interval / `120ms` ahead), reset `stepIndex` on 28s loop wrap, added `cancelScheduledValues` + `setValueAtTime` before ramps, suspended `AudioContext` after mute fade-out, added `visibilitychange` re-anchoring, split `subscribe()` vs. `subscribeProgress()`, cleaned node disconnects in `dispose()`.
- `src/styles/main.css` — Composited `#cur` (`translate3d`), `.mnb-icon b` (`translateY`), `.hm-detail` (`grid-template-rows: 0fr → 1fr`), `.hero-wordmark-layer` (`z-index: 0`) behind `#gl` (`z-index: 1`), mobile wordmark lift above crown (`top: 11%`), removed orphaned Hold rules & dead `--d1`/`--d2`/`--d3` tokens, deduplicated `.sec-label`, added `color-scheme: dark` + `html.gate-lock`/`html.menu-open`, wrapped desktop `:hover` rules inside `@media (hover: hover) and (pointer: fine)`.
- `src/visuals/saintStage.ts` — Changed renderer to `alpha: true` / transparent clear so `.hero-wordmark-layer` shows behind Saint (zero geometry/shader/light reconstruction), cleared fallback 2D canvas transparently, tracked/disposed owned textures, disposed old renderer on `webglcontextlost`, added `webglcontextrestored`, dynamic `prefers-reduced-motion` listener.
- `src/visuals/crossStage.ts` — Disposed `envScene` geometries/materials after `pmrem.fromScene()`, tracked/disposed `metalTex`/`roughTex`/`ringTex`, bound removable `webglcontextlost` & dynamic `prefers-reduced-motion` listeners, removed duplicate `window.resize`.
- `src/visuals/stageFilm.ts` — Tracked/disposed `wallTex`/`saintTex`, bound removable `webglcontextlost` & dynamic `prefers-reduced-motion` listeners, removed duplicate `window.resize`.
- `src/visuals/hallWireframe.ts` — Bound removable `pointerdown`/`pointermove`/`pointerup`/`pointercancel`/`webglcontextlost` & dynamic `prefers-reduced-motion` listeners, removed duplicate `window.resize`, cleared `areaMeshes` on disposal.

## Strictly Out-of-Scope Items Left Untouched
- Main-stage mask pipeline & `stage_face` texture (Phase 3)
- Cinder Hall orthographic projection, window count, courtyard wall, in-canvas labels, `.hm-item.active` hover order, `manualAreaOverride` (Phase 3)
- Gunmetal faceted Cross geometry & `#turn` / `THE MARK` split (Phase 4)
- Winged Saint 3D reconstruction, `"pray louder"` emission, wing bloom, Lineup dissolve (Phase 5)
- Prose Inter font overrides, ticket spray clipping/halftone/timezone, manifest PNGs, automated E2E suite (Phase 6)

## Skills & Agents Transparency
- **Skills read & applied:** `/git-workflow`, `/gravitas`, `/gravitas-security`, `/karpathy-guidelines`, `/gravitas-typescript`, `/review-animations`, `/browser-qa`, `/e2e-testing`.
- **Skill missing on disk:** `/permissioned-github` was not found in `C:\Users\sujal\.gemini\config\skills\`.
- **Agents:** Compact 8-file targeted edits were implemented and verified directly by the primary agent. (`e2e-runner` was excluded from the runtime subagent inventory.)
