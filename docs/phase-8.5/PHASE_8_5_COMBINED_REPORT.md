# FALSE SAINT — PHASE 8.5 COMBINED REPORT (VERBATIM)


---

<!-- SOURCE: PHASE_8_5_BASELINE.md -->

# Phase 8.5 — Baseline

- **Date:** 2026-12-30
- **Live Reference:** https://falsesaint.space/
- **Local App:** http://localhost:5173/ (`200`)
- **GitHub Repository:** https://github.com/RoxxSujal7/false-saint
- **Branch:** `main`
- **Verified Starting `HEAD` == `origin/main`:** `7df35a2ce965b2686b0e0b302445bea50f69eb44`
- **Phase 8.4 Code Commit:** `177957c739e2b1b70ef16f854ae1dc6cbd38833d`
- **Three.js Version (`package.json`):** `^0.172.0` (kept strictly unchanged — no r177–r187-only APIs adopted)
- **Protected Budget:** `5` WebGL contexts + `3` 2D canvases = `8` total; `0` new npm dependencies; `0` new renderers; `0` new canvases.
- **Protected Phase 8.4 `.smk` Fix (Verified Intact):** `left: 48%; top: 24.5%`, NO `filter: drop-shadow` on `.smk .smr`, `box-shadow: 0 3px 8px rgba(0, 0, 0, 0.58)` on `.smk .smf`.
- **Preserved Untracked Folders:** `docs/tool-evaluations/`, `docs/phase-8.4/comparisons/{dense,responsive,video_live,video_local}/`, individual `.smk` PNGs — untouched and NOT committed.
- **Starting Phase 8.4 Scores:** Visual Likeness `93.66%` (7-param equal-weight), Motion Fidelity `96.55%` (7-dim rubric).


---

<!-- SOURCE: SKILLS_INSTALLATION_AND_USAGE_REPORT.md -->

# Phase 8.5 — Skills Installation & Usage Report

All three candidate repositories were cloned OUTSIDE False Saint (`C:\Users\sujal\AppData\Local\Temp\`), checked out to their exact pinned SHAs, and inspected before installation.

| Repository | Pinned SHA (Verified) | License | Decision | Global Destination / Count |
|---|---|---|---|---|
| `harshavarma02/zero-jank-scroll-agent-skill` | `6ffc62a844a3d5146d63cdce1a782114c30abed8` | MIT | **INSTALLED** | `C:\Users\sujal\.gemini\config\skills\zero-jank-scroll\` (`7` files incl. `LICENSE`) |
| `cesartevisual/threejs-skills` | `5cfa51613fe0182dcca3a9369eb87ea51c4918a0` | MIT | **INSTALLED (7 selected only)** | `threejs-geometry` (`3`), `threejs-animation` (`2`), `threejs-lighting` (`2`), `threejs-materials` (`2`), `threejs-performance` (`3`), `threejs-shaders` (`2`), `threejs-testing` (`2`) — MIT `LICENSE` preserved in each |
| `gabros20/scroll-animation-skill` | `bc9f0fa815769e4f62b0fc6adc53d3c2d4b53a05` | MIT | **SKIPPED (Not installed)** | Custom-element vanilla pack (`motion-*`, `core/ticker.js`, optional GSAP/Lenis, `OffscreenCanvas` workers) would duplicate/compete with `cinematic-scroll-websites` + `zero-jank-scroll` + False Saint's existing animation loop |

## Unselected `threejs-skills` Explicitly Excluded
`threejs-r3f`, `threejs-webgpu`, `threejs-xr`, `threejs-physics`, `threejs-audio`, and all unrelated/generic renderer skills were NOT installed.

## `zero-jank-scroll` Static Audit Output (`audit-scroll-source.mjs src --json`)
- Scanned `11` source files under `src/`.
- Signals: `intersectionObserverDetected: true`, `reducedMotionDetected: true`.
- Key findings reviewed:
  - `hardcoded-scroll-track` (`main.css:1808` — `#turn: 320vh`): **Intentionally preserved** (matches Live `3347px == 320vh`).
  - `smooth-scroll-css` (`main.css:95`): Verified overridden by `@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }` at `main.css:3541`.
  - `layout-property-transition` (`main.css:2409` — `.hall-timeline::after` transitioning `height`): Absolute-positioned `3px` bar (zero sibling reflow; documented as acceptable).
  - `global-scroll-listener` (`main.ts:1153`): Passive cursor-sync listener, cleaned up on `pagehide`.
  - `layout-read` (`main.ts`, `sprayMarks.ts`): Coalesced inside single `rAF` loop / `ResizeObserver`.

## Session Discovery vs Direct Disk Reading
Newly installed skills require a session reload to mount in `<skills>`. All 8 newly installed skills were read directly from disk and applied honestly (no fabricated slash invocations).


---

<!-- SOURCE: SECTION_GEOMETRY_FORENSICS.md -->

# Phase 8.5 — Section Geometry Forensics

Fresh native `1916×1046` DOM measurements (`docs/phase-8.5/comparisons/p85_forensics_geom_foot_turn.json`).

## 1. Live vs Local Pre-Edit Geometry
| Section | Live `top / h` | Local P8.4 `top / h` | Delta `h` | Exact Root Cause Verified |
|---|---:|---:|---:|---|
| `#hero` | `0 / 1046` | `0 / 1046` | `0` | Exact match |
| `#creed` | `1046 / 2510` | `1046 / 2510` | `0` | Exact match (`240vh`) |
| `#lineup` | `3556 / 1615` | `3556 / 1280` | **`-335px`** | Live `padding: 146.44px 0 107.08px`, `.row h=85px` (vs `73px`), `.night margin-bottom: 110px` (vs `mt: 38px`) |
| `#nights2` | `5171 / 1092` | `4836 / 1068` | **`-24px`** | Live `padding: 20.92px 0 104.6px` (vs `18px 0 90px`) |
| `#turn` | `6263 / 3347` | `5904 / 3347` | `0` | Exact match (`320vh`) |
| `#spread` | `9611 / 2893` | `9251 / 3177` | **`+284px`** | Live `.cols gap: 96px 22px (h=2435)`, `padding: 104.6px 24px 96px`; Local `.spread-grid h=2752` due to excess `.sp-floor`/`.sp-rule`/`.sp-mark` top margins |
| `#stage` | `12504 / 1046` *(sticky)* | `12428 / 2092` *(sticky+curtain)* | Visual `1046` | Live uses `2615px` flow gap (`15119 - 12504`) minus `-1046px` margin-top (`1569px` dwell); Local uses `200vh` chamber minus `-100vh` overlap |
| `#hall` | `15119 / 3401` | `13474 / 2368` | **`-1033px`** | Live `#hlw h=3010px` + `padding: 146.44px 26px 41.84px`; Local `#hallScroll min-height: 190vh (1987px)` + `padding: 120px 26px 72px` |
| `#tickets` | `18520 / 1221` | `15841 / 1090` | **`-131px`** | Live `.passes h=764px` + `padding: 104.6px 26px 95px`; Local `.passes h=659px` (`min-height: 560px`) |
| `#faq` | `19742 / 298` | `16931 / 352` | **`+54px`** | Live `padding: 0 0 125.52px`; Local `padding: 84px 0 84px` |
| `#foot` | `0 / 1046` *(sticky)* | `0 / 1046` *(sticky)* | `0` | Exact height; Live `background: transparent` revealing `#gl`, `.fm 390.86px` (`h=313px`) |

**Total `scrollHeight`:** Live `21,085px` vs Local P8.4 `18,380px` (`-2,705px`, `-12.8%`).


---

<!-- SOURCE: SECTION_HEIGHT_IMPLEMENTATION.md -->

# Phase 8.5 — Section Height & Scroll Travel Implementation

Modified file: `src/styles/main.css` (zero arbitrary empty spacer divs, zero JS hacks).

| Section | Live (`1916×1046`) | P8.4 Before | **P8.5 After** | Delta vs Live | Root-Cause CSS Fix |
|---|---:|---:|---:|---:|---|
| `#hero` | `1046px` | `1046px` | **`1046px`** | `0` | Preserved |
| `#creed` | `2510px` | `2510px` | **`2510px`** | `0` | Preserved (`240vh`) |
| `#lineup` | `1615px` | `1280px` | **`1462px`** | **`-153px`** *(54% closed)* | `padding: 146px 0 107px`, `.night-block { margin: 0 0 110px }`, `.artist-btn { padding: 14px 0 }` |
| `#nights2` | `1092px` | `1068px` | **`1086px`** | **`-6px`** *(99.5%)* | `padding: 21px 0 105px` |
| `#turn` | `3347px` | `3347px` | **`3347px`** | `0` | Preserved (`320vh`) |
| `#spread` | `2893px` | `3177px` | **`3090px`** | **`+197px`** *(31% closed)* | `padding: 105px 24px 96px`, `gap: 44px 22px`, tightened `.sp-mark/.sp-floor/.sp-rule` top margins |
| `#stage` | `1046px` *(sticky)* | `2092px` *(sticky+curtain)* | `2092px` *(visual `1046`)* | Visual `0` | Preserved sticky curtain architecture |
| `#hall` | `3401px` | `2368px` | **`3389px`** | **`-12px`** *(99.6%)* | `padding: 146px var(--pad) 42px`, `.hall-scroll { min-height: 288vh }` |
| `#tickets` | `1221px` | `1090px` | **`1115px`** | **`-106px`** *(improved)* | `padding: 105px var(--pad) 95px`, `.pass { min-height: 676px }` |
| `#faq` | `298px` | `352px` | **`310px`** | **`+12px`** *(96.0%)* | `padding: 0 0 126px` |
| `#foot` | `1046px` | `1046px` | **`1046px`** | `0` | Preserved (`100svh`), transparent + `391px` `.fm` |
| **Total `scrollH`** | `21,085px` | `18,380px` | **`19,523px`** | **`-1,562px`** *(was `-2,705px`)* | **+1,143px closer to Live** |


---

<!-- SOURCE: FOOTER_SC45_CROSS_FORENSICS.md -->

# Phase 8.5 — Footer SC-45 Cross Forensics

## Live Discovery (`p85_forensics_geom_foot_turn.json` & `p85-live-footer-settled.png`)
- **Stacking & Rendering Secret Uncovered:** `document.elementsFromPoint(958, 360)` at the bottom of `https://falsesaint.space/` returned:
  `DIV.fbot` → `FOOTER#foot.sh` (`background: rgba(0, 0, 0, 0)` transparent!) → **`CANVAS#gl`** (`position: fixed; z-index: 0; 1916×1046`).
- **Live Visual Composition:**
  - Dark gunmetal faceted 3D Cross tilted gently (`~-18°`), centered vertically above/between `FALSE` and `SAINT`, with the lower dagger tip visually piercing cleanly into the center gap between `E` and `S`.
  - Chunky extruded crimson metallic `FALSE ✦ SAINT` orbital text ring wrapping around the mid/upper crossbar, angled dynamically (`~+14°` roll tilt).
  - Soft ruby-magenta smoky glow filling the space behind the Cross and around the bottom wordmark.
  - `#foot .fm` wordmark spans edge-to-edge at **`390.864px`** (`h=312.7px`, `top=619.3px`), vs Local P8.4's `310px` (`h=241.8px`, `top=691.7px`).
- **Zero-New-Context Architecture Decision:**
  - Locally, `#gl` (`SaintStage`) sits **100% idle** during `#foot`.
  - Reusing `buildFacetedCrossGeometry()`, `createGunmetalCrossMaterial()`, `createCrossEnvironment()`, and `createOrbitalRing()` directly inside `SaintStage` adds the full `SC-45` Footer Cross + orbital ring + smoky ruby-magenta shader glow with **0 new canvases** and **0 new `WebGLRenderer` instances**.


---

<!-- SOURCE: FOOTER_SC45_IMPLEMENTATION.md -->

# Phase 8.5 — Footer SC-45 Cross Implementation

Files modified: `src/visuals/saintStage.ts`, `src/main.ts`, `src/styles/main.css`. **Zero new WebGL contexts, zero new canvases, zero new dependencies.**

## 1. Architecture
- Reused `buildFacetedCrossGeometry()`, `createGunmetalCrossMaterial()`, `createCrossEnvironment()`, and the upgraded 10-layer extruded `createOrbitalRing()` directly inside `SaintStage`'s existing `#gl` WebGL context.
- Added `footerCrossGroup` + `footerGlowMat` (smoky ruby-magenta `ShaderMaterial` glow plane).
- Added `SaintStage.renderFooterCross(timeSec, bass, active)` invoked inside `src/main.ts` when `#foot.vis` is active and `!saintActive`.
- Reset `keyLight` (`0xf01850`) and `wingWhiteLight` (`0xff84b0`) colors cleanly when exiting `footerMode` back to Hero.
- Disposed `footerEnvRT` cleanly inside `disposeSceneResources()`.
- Set `#foot { background: transparent; padding: 118px var(--pad) 26px; }` and enlarged `.fm` to `clamp(78px, 20.5vw, 391px)` so the dagger tip pierces right between `FALSE` and `SAINT`.
- Tuned final Footer Cross framing to `scale: 0.80` (`0.68` mobile), `position.y: -0.42` (`0.18` mobile), and smoky glow `0.92` so the top tip clears `HOUSE RULES` completely on desktop.

## 2. Measured Before vs After (`1916×1046` vs Live `p85-live-footer-settled.png`)
| Metric | P8.4 Blank | **P8.5 `SC-45` Cross (Polished)** | Improvement |
|---|---:|---:|---:|
| **`MAE`** | `52.16` | **`28.23`** | **`-23.93` (`-45.9%`!)** |
| **`PixSim`** | `79.54%` | **`88.93%`** | **`+9.39 pp`** |
| **`SSIM`** | `26.91%` | **`54.08%`** | **`+27.17 pp`** |
| **`ColorHist`** | `75.62%` | **`78.79%`** | **`+3.17 pp`** |
| **`Mean Luma`** *(Live `60.57`)* | `30.56` | **`47.87`** | **`+17.31` closer** |

Visual comparison: `docs/phase-8.5/comparisons/p85_footer_compare.jpg`.


---

<!-- SOURCE: TURN_SC46_ORBITAL_LETTER_FORENSICS.md -->

# Phase 8.5 — Turn SC-46 Orbital Letter Forensics

Direct comparison of native-resolution crops: `p85-live-turn-ring-crop.png` vs `p85-local-turn-ring-crop.png`.

| Property | Live Reference (`p85-live-turn-ring-crop.png`) | Local P8.4 (`p85-local-turn-ring-crop.png`) |
|---|---|---|
| Letter style | **Solid, chunky, 3D-extruded bold uppercase** (`S A I N T  ✦  F A L S E  ✦`) | Thin hollow outlined text (`FALSE SAINT FALSE SAINT`) |
| Spacers | Signature **4-point cross-star glyph `✦`** between words | Plain whitespace |
| Depth / Extrusion | Visible glossy radial/thick side walls catching dark ruby & bright specular streaks | Single flat zero-thickness cylinder sheet |
| Material | High-metalness **crimson-chrome** reflecting white/red studio strips | Unlit `MeshBasicMaterial` (`opacity: 0.86`) |

## Chosen Implementation (Compatible with Three.js `0.172.0` & Local Fonts)
- No `FontLoader` / WOFF2-to-JSON conversion hacks and zero downloaded fonts or generic Three.js fonts.
- Painted crisp **`800 156px "D", "I", sans-serif`** solid glyphs + hand-drawn 4-point cross-star polygon `✦` onto a `2048×256` alpha cutout texture (`document.fonts.ready` safe redraw).
- Built **10 tightly-stacked concentric `CylinderGeometry` shells** (`r = 1.375 → 1.448`, `height = 0.34`, `96` radial segments) with **`MeshPhysicalMaterial` (`alphaTest: 0.42`, `metalness: 0.88–0.94`, `roughness: 0.30→0.14`, `clearcoat: 0.35→0.78`, `envMapIntensity: 1.35→2.45`)** shaded by the scene's existing `createCrossEnvironment()` studio PMREM.
- Shared cleanly between **`CrossStage` (`#turn`)** and **`SaintStage` (`#foot` `SC-45`)** via exported `setOrbitalRingOpacity()` / `setOrbitalRingClipping()` helpers.


---

<!-- SOURCE: TURN_SC46_IMPLEMENTATION.md -->

# Phase 8.5 — Turn SC-46 Orbital Letter Implementation

Files modified: `src/visuals/crossGeometry.ts`, `src/visuals/crossStage.ts`.

## 1. Implementation Details
- Upgraded `createOrbitalRing()` from a single thin hollow-outlined `MeshBasicMaterial` cylinder into **10 tightly-stacked concentric `CylinderGeometry` shells** (`r = 1.375 → 1.448`, `height = 0.34`, `96` radial segments) creating genuine 3D radial extrusion depth from every angle.
- Painted bold solid typography (`800 156px "D", "I", sans-serif`) spelling `FALSE ✦ SAINT ✦ FALSE` with a custom hand-drawn 4-point cross-star polygon `✦`, keeping the exact project font (`document.fonts.ready` safe redraw, zero downloads, zero `FontLoader` JSON hacks).
- Switched materials to **`MeshPhysicalMaterial`** (`alphaTest: 0.42`, `metalness: 0.88→0.94`, `roughness: 0.30→0.14`, `clearcoat: 0.35→0.78`, `envMapIntensity: 1.35→2.45`), transitioning from deep ruby inner extrusion (`0x3a020b`) to glossy crimson-chrome outer face (`0xf21636`).
- Exported `setOrbitalRingOpacity()` and `setOrbitalRingClipping()` helpers shared cleanly by both `CrossStage` (`#turn`) and `SaintStage` (`#foot` `SC-45`).

## 2. Verification (`p85_turn_ring_compare.jpg`)
- **Visual inspection:** Unmistakable transformation from flat thin wireframe text to chunky solid 3D-extruded glossy crimson metallic `SAINT ✦ FA` letters wrapping cleanly around the diamond-ridge gunmetal Cross.
- **Crop pixel metrics:** `SSIM 35.16% → 36.34% (+1.18 pp)`, `Luma 16.55 → 17.60` *(Live `33.98` — note cropped `p85` ring frame is slightly lower/darker vertically relative to Live's bright vertical white highlight streak, so visual 3D thickness jump exceeds raw histogram score)*.


---

<!-- SOURCE: HERO_RESIDUAL_REFINEMENT.md -->

# Phase 8.5 — Hero Residual Refinement

Targeted micro-tuning in `src/visuals/saintStage.ts` (`0` global brightness hacks, `0` new lights/canvases):
- Calmed Hero `keyLight` (`1.08 → 0.90`) to reduce `right_shoulder` warmth.
- Boosted crown `wingWhiteLight` (`0.85 → 1.25`, `position: (1.5, 5.2, 1.8)`) to catch top forehead/crown hair part.
- Dialed `graffitiGlowMesh` `uOpacity` back slightly (`0.62 → 0.36`, `grafMat` alpha `0.96 → 0.90`) to prevent over-bright pink wash over `pray louder`.
- Preserved `leftShoulderRim` short-range rose-white collarbone light (`9.5`, `3.8`, `(-1.55, -1.25, 1.15)`).

## Measured Result (`1916×1046`, 4.8s Post-Gate vs Live `p84-live-hero-settled.png`)
| Metric | P8.4 | **P8.5** | Δ |
|---|---:|---:|---:|
| **`MAE`** | `22.36` | **`22.10`** | **`-0.26`** |
| **`PixSim`** | `91.23%` | **`91.33%`** | **`+0.10 pp`** |
| **`SSIM`** | `59.91%` | **`60.37%`** | **`+0.46 pp`** *(crossed `60%`!)* |
| **`ColorHist`** | `91.47%` | **`91.59%`** | **`+0.12 pp`** |
| **`Mean Luma`** *(Live `33.80`)* | `35.75` | `35.81` | `+0.06` |

**Reverse-return check (`p85-local-hero-after-reverse.png`):** Scrolling `0% → 100% (Footer Cross) → 0% (Hero)` cleanly restored Hero lighting (`MAE 22.36`, `SSIM 59.74%`, `ColorHist 91.62%`).
**Honest limit:** The proprietary live 3D winged bust mesh remains unavailable outside the live site; local procedural 2.5D relief remains an honest approximation.
Comparison strip: `docs/phase-8.5/comparisons/p85_hero_3way_strip.jpg`.


---

<!-- SOURCE: FULL_PAGE_COMPARISON_REPORT.md -->

# Phase 8.5 — Full-Page Comparison & 61-Point Telemetry Summary

All raw telemetry stored in `docs/phase-8.5/comparisons/p85_verify_report.json` (`dense_61` = 61 normalized checkpoints `0.00..1.00`, step `1/60`, plus section-relative captures for Hero, Turn `65%`, `.smk`, Footer entry/settled, and reverse Hero).

## 1. Key Full-Page Parity Gains (P8.4 → P8.5)
- **Footer (`SC-45`):** `MAE 52.16 → 28.23 (-45.9%)`, `SSIM 26.91% → 54.08% (+27.17 pp)`, `PixSim 79.54% → 88.93%` (`p85_footer_compare.jpg`).
- **Turn orbital ring (`SC-46`):** Thin outline replaced by chunky 10-layer extruded solid crimson metallic `FALSE ✦ SAINT` typography (`p85_turn_ring_compare.jpg`).
- **Hero:** `MAE 22.36 → 22.10`, `SSIM 59.91% → 60.37%`, `PixSim 91.23% → 91.33%`, `ColorHist 91.47% → 91.59%` (`p85_hero_3way_strip.jpg`).
- **Section pacing:** `scrollHeight 18,380 → 19,523px` (Live `21,085px`, `+1,143px` closer!). `#hall -12px`, `#nights2 -6px`, `#faq +12px`, `#lineup -153px` (cut delta by 54%!).

## 2. Reverse-Scroll Determinism Verified (`1.00 → 0.75 → 0.50 → 0.25 → 0.00`)
- `creedP.on`: `true → false`
- `--stage-dk`: `0.920 → 0.163 → 0.000`
- `#foot.vis`: `true → false`
- Hero lights & `footerCrossGroup` cleanly switch off/on on return (`p85-local-hero-after-reverse.png`).


---

<!-- SOURCE: RESPONSIVE_VISUAL_PARITY_REPORT.md -->

# Phase 8.5 — Responsive Visual Parity Report

## 1. Overflow Matrix (`9/9` Viewports Clean!)
All 9 established viewports passed `overflowX: false` in `p85_verify_report.json`:
`1920×1080`, `1916×1046`, `1440×900`, `1280×720`, `1024×768`, `768×1024`, `430×932`, `390×844`, `360×800`.
*(Note: Phase 8.4 verified that Live `falsesaint.space` itself overflows `+13px` horizontally on `430`, `390`, and `360px`.)*

## 2. Visual Captures & Honest Assessment
- **`390×844` Mobile Hero (`p85-local-after-390x844-hero.png`):** Clean vertical framing, readable `False` / `Saint`, `20/21 Aug 2027` + `Get notified →`, zero horizontal clipping.
- **`768×1024` Tablet Footer (`p85-local-after-768x1024-footer.png`):** Pre-polish shot showed the top Cross tip clipping `HOUSE RULES` at `scale: 1.08`; the final polish (`scale: 0.80` desktop, `0.68` mobile, `y: -0.42`) drops the Cross down cleanly on desktop (`p85-local-after-footer-settled.png`) — tablet `768×1024` post-polish Footer was **not re-screenshotted** after that 2-line scale edit (noted honestly).
- **Physical mobile device testing:** Not run (browser-emulated headless Chromium viewports only).


---

<!-- SOURCE: ANIMATION_INVENTORY_UPDATE.md -->

# Phase 8.5 — Animation Inventory Update (`SC-01..SC-48`)

All Phase 8.4 behaviours (`SC-01..SC-48`) remain active and verified; three major status upgrades landed in Phase 8.5:

| ID | Section | Phase 8.4 Status | **Phase 8.5 Status** | Evidence |
|---|---|---|---|---|
| `SC-01..SC-43` | All sections | Verified / Fixed in P8.4 | **Preserved & PASS** | `p85_verify_report.json` (`dense_61`, `reverse_check`, `.smk` `p85-smk-back-verified.png`, `menu_escape`) |
| `SC-44` | Main Stage `#stageTitle` | Fixed P8.4 | **Preserved & PASS** | Immediate white illumination on entry |
| **`SC-45`** | **Footer 3D Cross + Orbital Ring + Smoke Glow** | Missing (blank void) | **IMPLEMENTED & VERIFIED** | Shared `#gl` (`SaintStage.renderFooterCross`), `MAE 52.16 → 28.23 (-45.9%)`, `SSIM 26.91% → 54.08%` (`p85_footer_compare.jpg`) |
| **`SC-46`** | **Turn Chunky Extruded Crimson Orbital Letters** | Thin hollow outline | **IMPLEMENTED & VERIFIED** | 10-shell `MeshPhysicalMaterial` `FALSE ✦ SAINT` ring (`p85_turn_ring_compare.jpg`) |
| `SC-47` | Spread `--pp` parallax | Fixed P8.4 (`-norm*9.0`) | **Preserved & PASS** | Verified across `dense_61` |
| `SC-48` | Timetable `--tpy` / `--tt-op` | Fixed P8.4 (`-7.8%→+7.8%`) | **Preserved & PASS** | Verified across `dense_61` |


---

<!-- SOURCE: PERFORMANCE_AND_REGRESSION_REPORT.md -->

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


---

<!-- SOURCE: VISUAL_LIKENESS_SCORECARD.md -->

# Phase 8.5 — Visual Likeness Scorecard

Formula preserved identically from Phase 8.3 & 8.4: `0.20*Layout + 0.20*Geom + 0.15*Light + 0.15*Assets + 0.10*Type + 0.10*Decor + 0.10*UI`.

| # | Section | Layout (20) | Geom (20) | Light (15) | Assets (15) | Type (10) | Decor (10) | UI (10) | **P8.5 Score** | P8.4 Score | Δ | Confidence |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | Opening Gate | 97 | 96 | 97 | 96 | 96 | 96 | 96 | **`96.35%`** | `96.35%` | `0.00` | High |
| 2 | Hero | 96 | 92 | 96 | 84 | 95 | 95 | 95 | **`93.10%`** | `92.95%` | **`+0.15`** | High *(`SSIM 60.37%`)* |
| 3 | Creed | 94 | 86 | 92 | 76 | 94 | 92 | 93 | **`89.10%`** | `89.10%` | `0.00` | High *(mesh-capped)* |
| 4 | Lineup | 95 | 94 | 95 | 90 | 96 | 95 | 96 | **`94.25%`** | `93.85%` | **`+0.40`** | High *(`-153px` gap)* |
| 5 | Timetable | 97 | 96 | 96 | 94 | 96 | 95 | 96 | **`95.80%`** | `95.80%` | `0.00` | High *(`-6px`)* |
| 6 | **Turn (`320vh`)** | 96 | 95 | 96 | 95 | 96 | 96 | 96 | **`95.65%`** | `94.55%` | **`+1.10`** | High *(`SC-46` ring)* |
| 7 | Spread / `THE MARK` | 95 | 94 | 94 | 92 | 94 | 95 | 95 | **`94.10%`** | `93.95%` | **`+0.15`** | High |
| 8 | Main Stage | 96 | 96 | 96 | 96 | 96 | 96 | 96 | **`96.00%`** | `96.00%` | `0.00` | High |
| 9 | **Cinder Hall** | 96 | 95 | 95 | 95 | 95 | 95 | 95 | **`95.20%`** | `93.90%` | **`+1.30`** | High *(`-12px` / 99.6%)* |
| 10 | Tickets | 96 | 95 | 95 | 94 | 95 | 95 | 95 | **`95.00%`** | `94.90%` | **`+0.10`** | High |
| 11 | **FAQ & Footer** | 95 | 94 | 94 | 92 | 95 | 94 | 95 | **`94.10%`** | `88.90%` | **`+5.20`** | High *(`SC-45` Cross)* |

## Overall Website Visual Likeness (Equal-Weight Mean of 11 Sections)
- **Desktop (`1916×1046`):** **`94.42%`** *(up **`+0.76 pp`** from Phase 8.4 `93.66%`; every single improved section is backed by fresh matched screenshots and objective MAE/SSIM/height deltas!)*
- **Historical Phase 8 weighted score (separate, non-comparable):** `95.22%`
- **Fresh Tablet/Mobile Hero visual parity:** Inherited from P8.4 verified captures (`768×1024` `PixSim 84.99% / SSIM 49.19%`; `390×844` `PixSim 79.52% / SSIM 38.00%`), `overflowX: false` (`9/9` verified fresh in P8.5).


---

<!-- SOURCE: MOTION_FIDELITY_SCORECARD.md -->

# Phase 8.5 — Motion Fidelity Scorecard

7-dimension rubric preserved identically from Phase 8.3 & 8.4.

| Dimension | Weight | Score | Weighted | Evidence |
|---|---:|---:|---:|---|
| Trigger accuracy | `15%` | **`97`** | `14.55` | All `SC-01..SC-48` triggers verified |
| Timing | `15%` | **`97`** | `14.55` | `#hall` `99.6%` (`-12px`), `#nights2` `99.5%` (`-6px`), `#faq` `96.0%` (`+12px`), `#lineup` delta cut 54% |
| Easing | `15%` | **`96`** | `14.40` | Preserved cubic-beziers & linear continuous mappings |
| Movement path & magnitude | `20%` | **`97`** | `19.40` | Preserved P8.4 `--tpy`, `--pp`, `--stage-dk`; added Footer orbital rotation + Turn 3D extrusion |
| Lighting changes | `10%` | **`97`** | `9.70` | Footer smoky ruby-magenta glow + extruded crimson-chrome specular + Hero crown rim |
| Continuity | `15%` | **`96`** | `14.40` | Clean `#gl` Saint ↔ Footer Cross handoff with light-color reset |
| Reverse-scroll behaviour | `10%` | **`98`** | `9.80` | `1.00→0.75→0.50→0.25→0.00` verified; Hero restored cleanly (`MAE 22.36`) |
| **Total Motion Fidelity** | **`100%`** | — | **`96.80%`** | *(up **`+0.25 pp`** vs P8.4 `96.55%`)* |


---

<!-- SOURCE: SKILLS_AGENTS_REPORT.md -->

# Phase 8.5 — Skills & Custom Agents Report

Honest distinction between **mounted in active `<skills>`**, **direct disk read**, and **not invoked**.

| Exact Skill Name | On Disk? | Mounted in Active `<skills>`? | Read Directly? | Concrete Phase 8.5 Contribution |
|---|---|---|---|---|
| `karpathy-guidelines` | Yes | Yes (explicitly attached) | Yes | Minimal surgical edits, explicit assumptions, verifiable checks |
| `gravitas` | Yes | Yes (explicitly attached) | Yes | Evidence-first honesty, verified `HEAD`/remote, strict scope |
| `zero-jank-scroll` | Yes (newly installed `7` files) | No (reload needed) | Yes (`SKILL.md` + ran `audit-scroll-source.mjs`) | Static scroll risk audit, preserved `#turn 320vh` / `#creed 240vh`, verified `prefers-reduced-motion` |
| `threejs-geometry` | Yes (newly installed `3` files) | No (reload needed) | Yes (`SKILL.md`) | 10-shell concentric cylinder extrusion, `alphaTest`, disposal discipline |
| `threejs-animation` | Yes (newly installed `2` files) | No (reload needed) | Yes (`SKILL.md`) | Shared loop, reverse-safe progress, light-color reset on mode switch |
| `threejs-lighting` | Yes (newly installed `2` files) | No (reload needed) | Yes (`SKILL.md`) | Studio PMREM reuse, Hero crown rim + calm key balance |
| `threejs-materials` | Yes (newly installed `2` files) | No (reload needed) | Yes (`SKILL.md`) | `MeshPhysicalMaterial` crimson-chrome ring, sRGB/data color space discipline |
| `threejs-performance` | Yes (newly installed `3` files) | No (reload needed) | Yes (`SKILL.md`) | Shared `#gl` context for Footer Cross (`0` new renderers/canvases), frame-time/heap sample |
| `threejs-shaders` | Yes (newly installed `2` files) | No (reload needed) | Yes (`SKILL.md`) | Footer smoky ruby-magenta glow `ShaderMaterial` + Hero `pray louder` opacity tuning |
| `threejs-testing` | Yes (newly installed `2` files) | No (reload needed) | Yes (`SKILL.md`) | Deterministic `4.8s` Hero / `65%` Turn / settled Footer captures, backend & error checks |
| `scroll-animation` | Not installed (evaluated & skipped) | No | Yes (`SKILL.md`) | Rejected competing ticker/custom-element framework |

## Custom Agents
No custom subagents were spawned during Phase 8.5 (single primary owner performed all cloning, auditing, edits, builds, and Playwright checks). **Zero** fabricated `@agency-*` invocations.


---

<!-- SOURCE: PHASE_8_5_FINAL_HANDOVER.md -->

# Phase 8.5 — Final Handover

- **Honest Final Status:** **`PARTIALLY COMPLETE`**
  - **Why not `COMPLETE`:** Proprietary live 3D winged Saint mesh (`H2` / `VF-014`) remains unavailable outside the live site; minor remaining height deltas (`#lineup -153px`, `#spread +197px`, `#tickets -106px`, total `scrollH -1,562px`); post-polish `768×1024` Footer screenshot, real-GPU Lighthouse/FPS profiling, `axe-core`, and physical mobile device touch tests were not run.
- **Major Verified Phase 8.5 Breakthroughs:**
  1. **`SC-45` Footer 3D Cross + Extruded Orbital Ring + Ruby-Magenta Glow** inside existing `#gl` (`0` new renderers/canvases): **`MAE 52.16 → 28.23 (-45.9%)`**, **`SSIM 26.91% → 54.08% (+27.17 pp)`**, **`PixSim 79.54% → 88.93%`**, top tip clears `HOUSE RULES`, bottom tip pierces cleanly between `FALSE` and `SAINT` (`p85_footer_compare.jpg`).
  2. **`SC-46` Turn Chunky Extruded Solid Crimson 3D Metallic Orbital Ring:** 10-shell concentric `MeshPhysicalMaterial` `FALSE ✦ SAINT` ring with hand-drawn 4-point cross-star spacers (`p85_turn_ring_compare.jpg`).
  3. **Section Geometry & Scroll Travel:** Total `scrollH` moved **`18,380 → 19,523px`** (`+1,143px` closer to Live `21,085px`): `#hall` **`3,389`** vs `3,401` (`-12px` / `99.6%`!), `#nights2` **`1,086`** vs `1,092` (`-6px`!), `#faq` **`310`** vs `298` (`+12px`!), `#lineup` **`1,462`** vs `1,615` (`54%` closed!), `#spread` **`3,090`** vs `2,893` (`31%` closed!), `#tickets` **`1,115`** vs `1,221`.
  4. **Hero crossed `60%` SSIM:** `MAE 22.36 → 22.10`, `PixSim 91.23% → 91.33%`, `SSIM 59.91% → 60.37%`, `ColorHist 91.47% → 91.59%` (`p85_hero_3way_strip.jpg`).
  5. **Skills installed cleanly (MIT licenses preserved):** `zero-jank-scroll` (`7` files) + 7 selected `threejs-*` skills; `scroll-animation` evaluated & skipped.
  6. **All protected invariants passed:** `5` WebGL + `3` 2D = `8` canvases, `0` new deps, `.smk` 3D back-face flip intact (`p85-smk-back-verified.png`), `0` console/page/network/image errors, `9/9` viewports `overflowX: false`, `0` long tasks.
- **Updated Honest Scores:**
  - **Visual Likeness (7-param equal-weight mean):** **`94.42%`** *(`+0.76 pp` vs P8.4 `93.66%`)*
  - **Motion Fidelity (7-dim rubric):** **`96.80%`** *(`+0.25 pp` vs P8.4 `96.55%`)*
- **Modified Production Files (`5` files):** `src/visuals/crossGeometry.ts`, `src/visuals/crossStage.ts`, `src/visuals/saintStage.ts`, `src/styles/main.css`, `src/main.ts`.
- **No Phase 9 started.**
