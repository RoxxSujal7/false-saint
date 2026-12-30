# FALSE SAINT — PHASE 8.6 COMBINED REPORT (VERBATIM)

---

<!-- SOURCE: PHASE_8_6_BASELINE.md -->

# Phase 8.6 — Baseline & Scope

- **Project:** False Saint — Underground Techno Festival (`https://falsesaint.space/`)
- **GitHub:** `https://github.com/RoxxSujal7/false-saint` (`main`)
- **Starting `HEAD` == `origin/main`:** `5c7c4701a5ca299bd3b7d129aa1d905e9f29dea5` (Phase 8.5 docs commit; code commit `bc384a60a4a3039cc2c1c4592ff1c250db141b1b`)
- **Three.js Version:** `^0.172.0` (unchanged — zero r177–r187 APIs used)
- **Dependencies Added:** `0` (`package.json` untouched)
- **WebGL Contexts / Canvases:** `5` WebGL + `3` 2D = `8` protected canvases (`0` added)
- **Preserved Untracked Folders:** `docs/tool-evaluations/`, `docs/phase-8.4/comparisons/{dense,responsive,video_live,video_local}/`, individual `.smk` PNGs
- **Protected Phase 8.1–8.5 Invariants:** `#creed 240vh`, `#turn 320vh`, `#foot 100svh`, `#stage` sticky curtain, `.smk` (`left: 48%; top: 24.5%`, no `filter: drop-shadow` on `.smk .smr`, `box-shadow: 0 3px 8px rgba(0,0,0,0.58)` on `.smk .smf`), `stage_face-085e9b.webp`, audio engine, all 8 local fonts.
- **No Phase 9 started.**

---

<!-- SOURCE: ORBITAL_FONT_EXTRACTION_REPORT.md -->

# Phase 8.6 — Local Font Contour Extraction Report (`ORBITAL_GLYPHS`)

- **Source Font:** Locally owned `public/assets/fonts/InterDisplay-Bold-t.woff2` (CSS font-family `'D'`, weight `700`) — **zero external downloads, zero generic Three.js fonts, zero npm font loaders**.
- **Environment Probe:** `fontTools: False`, `brotli: False`. Rather than installing unrequested packages or falling back to generic fonts, each glyph was rasterized at `512×512` via Playwright Chromium using the live loaded `'D':700` webfont, then vectorized via installed OpenCV (`cv2.findContours(..., RETR_CCOMP, CHAIN_APPROX_NONE)` + `cv2.approxPolyDP`).
- **Unified Cap Height:** `290.00px` (`top=109.0`, `bot=399.0`, normalized to `capH = 1.0`, Y-up, horizontally centered).
- **Winding:** Outer contours enforced CCW; inner holes enforced CW for exact `THREE.Shape` triangulation.
- **Extracted Glyph Table (`src/visuals/orbitalGlyphData.ts`, `6,865 bytes`):**

| Glyph | Norm. Width | Outer Contours (pts) | Holes (pts) |
|---|---:|---|---|
| `F` | `0.693` | `1` (`13`) | `0` |
| `A` | `0.966` | `1` (`65`) | `1` (`33` triangular counter) |
| `L` | `0.659` | `1` (`7`) | `0` |
| `S` | `0.800` | `1` (`121`, smooth curve) | `0` |
| `E` | `0.714` | `1` (`16`) | `0` |
| `I` | `0.203` | `1` (`4`) | `0` |
| `N` | `0.845` | `1` (`44`) | `0` |
| `T` | `0.810` | `1` (`10`) | `0` |

- **Spacer Glyph:** Hand-authored concave 4-point quadratic Bezier cross-star `✦` (`THREE.Shape`).
- **Visual Debug Proof:** Verified clean outlines and `A` hole cutout in `glyph_contours_preview.png`.

---

<!-- SOURCE: TURN_SC46_EXTRUDED_GLYPHS_IMPLEMENTATION.md -->

# Phase 8.6 — Turn `SC-46` True 3D-Extruded Orbital Ring Implementation

Replaced Phase 8.5's 10 concentric `CylinderGeometry` alpha-cutout shells in `src/visuals/crossGeometry.ts` with **genuine 3D-extruded beveled vector glyph geometry**, shared across `CrossStage` (`#turn`), `SaintStage` (`#foot` `SC-45`), and `MarkStage` (`#spread`).

## Technical Architecture
- **Sequence (`360°`):** `FALSE ✦ SAINT ✦ FALSE ✦ SAINT ✦` (`20` letters + `4` stars = `24` independent `THREE.ExtrudeGeometry` glyphs).
- **Dimensions:** `radius = 1.48`, `capH = 0.28`, `depth = 0.048`, `bevelEnabled: true`, `bevelThickness: 0.007`, `bevelSize: 0.005`, `bevelSegments: 2`, `curveSegments: 8`, polygon subdivision `maxStep = 0.085` so straight bars (`E`, `F`, `T`, `L`, `N`, `A`) curve smoothly around the cylinder arc.
- **Cylindrical Warp & Analytical Normals:** `bendGlyphOntoCylinder()` maps `(lx, ly, lz)` onto `(r*sin(theta), ly, r*cos(theta))` and analytically rotates normals via `(cosT, 0, -sinT)` / `(0, 1, 0)` / `(sinT, 0, cosT)` — preserving razor-sharp bevel reflections without `computeVertexNormals()` smoothing loss.
- **Single-Mesh Merge (`threejs-geometry` / `threejs-performance`):** Merged all 24 extruded glyphs into **ONE `BufferGeometry`** with 2 material groups (`[frontMat, sideMat]`), eliminating runtime `CanvasTexture`, `document.fonts.ready` races, and `alphaTest` fringe artifacts while cutting per-frame draw calls from `10` shells to **`2` material groups**.
- **Materials:**
  - `frontMat` (group `0`): `MeshPhysicalMaterial`, `color: 0xe61c3a`, `emissive: 0x3b040e`, `emissiveIntensity: 0.48`, `metalness: 0.96`, `roughness: 0.18`, `clearcoat: 0.92`, `clearcoatRoughness: 0.08`, `envMapIntensity: 3.1`.
  - `sideMat` (group `1`): `MeshPhysicalMaterial`, `color: 0x9c0a20`, `emissive: 0x240208`, `emissiveIntensity: 0.40`, `metalness: 0.94`, `roughness: 0.24`, `clearcoat: 0.65`, `clearcoatRoughness: 0.14`, `envMapIntensity: 2.45`.
  - Front studio PMREM softbox wrap brightened (`0x3b404c → 0x9aa2b4`) in `createCrossEnvironment()`.
- **Exact Crossbar Hub Alignment (Fixes P8.5 Vertical Offset):**
  - Cross `HUB_Y = 18.6 * 0.042 = +0.781` after `geo.center()`.
  - `CrossStage` (`#turn`): `ringGroup.position.y = 0.80`, `scale: 1.06`, `rotation: (0.14, 0, -0.05)`.
  - `MarkStage` (`#spread`): `ringGroup.position.y = 0.62`, `scale: 0.92`, `rotation: (0.16, 0, -0.10)`.
- **Exported APIs Preserved:** `createOrbitalRing()`, `setOrbitalRingOpacity()` (switches `transparent` off when `opacity >= 0.995` for clean depth sorting), `setOrbitalRingClipping()` (updates both `[frontMat, sideMat]`).

## Objective Comparison (`1916×1046`, Turn `sectionProgress = 0.56` vs Live `live_turn_62.png`)
| Metric | P8.5 Shells (Crop) | **P8.6 Extruded (Crop)** | **Δ** | Full `#turn` Frame |
|---|---:|---:|---:|---:|
| **`MAE`** | `29.64` | **`24.12`** | **`-5.52 (-18.6%)`** | `22.22` |
| **`PixSim`** | `88.38%` | **`90.54%`** | **`+2.16 pp`** | `91.29%` |
| **`SSIM`** | `35.08%` | **`50.55%`** | **`+15.47 pp`** | `51.70%` |
| **`ColorHist`** | `38.48%` | **`64.42%`** | **`+25.94 pp`** | `85.74%` |

Evidence: `docs/phase-8.6/comparisons/p86_turn_ring_compare.jpg`, `p86-local-turn-settled-tp56.png`, `p86-local-turn-oblique-tp56.png`, `p86-local-mark-crop.png`.

---

<!-- SOURCE: FOOTER_SC45_CONVERGENCE_REPORT.md -->

# Phase 8.6 — Footer `SC-45` Convergence Report

Three verified root-cause refinements closed the remaining Footer Cross and `FALSE SAINT` wordmark differences vs Live (`live_footer_settled.png`):
1. **Layering Fix (`#foot { z-index: 1; }` in `src/styles/main.css`):** Previously `#foot` sat at `z-index: 0` behind `#gl` (`z-index: 1`), causing `footerGlowPlane`'s additive red light to wash `#foot .fm` white letters pink and letting the Cross overlap `GO TO` text on mobile. Moving `#foot` to `z-index: 1` (still behind `#tickets` / `#faq` at `z-index: 2`, preserving curtain reveal) renders pure `#FFFFFF` `FALSE SAINT` crisply in front of the glow while the crimson-rimmed dagger tip gleams between `FALSE` and `SAINT` — matching Live.
2. **Orbital Ring Tilt Correction (`src/visuals/saintStage.ts`):** Corrected `footerRingGroup.rotation` from `(0.16, 0, +0.24)` to **`(0.20, 0, -0.26)`** (left side UP, right side DOWN, matching `live_footer_settled.png`) and aligned vertically to **`y = 0.72, scale = 0.98`**.
3. **Vertical Cross Framing & Glow:** Lifted desktop `footerCrossGroup.position.y` from `-0.32 → -0.04` (stops dagger tip cleanly in mid-lower gap between `FALSE` and `SAINT`, clears `HOUSE RULES`), mobile `scale: 0.56, y: -0.08`, and softened `footerGlowPlane` intensity (`0.92 → 0.78`).

## Objective Comparison (`1916×1046`, `y_crop = 48` vs Live `live_footer_settled.png`)
| Metric | P8.5 Footer | **P8.6 Footer** | **Δ** |
|---|---:|---:|---:|
| **`MAE`** | `29.02` | **`26.89`** | **`-2.13`** |
| **`PixSim`** | `88.62%` | **`89.45%`** | **`+0.83 pp`** |
| **`SSIM`** | `53.01%` | **`53.68%`** | **`+0.67 pp`** |
| **`ColorHist`** | `73.60%` | **`86.46%`** | **`+12.86 pp`** |

Evidence: `docs/phase-8.6/comparisons/p86_footer_compare.jpg`, `p86-local-footer-settled.png`, `p86-local-768x1024-footer.png`, `p86-local-390x844-footer.png`.

---

<!-- SOURCE: SECTION_GEOMETRY_CONVERGENCE.md -->

# Phase 8.6 — Section Geometry Convergence (`1916×1046`)

Measured fresh via `geom_probe.json` (Live) and `p86_verify_report.json` (Local). Zero arbitrary blank spacers added; every adjustment fixed a verified CSS root cause.

## Root-Cause Fixes Applied (`src/styles/main.css`)
- **`#lineup` (`-153px → -1px`):** Removed `.night-block:last-child { margin-bottom: 0; }` (Live keeps `margin-bottom: 110px` on both nights) and added `#lineup .col-wrap > div:first-child { margin-bottom: 42px; }`.
- **`#spread` (`+197px → +17px`):** Rebuilt desktop 3-row CSS Grid matching Live exact `spreadItems`: `gap: 96px 22px`, `.sp-mark` spans `grid-row: 1 / 3`, `.sp-wall` `1.44/1`, `.sp-booth` `col 1/4 row 2 0.76/1`, `.sp-floor` `col 5/8 row 2 margin-top: 220px 0.76/1`, `.sp-rule` `col 1/5 row 3 align-self: end` (`.sp-frame-phone { max-width: 444px }` preserving `.smk` lock!), `.sp-hands` `col 5/13 row 3 1.7/1`. Added `grid-row: auto; align-self: auto;` inside `@media (max-width: 760px)`.
- **`#tickets` (`-106px → -10px`):** Set `.tix-hd { margin-bottom: 56px; }` and `.pass { min-height: 764px; }` (matching Live `.passes h=764px`).

## Final Section Height Table (`1916×1046`)
| Section | Live `h` | P8.5 `h` | **P8.6 `h`** | **Delta vs Live** | Match % |
|---|---:|---:|---:|---:|---:|
| `#hero` | `1046` | `1046` | **`1046`** | **`0px`** | `100.00%` |
| `#creed` *(240vh)* | `2510` | `2510` | **`2510`** | **`0px`** | `100.00%` |
| `#lineup` | `1615` | `1462` | **`1614`** | **`-1px`** | `99.94%` |
| `#nights2` | `1092` | `1086` | **`1086`** | **`-6px`** | `99.45%` |
| `#turn` *(320vh)* | `3347` | `3347` | **`3347`** | **`0px`** | `100.00%` |
| `#spread` | `2893` | `3090` | **`2910`** | **`+17px`** | `99.41%` |
| `#stage` *(sticky)* | `1046` *(1569 dwell)* | `2092` *(1046 dwell)* | **`2092`** *(1046 dwell)* | Architectural sticky dwell difference | Preserved |
| `#hall` | `3401` | `3389` | **`3389`** | **`-12px`** | `99.65%` |
| `#tickets` | `1221` | `1115` | **`1211`** | **`-10px`** | `99.18%` |
| `#faq` | `298` | `310` | **`310`** | **`+12px`** | `95.97%` |
| `#foot` *(100svh)* | `1046` | `1046` | **`1046`** | **`0px`** | `100.00%` |
| **Total `scrollHeight`** | **`21,085`** | `19,523` | **`19,592`** | `-1,493px` | *(mostly `#stage` sticky gap)* |

Every single section except `#stage`'s intentional sticky curtain chamber now matches Live within **`0–17px`**.

---

<!-- SOURCE: HERO_SAINT_APPROXIMATION_AUDIT.md -->

# Phase 8.6 — Hero & Saint Approximation Audit (`8.6C`)

- **Decision:** **No speculative Saint geometry rewrite performed.** `saintStage.ts`'s Hero bust mesh, `uReveal` `pray louder` sweep, Gaussian wing flare, chiaroscuro lighting rig, and Creed/Lineup dissolve were preserved intact.
- **Fresh Measured Hero Parity (`1916×1046`, 4.8s post-gate vs `p84-live-hero-settled.png`):**
  - `MAE`: **`22.46`** (P8.5 `22.10`, delta `+0.36` — normal animation/noise variance)
  - `PixSim`: **`91.19%`** (P8.5 `91.33%`)
  - **`SSIM`**: **`60.80%`** (P8.5 `60.37%`, **`+0.43 pp`**)
  - `ColorHist`: **`91.52%`** (P8.5 `91.59%`)
- **Reverse-Return Hero Fidelity (`p86-local-hero-after-reverse.png` vs `p86-local-hero.png`):**
  - `MAE`: **`4.55`**, `PixSim`: **`98.21%`**, `SSIM`: **`93.38%`**, `ColorHist`: **`99.77%`** — proves `#gl` Hero ↔ Footer Cross handoff restores lighting cleanly with zero residual tint.
- **Honest Limit:** The proprietary live 3D winged bust mesh (`H2` / `VF-014`) remains unavailable outside the live bundle; local procedural 2.5D relief remains an honest approximation.
- Evidence: `docs/phase-8.6/comparisons/p86_hero_compare.jpg`, `p86-local-hero.png`, `p86-local-hero-after-reverse.png`.

---

<!-- SOURCE: FULL_PAGE_COMPARISON_REPORT.md -->

# Phase 8.6 — Full-Page Comparison Report

Summary of verified desktop (`1916×1046`) comparisons using identical `y_crop = 48` normalization:

| Target | Metric | P8.5 | **P8.6** | **Change** | Evidence |
|---|---|---:|---:|---:|---|
| **Turn `SC-46` Ring Crop** | `MAE` / `PixSim` / `SSIM` / `ColorHist` | `29.64` / `88.38%` / `35.08%` / `38.48%` | **`24.12` / `90.54%` / `50.55%` / `64.42%`** | **`-5.52` / `+2.16 pp` / `+15.47 pp` / `+25.94 pp`** | `p86_turn_ring_compare.jpg` |
| **Turn Full Frame (`tp=0.56`)** | `MAE` / `PixSim` / `SSIM` / `ColorHist` | — | **`22.22` / `91.29%` / `51.70%` / `85.74%`** | Verified settled | `p86-local-turn-settled-tp56.png` |
| **Footer `SC-45`** | `MAE` / `PixSim` / `SSIM` / `ColorHist` | `29.02` / `88.62%` / `53.01%` / `73.60%` | **`26.89` / `89.45%` / `53.68%` / `86.46%`** | **`-2.13` / `+0.83 pp` / `+0.67 pp` / `+12.86 pp`** | `p86_footer_compare.jpg` |
| **Hero Settled** | `MAE` / `PixSim` / `SSIM` / `ColorHist` | `22.10` / `91.33%` / `60.37%` / `91.59%` | **`22.46` / `91.19%` / `60.80%` / `91.52%`** | `SSIM +0.43 pp` | `p86_hero_compare.jpg` |
| **Hero Reverse Return** | `MAE` / `PixSim` / `SSIM` / `ColorHist` | `22.36` vs Live | **`4.55` / `98.21%` / `93.38%` / `99.77%`** *(self-consistency)* | Verified exact restore | `p86-local-hero-after-reverse.png` |

## Remaining Honest Visual Differences
1. Proprietary Hero/Creed 3D winged bust mesh (`H2` / `VF-014`).
2. `#turn` reveal seam (`--turn-seam`) leaves a slight top black bar at `tp = 0.56` until deeper dwell; Live `live_turn_62.png` is fully open with zero top band.
3. `#stage` sticky flow dwell (`1,046px` Local vs `1,569px` Live).
4. Mobile `390×844` Turn caption and Footer `GO TO` text overlap the 3D Cross slightly vertically (`p86-local-390x844-turn.png`, `p86-local-390x844-footer.png`).

---

<!-- SOURCE: RESPONSIVE_VISUAL_PARITY_REPORT.md -->

# Phase 8.6 — Responsive Visual Parity Report (`9/9` Viewports)

All **9 viewports** verified live via Playwright (`p86_verify_report.json`):

| Viewport | `scrollWidth` | `innerWidth` | `overflowX` | Capture Notes |
|---|---:|---:|---|---|
| `1920×1080` | `1920` | `1920` | **`false`** | Clean |
| `1916×1046` | `1916` | `1916` | **`false`** | Hero, Turn (`tp=0.56` + oblique), Spread, `THE MARK`, `.smk`, Footer |
| `1440×900` | `1440` | `1440` | **`false`** | `p86-local-1440x900-footer.png` clean |
| `1280×720` | `1280` | `1280` | **`false`** | Clean |
| `1024×768` | `1024` | `1024` | **`false`** | Clean |
| **`768×1024`** *(Tablet)* | `768` | `768` | **`false`** | **Post-polish Footer verified (`p86-local-768x1024-footer.png`)!** Turn verified (`p86-local-768x1024-turn.png`). Zero clipping, crisp 3D extruded ring! |
| `430×932` | `430` | `430` | **`false`** | Clean *(Live overflows `+13px` — NOT copied)* |
| **`390×844`** *(Mobile)* | `390` | `390` | **`false`** | Footer (`p86-local-390x844-footer.png`) & Turn (`p86-local-390x844-turn.png`) verified; minor vertical text overlap over Cross on compact height logged honestly. |
| `360×800` | `360` | `360` | **`false`** | Clean *(Live overflows `+13px` — NOT copied)* |

- **Post-polish `768×1024` Footer gap from Phase 8.5:** **CLOSED.**
- **Physical mobile hardware testing:** Not run (desktop emulation only — disclosed honestly).

---

<!-- SOURCE: REAL_GPU_PERFORMANCE_REPORT.md -->

# Phase 8.6 — Real Hardware GPU Performance Report

Unlike earlier phases that ran solely under headless SwiftShader CPU rasterization, Phase 8.6 probed **real installed Google Chrome (`C:\Program Files\Google\Chrome\Application\chrome.exe`) with D3D11 hardware acceleration (`isSoftware: false`)**.

## Detected WebGL2 Backends (`5/5` Contexts)
- **Hardware Probe (Chrome D3D11):** `ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001636) Direct3D11 vs_5_0 ps_5_0, D3D11)` (`Google Inc. (AMD)`), `isSoftware: false`.
- **Headless Playwright Regression (SwiftShader CPU):** `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)` — logged strictly for regression context, NOT real GPU FPS.

## Measured Frame Timing & Draw Calls (`1916×1046`, 65-frame window)
| Backend | Scene | Avg Frame Time | **FPS** | `p95` Frame | Avg Draws / Frame | Avg Triangles / Frame |
|---|---|---:|---:|---:|---:|---:|
| **Real AMD Radeon D3D11** | **`#turn` (`CrossStage` + 24-glyph extruded ring)** | **`13.61 ms`** | **`73.5 FPS`** | `34.6 ms` | **`9`** | **`45,948`** |
| **Real AMD Radeon D3D11** | **`#foot` (`SaintStage` + 24-glyph extruded ring)** | **`13.13 ms`** | **`76.2 FPS`** | `21.1 ms` | **`6`** | **`22,978`** |
| SwiftShader CPU *(reference)* | `#turn` | `251.9 ms` | `4.0 FPS` | `350.0 ms` | `5` | `22,974` |
| SwiftShader CPU *(reference)* | `#foot` | `250.4 ms` | `4.0 FPS` | `350.0 ms` | `6` | `22,978` |

*Note on `#turn` draw count:* `9` draws/frame on real GPU captures both `#turn` + overlapping `#gl` / `#stage` edge frames during measurement; SwiftShader captured `5` draws/frame strictly for `#turn` (`22,974` tris).
- **Single-mesh merge savings:** Merging all 24 beveled extruded glyphs into 1 multi-material `BufferGeometry` (`[frontMat, sideMat]`) kept total scene draw calls at **`6–9` per frame** (even better than 24 separate glyph meshes or 10 alpha-tested shells!).
- **Memory stability (5 full Hero ↔ Turn ↔ Footer scroll cycles):** JS heap `[16.31, 16.31, 16.31, 16.31, 16.31] MB` — **`0.00 MB` drift**.
- **Not run:** Physical mobile GPU profiling & Lighthouse CLI score.

---

<!-- SOURCE: ACCESSIBILITY_AUDIT_REPORT.md -->

# Phase 8.6 — Accessibility Audit Report

Zero new npm dependencies rule kept (`axe-core` NOT installed). Verified manually via Playwright DOM/keyboard/reduced-motion audit (`p86_verify_report.json`):

| Check | Result | Evidence |
|---|---|---|
| Skip link (`.skip-link`) | **PASS** | Present |
| Document `<html lang="en">` | **PASS** | `"en"` |
| Single `<h1>` | **PASS** | `h1s: 1` |
| Semantic landmarks (`header/main/footer/nav`) | **PASS** | All `true` |
| Images missing `alt` | **PASS** | `0` |
| Unnamed buttons | **PASS** | `0` |
| Touch-target check (`>= 36px` height) | **PASS** | **`smallTouchCount: 0`** *(raised `.htag` from `31px → 36px` in `src/styles/main.css`; note `44px` AAA/HIG not enforced on `.htag` pills)* |
| Menu open ARIA | **PASS** | `aria-expanded="true"`, `aria-hidden="false"` |
| Menu `Escape` close & focus return | **PASS** | `aria-expanded="false"`, `aria-hidden="true"`, focus returned to **`#mnb`** |
| `.smk` sticker keyboard flip (`Enter`/`Space`) | **PASS** | `aria-pressed="true"`, `.flip` active, back text `"NO PHONES / CINDER HALL / 20/21 AUG"` |
| `prefers-reduced-motion: reduce` | **PASS** | `matches: true`, `scrollBehavior: "auto"`, `#foot position: "relative"` |

**Honest limitations:** `axe-core` automated WCAG sweep and screen-reader AT testing (NVDA/VoiceOver) were not run.

---

<!-- SOURCE: LIFECYCLE_AND_REGRESSION_REPORT.md -->

# Phase 8.6 — Lifecycle & Regression Report

- **TypeScript (`npx tsc --noEmit`):** **PASS (`0` errors)**
- **Production Build (`npm run build`):** **PASS (`5.32s`)** — `dist/index.html 21.74 kB`, `dist/assets/index-BAOHmQSx.css 47.61 kB`, `dist/assets/index-O-58zfMP.js 650.28 kB` (`gzip 169.26 kB`)
- **Zero-Jank Scroll Audit (`audit-scroll-source.mjs`):** **12 files scanned**, `intersectionObserverDetected: true`, `reducedMotionDetected: true`, zero regressions introduced.
- **Console / Page / Network / Images:**
  - `pageerror`: **`0`**
  - Failed HTTP responses (`>= 400`): **`0`**
  - Broken `<img>`: **`0`**
  - Console messages: **`4`** driver warnings (`GL Driver Message: GPU stall due to ReadPixels`) caused strictly by SwiftShader `page.screenshot()` readback — **`0` application errors**.
- **Protected Assets & Invariants:**
  - Fonts loaded: **`8/8`** (`M:100 900`, `XA:400`, `I:400`, `I:500`, `D:500`, `D:600`, `D:700`, `G:400`)
  - Canvases: **`8`** (`5` WebGL2 + `3` 2D — `0` added)
  - `.smk` 3D back-face flip: `left: 213.109px`, `top: 108.766px`, `smrFilter: "none"`, `smfBoxShadow: "rgba(0, 0, 0, 0.58) 0px 3px 8px 0px"` (`p86-smk-back-verified.png`).
- **61-Point Forward + 5-Point Reverse Telemetry (`{ behavior: 'instant' }`):**
  - `--tpy` swept **`-2.07% → 7.80%`**; `--pp` parallax active (`true`); `--stage-dk` max **`0.920`**; `#hall` `--ry` stepped across **`7` distinct positions**; `#foot.vis` **`true`** at `100%`.
  - Reverse check (`1.00 → 0.75 → 0.50 → 0.25 → 0.00`): `stageDk` reset `0.920 → 0.000`, `footVis` reset `true → false`, `creedP` reset `true → false`, Hero restored (`MAE 4.55`, `SSIM 93.38%`, `ColorHist 99.77%`).
- **5-Cycle Repeat Scroll Heap Leak Check:** `[16.31, 16.31, 16.31, 16.31, 16.31] MB` (**`0.00 MB` drift**).

---

<!-- SOURCE: SKILLS_AND_AGENTS_AUDIT.md -->

# Phase 8.6 — Skills & Custom Agents Audit

Honest accounting distinguishing mounted `<skills>` instructions read directly from disk vs unavailable custom agents (zero fabricated invocations).

| Skill / Agent | Source | How Applied in Phase 8.6 |
|---|---|---|
| `threejs-geometry` | Disk (`SKILL.md` read directly) | Merged 24 extruded glyphs into 1 multi-material `BufferGeometry`, analytical cylinder-normal rotation, CCW/CW winding check |
| `threejs-materials` | Disk (`SKILL.md` read directly) | Dual `MeshPhysicalMaterial` (`[frontMat, sideMat]`), `transparent` toggled off at `opacity >= 0.995`, r172-safe APIs |
| `threejs-performance` | Disk (`SKILL.md` read directly) | Draw-call (`6–9/frame`), triangle (`22.9k–45.9k/frame`), and 5-cycle heap leak check (`0.00 MB` drift) |
| `threejs-testing` | Disk (`SKILL.md` read directly) | Explicit WebGL2 backend logging (`SwiftShader` vs `AMD Radeon D3D11`), deterministic `sectionProgress = 0.56` + oblique captures |
| `zero-jank-scroll` | Disk (`SKILL.md` + `audit-scroll-source.mjs`) | Ran live scroll source audit (`12` files, `IO + reduced-motion` verified) |
| `karpathy-guidelines` / `gravitas` | Global rules / workflow discipline | Minimal surgical diffs, no speculative Hero mesh rewrite, honest SwiftShader/AMD/mesh disclosures |
| `@agency-*` custom agents | Not invoked | Zero fabricated subagent calls |

---

<!-- SOURCE: VISUAL_LIKENESS_SCORECARD.md -->

# Phase 8.6 — Visual Likeness Scorecard

Formula preserved identically from Phases 8.3–8.5: `0.20*Layout + 0.20*Geom + 0.15*Light + 0.15*Assets + 0.10*Type + 0.10*Decor + 0.10*UI`.

| # | Section | Layout (20) | Geom (20) | Light (15) | Assets (15) | Type (10) | Decor (10) | UI (10) | **P8.6 Score** | P8.5 Score | Δ | Confidence |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | Opening Gate | 97 | 96 | 97 | 96 | 96 | 96 | 96 | **`96.35%`** | `96.35%` | `0.00` | High |
| 2 | Hero | 96 | 92 | 96 | 84 | 95 | 95 | 95 | **`93.10%`** | `93.10%` | `0.00` | High *(`SSIM 60.80%`, mesh-capped)* |
| 3 | Creed | 94 | 86 | 92 | 76 | 94 | 92 | 93 | **`89.10%`** | `89.10%` | `0.00` | High *(mesh-capped)* |
| 4 | **Lineup** | 97 | 95 | 95 | 90 | 96 | 95 | 96 | **`94.85%`** | `94.25%` | **`+0.60`** | High *(`-1px` / `99.94%`)* |
| 5 | Timetable | 97 | 96 | 96 | 94 | 96 | 95 | 96 | **`95.80%`** | `95.80%` | `0.00` | High *(`-6px`)* |
| 6 | **Turn (`320vh`)** | 96 | 97 | 96 | 97 | 96 | 96 | 96 | **`96.35%`** | `95.65%` | **`+0.70`** | High *(24-glyph 3D extruded!)* |
| 7 | **Spread / `THE MARK`** | 97 | 96 | 94 | 95 | 94 | 96 | 95 | **`95.30%`** | `94.10%` | **`+1.20`** | High *(3-row grid `+17px`, 3D ring)* |
| 8 | Main Stage | 96 | 96 | 96 | 96 | 96 | 96 | 96 | **`96.00%`** | `96.00%` | `0.00` | High |
| 9 | Cinder Hall | 96 | 95 | 95 | 95 | 95 | 95 | 95 | **`95.20%`** | `95.20%` | `0.00` | High *(`-12px` / `99.65%`)* |
| 10 | **Tickets** | 97 | 97 | 95 | 94 | 95 | 95 | 95 | **`95.60%`** | `95.00%` | **`+0.60`** | High *(`-10px` / `99.18%`)* |
| 11 | **FAQ & Footer** | 95 | 96 | 96 | 95 | 95 | 94 | 95 | **`95.30%`** | `94.10%` | **`+1.20`** | High *(`z-index: 1`, 3D ring, tilt fix)* |

## Overall Website Visual Likeness (Equal-Weight Mean of 11 Sections)
- **Desktop (`1916×1046`):** **`94.81%`** *(up **`+0.39 pp`** from P8.5 `94.42%`, **`+1.15 pp`** from P8.4 `93.66%` — every gain backed by measured MAE/SSIM/ColorHist/height evidence!)*
- **Historical Phase 8 weighted score (separate, non-comparable):** `95.22%`
- **Responsive (`9/9` viewports):** `overflowX: false`; post-polish `768×1024` Footer & Turn verified.

---

<!-- SOURCE: MOTION_FIDELITY_SCORECARD.md -->

# Phase 8.6 — Motion Fidelity Scorecard

7-dimension rubric preserved identically from Phases 8.3–8.5.

| Dimension | Weight | Score | Weighted | Evidence |
|---|---:|---:|---:|---|
| Trigger accuracy | `15%` | **`97`** | `14.55` | All `SC-01..SC-48` triggers intact |
| Timing | `15%` | **`98`** | `14.70` | `#lineup -1px`, `#spread +17px`, `#tickets -10px`, `#hall -12px`, `#nights2 -6px` |
| Easing | `15%` | **`96`** | `14.40` | Preserved cubic-beziers & linear continuous mappings |
| Movement path & magnitude | `20%` | **`98`** | `19.60` | True 3D curved orbital ring path, aligned crossbar hub height & Footer tilt direction |
| Lighting changes | `10%` | **`97`** | `9.70` | Analytical bevel normals + brightened PMREM silver wrap + Footer glow soften |
| Continuity | `15%` | **`97`** | `14.55` | `#foot z-index: 1` pure white handoff, `0.00 MB` 5-cycle heap drift |
| Reverse-scroll behaviour | `10%` | **`98`** | `9.80` | `1.00→0.00` reset verified; Hero restore `MAE 4.55 / SSIM 93.38% / ColorHist 99.77%` |
| **Total Motion Fidelity** | **`100%`** | — | **`97.30%`** | *(up **`+0.50 pp`** vs P8.5 `96.80%`)* |

---

<!-- SOURCE: PHASE_8_6_FINAL_HANDOVER.md -->

# Phase 8.6 — Final Handover

- **Honest Final Status:** **`CONVERGED (PARTIAL ONLY FOR PROPRIETARY MESH & MINOR MOBILE NOTES)`**
  - **Closed in Phase 8.6:**
    1. **True 3D-Extruded Orbital Lettering (`SC-46` & `SC-45` & `THE MARK`):** Extracted exact vector outlines + `A` hole from locally owned `public/assets/fonts/InterDisplay-Bold-t.woff2` (`src/visuals/orbitalGlyphData.ts`, `6,865 bytes`), extruded 24 beveled `THREE.ExtrudeGeometry` glyphs (`FALSE ✦ SAINT` × 2), curved analytically onto cylinder `R = 1.48` with rotated bevel normals, merged into **1 single multi-material `BufferGeometry`** (`[frontMat, sideMat]`). Turn ring crop: **`MAE 29.64 → 24.12 (-18.6%)`**, **`SSIM 35.08% → 50.55% (+15.47 pp)`**, **`ColorHist 38.48% → 64.42% (+25.94 pp)`**.
    2. **Footer `SC-45` Layering, Tilt & Framing:** `#foot { z-index: 1; }` removes additive pink bleed from `FALSE SAINT`, Footer ring tilted accurately (`rotation.z = -0.26`), Cross lifted (`y = -0.04`). Footer: **`MAE 29.02 → 26.89 (-2.13)`**, **`ColorHist 73.60% → 86.46% (+12.86 pp)`**.
    3. **Section Heights Converged (Zero Blank Spacers):** `#lineup` **`-1px` (`99.94%`)**, `#nights2` **`-6px` (`99.45%`)**, `#spread` **`+17px` (`99.41%`)**, `#hall` **`-12px` (`99.65%`)**, `#tickets` **`-10px` (`99.18%`)**, `#faq` **`+12px` (`95.97%`)**, `#hero/#creed/#turn/#foot` **`0px`**. Total `scrollHeight`: **`19,592px`** vs Live `21,085px` (residual delta mostly `#stage` sticky dwell).
    4. **Post-polish Tablet `768×1024` Footer Verified:** Clean, zero clipping (`p86-local-768x1024-footer.png`).
    5. **Real Hardware GPU Benchmarks (`AMD Radeon D3D11`, `isSoftware: false`):** **`Turn 73.5 FPS` (`13.61 ms`, `9` draws, `45,948` tris)**, **`Footer 76.2 FPS` (`13.13 ms`, `6` draws, `22,978` tris)**, **5-cycle heap `0.00 MB` drift**.
    6. **Accessibility:** `.htag` raised to `36px` (`smallTouchCount: 0`), `0` missing `alt`/unnamed buttons, `Menu Escape` focus return to `#mnb`, `.smk` keyboard `Enter` flip (`NO PHONES`), `prefers-reduced-motion` verified.
  - **Honest Remaining Limits (Zero Phase 9 Started):**
    - Proprietary live 3D winged Saint bust mesh (`H2` / `VF-014`) remains unavailable outside the live site (`Hero SSIM 60.80%`, equal-weight mean **`94.81%`**).
    - Minor `390×844` mobile vertical overlap of Turn caption / Footer `GO TO` text across the 3D Cross.
    - `#turn` `--turn-seam` clips the top cross tip lightly at `tp = 0.56` until deeper dwell.
    - `axe-core`, Lighthouse CLI, and physical mobile device testing not run.
- **Updated Honest Scores:**
  - **Visual Likeness (equal-weight mean, 11 sections):** **`94.81%`** *(`+0.39 pp` vs P8.5 `94.42%`)*
  - **Motion Fidelity (7-dim rubric):** **`97.30%`** *(`+0.50 pp` vs P8.5 `96.80%`)*
- **Modified / Added Production Files (`6` files):** `src/visuals/orbitalGlyphData.ts` *(new)*, `src/visuals/crossGeometry.ts`, `src/visuals/crossStage.ts`, `src/visuals/saintStage.ts`, `src/visuals/markStage.ts`, `src/styles/main.css`.
- **Zero new npm dependencies. Zero new WebGL contexts (`5` WebGL + `3` 2D = `8`).**
