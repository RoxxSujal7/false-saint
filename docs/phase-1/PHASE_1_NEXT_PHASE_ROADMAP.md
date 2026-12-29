# Phase 1 — Dependency-Aware Next-Phase Engineering Roadmap

**Guiding Principle (`/andrej-karpathy-skills`):** Surgical fixes where existing foundations work cleanly; targeted reconstruction **only** where source + live browser evidence proves the current architecture cannot achieve authentic fidelity.

---

## Replacement vs. Surgical Fix Assessment

| Centrepiece / System | Strategy | Justification |
|---|---|---|
| **Main-Stage Film (`stageFilm.ts`)** | **Pipeline Reconstruction** | Existing 4 real mask assets (`hall_m6`, `hall_bm6`, `hall_fr6`, `hall_mask`) are already local! Replace naive rect overlay with layered masked shader + clean projection face texture + crisp LED cabinet grid seams. |
| **Cross 3D (`crossStage.ts` + `THE MARK`)** | **Targeted Reconstruction** | Flat `ExtrudeGeometry` with self-intersecting bevels and checkerboard UVs cannot look like gunmetal faceted steel (`mc-e5e40a.webp`). Rebuild diamond-ridge `BufferGeometry`, split `#turn` cross transition vs. `THE MARK` orbiting-ring canvas. |
| **Saint 3D (`saintStage.ts`)** | **Architectural Reconstruction** | Front-only displaced 2D photo plane (`-19.5°` max) **physically cannot** show the live side profile (`ref-04-creed.png`) or rear view (`ref-10-timetable.png`). Needs true 3D winged bust geometry or clean multi-angle turntable + separated `"pray louder"` emission + horizontal streak bloom + Lineup scanline dissolve. |
| **Cinder Hall (`hallWireframe.ts`)** | **Surgical Refinement** | Wireframe engine and `touch-action: pan-y` work cleanly. Swap to `OrthographicCamera`, refine architectural bays (5 arches, courtyard wall, rear chimney, threshold step, in-canvas labels), fix hover override & `manualAreaOverride` & listener cleanup. |
| **Motion, Audio, Performance & Responsive** | **Surgical Fixes** | Small, targeted diffs across `main.ts`, `main.css`, `audio/engine.ts`, and `site.webmanifest`. |

---

## Dependency-Aware Phase Plan

```mermaid
flowchart LR
    P2["Phase 2: Hygiene, Git Baseline, Core Fixes & Perf"] --> P3["Phase 3: Main-Stage Mask Pipeline & Hall Orthographic"]
    P2 --> P4["Phase 4: Cross Geometry & Split (#turn vs. The Mark)"]
    P3 --> P5["Phase 5: Saint 3D Reconstruction & Lineup Dissolve"]
    P4 --> P5
    P5 --> P6["Phase 6: Visual Polish, Responsive & E2E Regression"]
```

### Phase 2 — Baseline Hygiene, Motion Blockers, Audio & Responsive Safety (Highest Leverage / Lowest Risk)
**Fixes:** `FS-003`, `FS-005`, `FS-006`, `FS-007`, `FS-009`, `FS-010`, `FS-011`, `FS-012`, `FS-013`, `FS-014`, `FS-017`, `FS-018`, `FS-020`, `FS-021`, `FS-023`, `FS-028`
- Initialize Git baseline (with user approval) before modifying production code.
- Fix `#turnCrossText` (and `#creedh` / `#stageTitle`) sticky word-reveal progress using `sectionProgress()`.
- Fix stuck `"ENTER"` cursor pill + migrate `#cur` to `transform: translate3d()`.
- Fix mobile hero wordmark stacking context (`z-index` outside `<main>`).
- Remove unrequested Hold button (or reflow cleanly to eliminate `768×1024` & `375×812` collisions).
- Split `audio.subscribe()` into track-change vs. progress callbacks (kill ~60Hz `innerHTML` thrashing).
- Remove `syntheticBeat` leak; upgrade `AnalyserNode` `fftSize`; lookahead `ctx.currentTime` clock.
- Fix all GPU texture leaks, `envScene` leak, listener/timer leaks, duplicate resize handlers, and `IntersectionObserver` off-screen WebGL pausing.
- Fix `@font-face` relative URLs, gate `transitionend`, dynamic `prefers-reduced-motion`, hover gating, `grid-template-rows` on `.hm-detail`, and `transform` on `.mnb-icon`.
- **Gate:** `tsc --noEmit` green, zero stuck cursor, `turnCrossText` steps `0→22/22`, zero collisions across all 8 viewports, zero memory/texture leaks on `pagehide`.

### Phase 3 — Main-Stage Mask Pipeline & Cinder Hall Orthographic Precision
**Fixes:** `FS-001`, `FS-008`, `FS-025`, `FS-027`
- Re-architect `stageFilm.ts` to composite cleanly using `hall_m6-2d3192.webp` (screen mask), `hall_fr6-4d4f87.webp` (foreground fixtures/DJ/hands cutout), `hall_bm6-d95538.webp` (white beams), and `hall_mask-51fe19.webp` (crowd silhouette).
- Source/author a clean un-occluded closed-eyes stone face projection (no baked top bar/DJ/beams) — confirm licensing/original authoring rather than scraping private assets.
- Add crisp LED cabinet seam grid + true domain-warped crimson smoke; align `#stage` to `100vh`.
- Switch `hallWireframe.ts` to `OrthographicCamera`; update windows `6 → 5`, add white courtyard perimeter wall, tuck chimney cleanly behind roof slope, add threshold step & clean gable cross, move `NAVE`/`CRYPT`/`COURTYARD` labels into canvas projection.
- Fix `hm-item:not(.active):hover`, `manualAreaOverride` recovery, `pointercancel`, tablet `max-width` gutters.
- **Gate:** Side-by-side Chromium captures match `ref-06-stage.png` (un-occluded beams/DJ/lights) and `ref-07-hall.png` (crisp parallel isometric lines).

### Phase 4 — Faceted Gunmetal Cross Geometry & Section Split (`#turn` vs. `THE MARK`)
**Fixes:** `FS-002`, `FS-019`
- Build custom faceted diamond-ridge `BufferGeometry` directly from the ~110-point `CROSS_PATH` (zero self-intersecting bevels, planar/cylindrical UVs with zero checkerboard seams).
- Upgrade material to dark gunmetal/chrome `MeshPhysicalMaterial` (`metalness: 1.0`, `anisotropy`, brushed micro-scratch roughness/normal maps, subtle crimson side-bevel rim bounce).
- Move the animated cross + orbiting translucent `"FALSE SAINT"` text ring (baked after `document.fonts.ready`) + wispy red smoke into a dedicated `400×500` canvas inside `THE MARK` card (`#spread`).
- Re-engineer `#turn` (`320vh`) with clean horizontal cross transition matching `ref-05-turn.png` / `ref-08-turn-full.png`, plus either real drag-to-turn or remove `data-cur="Turn"`.
- **Gate:** Zero UV seam artifacts; `THE MARK` card animated smoothly; `#turn` cross renders gunmetal steel (not red plastic) synced to `0→22/22` word reveal.

### Phase 5 — Winged Saint 3D Reconstruction & Lineup Dissolve
**Fixes:** `FS-004`
- Decide asset path with stakeholder: (A) commissioned/authored clean `.glb` winged plaster saint bust (preferred for true 360° profile/back rotation), OR (B) documented clean multi-angle depth/silhouette reconstruction if external 3D asset production is out of scope.
- Separate neutral plaster albedo from directional lighting (eliminate baked-red double-lighting).
- Add dedicated emissive mask so `"pray louder"` burns hot white with horizontal crimson/white wing bloom streak over rich burgundy-black analog film grain.
- Reframe camera so left wing tip clears top viewport at `1440×900` and wings frame cleanly behind wordmark across mobile/tablet/desktop.
- Implement horizontal red scanline dissolve as the Saint transitions behind the Lineup header (`ref-09-lineup.png`).
- **Gate:** Unclipped Saint framing across all 8 viewports; hot-white `"pray louder"`; true side profile in Creed; high-contrast `#000` behind Lineup rows.

### Phase 6 — Editorial Typography Polish, PWA & Automated E2E Regression
**Fixes:** `FS-015`, `FS-016`, `FS-022`, `FS-024`, `FS-026`
- Apply explicit `font-family: 'I', sans-serif` on prose copy blocks (`.turn-cap`, `.hm-detail p`, `.pass-desc`, `.faq-a p`, `.fc p`).
- Unclip `.pass` spray ring, boost `.halftone-num` visibility, align timetable spray oval outside `LIVE`, verify Release 02 countdown timezone, add missing `site.webmanifest` PNG icons (or remove broken entries).
- Align Lineup heading (`1` line desktop), FAQ `+` placement/borders, Footer reveal style, timetable/menu preview crossfades.
- Add Playwright E2E + visual regression suite covering all 19 interaction states and all 8 viewports (`1440×900` → `375×812`).
- **Gate:** 100% green build + type-check + Playwright E2E suite + side-by-side Chromium sign-off.
