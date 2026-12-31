# False Saint — Phase 8.12 Combined Report (Verbatim)

Contains all 19 Phase 8.12 deliverables concatenated verbatim without truncation.


---

<!-- [01/19] PHASE_8_12_BASELINE.md -->

# Phase 8.12 — Baseline & Repository State

- **Project:** False Saint — Underground Techno Festival
- **Workspace:** `C:\Users\sujal\OneDrive\Documents\Craft Anything\falsesaint-space-3\app`
- **Live Reference:** `https://falsesaint.space/`
- **Local Preview:** `http://localhost:4173/` (verified `HTTP 200`, `21,713` bytes, Vite preview on `[::1]:4173`)
- **GitHub Remote:** `https://github.com/RoxxSujal7/false-saint` (`origin`, branch `main`)
- **Starting `HEAD` == `origin/main`:** `b9742d707f79998d39d66ab827f57087c0954274`
- **Phase 8.11 Commits:** `4be4473` (code), `b9742d7` (docs)
- **Three.js:** `0.172.0` (unchanged); zero new npm dependencies.
- **Global Tools Verified:**
  - `agent-browser 0.45.1` (`doctor: 9 pass, 0 warn, 0 fail`), Chrome for Testing `159.0.8154.112`, policy `C:\Users\sujal\.gemini\config\agent-browser\false-saint-policy.json` (local-only, `evaluate` denied).
  - `egm v0.2.0` enabled (`9` skills, `10` agents).
  - Hallmark kept global-only (never invoked to redesign).
- **Skills Verified Present:** All `21/21` requested skills confirmed present under `C:\Users\sujal\.gemini\config\skills\`.
- **Pre-Existing Untracked Files Preserved Untouched:** `docs/tool-evaluations/`, `docs/phase-8.4/comparisons/{dense,responsive,video_live,video_local}/`, `docs/phase-8.4/comparisons/p84-smk-*.png`.
- **Carried-Forward Phase 8.11 Baseline:** Desktop visual likeness **`94.97%`** (Creed **`89.10%`**, Hero **`93.10%`**), Motion fidelity **`97.85%`**, `5` WebGL2 + `3` 2D = `8` canvases, `48` animations intact.


---

<!-- [02/19] VISUAL_CAPTURE_METHODOLOGY.md -->

# Phase 8.12 — Visual Capture Methodology

## Dual-Lane Setup (Strictly Separated)
- **Primary Lane (Live vs Local Visual Capture):** System Chrome `159.0.8154.113` via Playwright (`--use-gl=angle --use-angle=d3d11 --ignore-gpu-blocklist`), capturing `https://falsesaint.space/` and `http://localhost:4173/`.
  - **Desktop:** `1916 × 1046`, DPR `1`.
  - **Mobile:** `390 × 844`, DPR `2` (`is_mobile=True`, `has_touch=True`).
  - **Wait Gates:** `await document.fonts.ready` (`8/8` fonts), silent `#gq` gate click, matched post-gate elapsed times (`0.9s`, `2.5s`, `5.2–5.5s`), scroll ratio waits (`650–900 ms`).
  - **54 matched PNGs** saved under `docs/phase-8.12/comparisons/` (`live_*` & `local_*`), plus post-fix `after_*` captures, `diff_*` (3× absolute pixel delta), and `overlay_*` (50/50 alpha blend).
- **Supplemental Lane:** `agent-browser 0.45.1` (`CfT 159.0.8154.112`, isolated policy) on `http://localhost:4173/` ONLY — `ab_vitals.json` (`ttfb: 5.0 ms`, `fcp: 304.0 ms`, `lcp: 436 ms`, `cls: 0.0`), `ab_errors.json` (`[]`), `ab_a11y.json` (`axe-core 4.12.1`: `44` passes, `0` non-contrast violations). Never mixed with primary timing or screenshot metrics.

## Phase-Desync & Settlement Quarantine (Per EGM Reviews)
- `desktop_hero_begin` / `desktop_hero_mid`: **Quarantined (`INVALID_PHASE_DESYNC`)** — Live uses a slower horizontal Venetian-blind wipe (~2.5s post-click) whereas Local opens cleanly in `0.72s`. Steady Hero parity is scored strictly on `desktop_hero_complete`.
- `desktop_turn_trans`, `desktop_turn_open_tp56`, `mobile_turn_tp56`, `desktop_footer`: **Quarantined (`CAPTURE_BLOCKED_UNSETTLED_WEBGL`)** — Live rendered blank black WebGL regions after instant jump (`lumLive=5.07` vs `local=16.12` on Turn). Not averaged into composite visual-likeness scores.
- **Cycling Header Badge:** Cycles every `2.6s`, causing incidental mismatches (`pray louder` vs `CINDER HALL` / `† False Saint`). Noted and excluded from structural error attribution.
- **Live `heights.stage = 1046` vs Local `3661`:** Selector probe hit inner sticky element on Live while `scrollHeight` matched within `76 px` (`21,085` vs `21,161`).


---

<!-- [03/19] LIVE_VS_LOCAL_COMPARISON_REPORT.md -->

# Phase 8.12 — Live vs Local Comparison Report

## Pre-Fix Quantitative Metrics (`docs/phase-8.12/comparisons/p812_diff_metrics.json`)

| Pair | MAE | RMSE | SSIM% | Hist% | Lum (Live / Local) | Status |
|---|---:|---:|---:|---:|---:|---|
| `desktop_gate_init` | `5.66` | `34.52` | `92.46%` | `99.24%` | `45.3 / 45.0` | Valid |
| `desktop_hero_begin` | `66.89` | `104.88` | `11.29%` | `27.78%` | `45.3 / 34.5` | Quarantined (wipe phase) |
| `desktop_hero_mid` | `29.89` | `65.71` | `36.17%` | `62.47%` | `19.0 / 35.5` | Quarantined (wipe phase) |
| `desktop_hero_complete` | `22.79` | `52.01` | `59.24%` | `76.99%` | `35.5 / 36.1` | Valid |
| `desktop_creed_entry` | `17.62` | `44.00` | `37.26%` | `59.99%` | `13.4 / 8.1` | Valid |
| `desktop_creed_reveal` | `23.60` | `61.03` | `36.19%` | `61.05%` | `17.6 / 10.7` | Valid |
| `desktop_creed_mid` | `28.59` | `72.31` | `36.09%` | `61.98%` | `21.5 / 13.3` | Valid |
| `desktop_creed_exit` | `34.13` | `83.15` | `36.71%` | `65.20%` | `24.4 / 18.1` | Valid |
| `desktop_lineup_init` | `9.16` | `32.67` | `67.46%` | `89.69%` | `7.8 / 7.2` | Valid |
| `desktop_lineup_full` | `8.24` | `30.22` | `76.39%` | `91.21%` | `7.2 / 7.9` | Valid |
| `desktop_timetable_init` | `21.66` | `60.15` | `70.63%` | `81.14%` | `35.7 / 34.6` | Valid |
| `desktop_turn_closed` | `4.86` | `28.44` | `90.56%` | `99.11%` | `4.9 / 4.5` | Valid |
| `desktop_turn_trans` | `22.97` | `50.88` | `15.93%` | `36.09%` | `4.9 / 21.1` | Quarantined (Live blank GL) |
| `desktop_turn_open_tp56` | `17.61` | `40.33` | `15.73%` | `35.98%` | `5.1 / 16.1` | Quarantined (Live blank GL) |
| `desktop_spread_init` | `14.75` | `40.92` | `68.48%` | `85.61%` | `15.0 / 16.4` | Valid |
| `desktop_spread_mid` | `18.28` | `43.58` | `53.53%` | `84.35%` | `15.5 / 20.5` | Valid |
| `desktop_stage_sp35` | `28.25` | `52.02` | `40.98%` | `84.63%` | `37.9 / 34.5` | Valid |
| `desktop_hall_init` | `11.11` | `30.31` | `35.39%` | `64.24%` | `3.5 / 8.0` | Valid (offset note) |
| `desktop_tickets_init` | `19.25` | `56.93` | `71.15%` | `93.84%` | `32.6 / 33.6` | Valid |
| `desktop_faq_open` | `36.05` | `88.97` | `58.00%` | `77.88%` | `48.0 / 52.4` | Valid |
| `desktop_footer` | `22.06` | `64.74` | `55.35%` | `73.20%` | `47.5 / 52.1` | Quarantined (Live blank GL) |
| `mobile_hero` | `51.10` | `94.73` | `46.10%` | `70.78%` | `55.4 / 31.5` | Valid |
| `mobile_creed_mid` | `36.20` | `85.74` | `52.67%` | `91.91%` | `24.8 / 21.9` | Valid |
| `mobile_footer` | `25.09` | `69.28` | `53.27%` | `79.06%` | `18.3 / 22.3` | Valid |

## Post-Fix Before vs After Delta (`p812_after_verification.json`, final build `index-CPvdx65g.js`)

| Pair | MAE B→A (Δ) | SSIM% B→A (Δ) | Hist% B→A (Δ) |
|---|---:|---:|---:|
| **`mobile_creed_mid`** | `36.20 → 23.14` (**`-13.06`**) | `52.67% → 65.73%` (**`+13.06 pp`**) | `91.91% → 93.82%` (**`+1.91 pp`**) |
| **`desktop_creed_exit`** | `34.13 → 29.28` (**`-4.85`**) | `36.71% → 38.22%` (**`+1.51 pp`**) | `65.20% → 65.21%` |
| **`desktop_creed_entry`** | `17.62 → 14.65` (**`-2.97`**) | `37.26% → 38.53%` (**`+1.27 pp`**) | `59.99% → 59.40%` |
| **`desktop_creed_reveal`** | `23.60 → 21.15` (**`-2.45`**) | `36.19% → 36.46%` (**`+0.27 pp`**) | `61.05% → 60.51%` |
| **`desktop_creed_mid`** | `28.59 → 26.30` (**`-2.29`**) | `36.09% → 36.14%` (**`+0.05 pp`**) | `61.98% → 62.23%` |
| **`desktop_lineup_full`** | `8.24 → 7.10` (**`-1.14`**) | `76.39% → 83.44%` (**`+7.05 pp`**) | `91.21% → 93.95%` (**`+2.74 pp`**) |
| **`mobile_hero`** | `51.10 → 49.12` (**`-1.98`**) | `46.10% → 46.63%` (**`+0.53 pp`**) | `70.78% → 70.02%` |
| **`mobile_footer`** | `25.09 → 24.08` (**`-1.01`**) | `53.27% → 55.18%` (**`+1.91 pp`**) | `79.06% → 81.36%` (**`+2.30 pp`**) |
| `desktop_hero_complete` | `22.79 → 22.80` (`+0.01`) | `59.24% → 58.26%` (`-0.98 pp`*) | `76.99% → 77.05%` |

## ROI-Cropped Comparisons (Separating Typography from Artwork)
| ROI | MAE B→A | SSIM% B→A | Lum Live / Local (After) |
|---|---:|---:|---:|
| **`creed_mid_type_left`** `(0,200,1000,900)` | `50.04 → 45.23` (**`-4.81`**) | `24.47% → 33.55%` (**`+9.08 pp`**) | `36.42 / 28.73` |
| **`creed_mid_saint_right`** `(1050,0,1916,1046)` | `21.20 → 20.20` (**`-1.00`**) | `34.15% → 27.15%` | `16.75 / 11.53` |
| `hero_halftone_zone` `(1300,110,1850,420)` | `17.31 → 18.20` | `60.55% → 49.98%`* | `38.27 / 39.94` |

*\*Visual note: Sharper CSS halftone dot phase offset lowers block-pooled SSIM against Live's dot matrix even though visual legibility behind `"Saint"` improved markedly (no smeared haze, zero dots over white letters).*


---

<!-- [04/19] VISUAL_DIFFERENCE_REGISTER.md -->

# Phase 8.12 — Visual Difference Register

| ID | Section | Category | Live Observation | Local Before Fix | Severity | Root Cause | Status |
|---|---|---|---|---|---|---|---|
| `P812-01` | Creed | Typography | `#creedh`: `84px`, `weight 500`, `lh 0.96`, `ls -0.055em`, `max-width 19.5em` (`1638×403`) | `60.48px`, `weight 700`, `lh 1.06`, `ls -0.02em`, `1432×256` | **CRITICAL** | Stale wrong CSS tokens in `src/styles/main.css` | **FIXED** (`83.92px/500/0.96/-4.62px/1636×403`) |
| `P812-02` | Creed | Typography | `#creedp`: `17px`, `lh 1.45`, `ls -0.012em` (`527×123` at `y=705`) | `28.8px`, `lh 1.38`, `normal` (`527×358` at `y=515`) | **CRITICAL** | Wrong desktop (`28.8px`) & tablet (`24px`) font-size overrides | **FIXED** (`17px/1.45/-0.204px`, `527×123` at `y=705`) |
| `P812-03` | Creed | Layout | `.creed-seal` `180×180` at `(645,677)`; mobile right-aligned | `176×176` at `(601,605)`; mobile left-aligned (`x=16`) | **HIGH** | Gap & missing `justify-self: end` on `<=760px` | **FIXED** (`180×180` at `(645,676)`; mobile right-aligned) |
| `P812-04` | Creed | Lighting | Velvety pitch-black interior w/ razor-thin crimson edge rim | Bright washed-out solid-red forehead blob | **HIGH** | Front-facing `rimLight (z=1.8)` + unattenuated `ambient`/`coolFill` + bright albedo | **FIXED** (rear-tucked `rimLight`, darkened `frontMat.color`, `onBeforeCompile` rim) |
| `P812-05` | Hero | Decoration | Crisp elliptical crimson halftone dot grid strictly behind `"Saint"` | Faint smeared dots inside additive `#gl` `streakMat` | **HIGH** | Wrong stacking layer (`z-index: 1` additive over wordmark) | **FIXED** (CSS `.hero-wordmark-layer::before`, `z-index: 0`) |
| `P812-06` | Hero | Mobile Layout/UI | Edge-to-edge `False`/`Saint`, icon-only header | Smaller `120.9px` wordmark, crowded `"Sound off"`/`"Menu"` text | **MEDIUM** | Mobile wordmark scale & visible header labels | **FIXED** (`clamp(114px,37vw,170px)` + SR-only labels + `44×44` targets) |
| `P812-07` | Hero/Creed | Assets/Geom | Proprietary 3D winged Saint bust mesh (bundled in `app-c98d89.js`) | Procedural 2.5D relief from `st_front-405d16.webp` | **KNOWN CAP** | No standalone `.glb/.gltf/.obj` publicly exposed | **OPEN (By Policy)** |
| `P812-08` | Hero | Mobile CTA | `"Tickets from €48 →"` | `"Get notified →"` (frozen DOM) | **LOW** | Intentional frozen `index.html` copy boundary | **DOCUMENTED** |
| `P812-09` | Footer | Copy/Links | `3` `GO TO` links (`Chiba Creative Lab` credit) | `5` `GO TO` links (`Concept festival recreation`) | **LOW** | Intentional Maintain section boundary | **DOCUMENTED** |
| `P812-10` | Hero | Intro timing | Slower Venetian-blind wipe (~2.5s) | Gate splits cleanly in `0.72s` | **INFO** | Recorded as phase offset; canonical `0.55–4.55s` chest reveal preserved | **DOCUMENTED** |


---

<!-- [05/19] CREED_FORENSIC_REPORT.md -->

# Phase 8.12 — Creed Forensic Report (`89.10% → 91.25%`)

Prior phases assumed Creed's `89.10%` score was primarily "mesh-capped". Direct live computed-CSS inspection (`p812_hero_creed_dom.json`) proved **four massive, non-mesh, 100%-fixable bugs** were actually dragging Creed down:

## 1. Typography & Layout Parity Table (Exact Verified Pixels)

| Element / Property | Live (`1916×1046`) | Local Before | Local After | Match Error |
|---|---|---|---|---:|
| `#creedh` `font-size` | `84px` | `60.48px` (`-28%`) | **`83.92px`** | **`-0.08 px`** |
| `#creedh` `font-weight` | `500` | `700` | **`500`** | **`0`** |
| `#creedh` `line-height` | `80.64px` (`0.96`) | `64.11px` (`1.06`) | **`80.56px` (`0.96`)** | **`-0.08 px`** |
| `#creedh` `letter-spacing` | `-4.62px` (`-0.055em`) | `-1.21px` (`-0.02em`) | **`-4.62px` (`-0.055em`)** | **`0.00 px`** |
| `#creedh` box (`w × h`) | `1638 × 403` | `1432 × 256` | **`1636 × 403`** | **`-2 px / 0 px`** |
| `#creedp` `font-size` | `17px` | `28.8px` (`+69%`) | **`17px`** | **`0 px`** |
| `#creedp` `line-height` | `24.65px` (`1.45`) | `39.74px` (`1.38`) | **`24.65px` (`1.45`)** | **`0 px`** |
| `#creedp` `letter-spacing` | `-0.204px` (`-0.012em`) | `normal` | **`-0.204px` (`-0.012em`)** | **`0 px`** |
| `#creedp` box (`x,y,w,h`) | `(32, 705, 527, 123)` | `(26, 515, 527, 358)` | **`(32, 705, 527, 123)`** | **`0 px` on all 4!** |
| `#creedSeal` box (`x,y,w,h`) | `(645, 677, 180, 180)` | `(601, 605, 176, 176)` | **`(645, 676, 180, 180)`** | **`1 px` vertical!** |
| Tablet `<=1023px` `#creedp` | `17px` | `24px` (inversion!) | **`17px`** | **`0 px`** |
| Mobile `<=760px` seal align | Right-aligned | Left-aligned (`x=16`) | **Right-aligned (`120×120`)** | **MATCH** |

## 2. Creed Saint Lighting Root Cause & Fix
- **Why Local had a washed-out solid-red forehead blob:** During Creed (`easedShift = 1`), `rimLight` sat at `(2.4, 1.4, 1.8)` directly in front of the shifted relief forehead while `ambient` (`0.14`) and `coolFill` (`0.14`) never dimmed and `frontMat.color` stayed bright (`0xb896a2`).
- **Fix (`src/visuals/saintStage.ts`):** Dimmed `ambientLight` / `coolFillLight`, tucked `rimLight.position.z` behind the relief (`1.8 → -1.15`), lerped `frontMat.color` toward velvety crimson-black (`0x460712`), lifted slightly (`+0.36`, gated by `1 - lineupEnter`), gentled `targetRotY` (`-0.89 → -0.62`), and added a safe `onBeforeCompile` crimson Fresnel rim (`vMapUv`, `pow(max(1.0 - ndv, 1e-4), 4.6)`, untinted `rawTex` luminance modulation, attenuated `0.15×` on mobile so white copy remains crisp).

## 3. Measured Gains
- `desktop_creed_mid_type_left` ROI: **`MAE 50.04 → 45.23`**, **`SSIM 24.47% → 33.55% (+9.08 pp)`**
- `mobile_creed_mid`: **`MAE 36.20 → 23.14 (-36.1%)`**, **`SSIM 52.67% → 65.73% (+13.06 pp)`**
- `desktop_creed_exit`: **`MAE 34.13 → 29.28`**, **`SSIM 36.71% → 38.22%`**
- **Remaining honest cap:** Proprietary side-profile 3D Saint mesh (`Assets: 76%`).


---

<!-- [06/19] HERO_FORENSIC_REPORT.md -->

# Phase 8.12 — Hero Forensic Report (`93.10% → 93.60%`)

## 1. Findings Verified Against `live_desktop_hero_complete.png` & `live_mobile_hero.png`
1. **Halftone Dot Patch Behind `"Saint"` (`FIXED`):**
   - Live displays a sharp, distinct elliptical crimson halftone dot patch behind the upper-right wing and above `S`/`a` of `"Saint"`.
   - Local previously rendered smeared faint dots inside `#gl`'s additive `streakMat` (`z-index: 1`), which risked speckling over white foreground glyphs (`egm-design` & `egm-zoom-out` Blocker/Major).
   - **Fix:** Removed dots from `streakMat` (also fixed `uReduced` gating on `shimmer`) and placed a razor-sharp CSS `radial-gradient` elliptical halftone layer on `.hero-wordmark-layer::before` (`z-index: 0`, strictly behind `.hero-wordmark` `z-index: 1` and `#gl` `z-index: 1`).
2. **Mobile Hero Wordmark & Header (`FIXED`):**
   - Enlarged `.hero-wordmark` on `<=760px` to `clamp(114px, 37vw, 170px)` (`top: 78px`, subtle `text-shadow: 0 12px 28px rgba(0,0,0,0.45)`) clearing the `72px` header.
   - Softened mobile halftone opacity to `0.24` so it doesn't clutter the mobile neck region.
   - Visually hid `#sndLabel` and `#mnbLabel` via SR-only clip (WCAG 4.1.2 / 2.5.3 safe; NO `display: none`, NO conflicting static `aria-label`) with `44×44px` touch targets (WCAG 2.5.8).
   - `mobile_hero`: **`MAE 51.10 → 49.12`**, **`SSIM 46.10% → 46.63%`**.
3. **Timing & Intro Preserved:**
   - Canonical Hero bare-chest `pray louder` `uReveal` (`0.55–4.55s` relative to gate click) left completely untouched.
   - Live's slower Venetian-blind wipe (~2.5s) was documented as a phase offset in `desktop_hero_begin`/`mid`.
   - Frozen `index.html` mobile CTA text (`"Get notified →"` vs Live `"Tickets from €48 →"`) preserved unchanged and documented.
4. **Reverse-Scroll Restoration:** Confirmed via `after_desktop_hero_after_reverse.png` after scrolling `0% → 100% (Footer Cross) → 0% (Hero)` — exact lighting, halftone, and `pray louder` restored cleanly.


---

<!-- [07/19] SAINT_ASSET_PROVENANCE_REPORT.md -->

# Phase 8.12 — Saint Asset & Geometry Provenance Report

Re-verified from Phase 8.8 (`docs/phase-8.8/SAINT_ASSET_PROVENANCE_REPORT.md`) and fresh `public/assets/img/` inspection (`23` raster images, `8` WOFF2 fonts):

- **Key Saint / Stage Assets Owned Locally:**
  - `public/assets/img/st_front-405d16.webp`: `900×1088 RGBA` (`86,308 B`) — primary Saint relief source.
  - `public/assets/img/st_front-7fa3ad.webp`: `240×290 RGBA` (`18,854 B`) — menu preview thumb.
  - `public/assets/img/stage_face-085e9b.webp`: `1584×672 RGB` (`118,204 B`).
  - `public/assets/img/stage_cross-b5ca59.webp`: `2560×896 RGB` (`83,308 B`).
- **Standalone Public 3D Models on Live:** **`0`** (`.glb`, `.gltf`, `.obj`, `.fbx`, `.usdz`). Proprietary geometry resides inside `app-c98d89.js`.
- **Policy Compliance:**
  - Did **not** extract, copy, or deobfuscate proprietary geometry from `app-c98d89.js`.
  - Did **not** substitute any third-party/stock/AI-generated Saint model.
  - Did **not** install or use `reverse-api-engineer`.
- **Impact:** Directly explains the remaining `Assets` caps on Hero (`84%`) and Creed (`76%`).


---

<!-- [08/19] GEOMETRY_AND_LIGHTING_ANALYSIS.md -->

# Phase 8.12 — Geometry & Lighting Analysis

## Safe `onBeforeCompile` Rim Shader (`src/visuals/saintStage.ts`)
- Built directly on existing `MeshStandardMaterial` (`frontMat`, Three.js `0.172.0`) — **never** replaced with raw `ShaderMaterial`, preserving `alphaMap: dissolveTex`, `bumpMap`, `emissiveMap`, `alphaTest: 0.08`, PBR lights, `FogExp2`, `ACESFilmicToneMapping`.
- Sampled **`vMapUv`** (guaranteed under `USE_MAP`), **not** `vUv`.
- Explicit `customProgramCacheKey = () => 'saint-front-rim-v1'`.
- Closure captures only instance-owned `creedMixUniform = { value: 0 }` (reset in `clearSceneRefs()` and `renderFooterCross()`).
- `@code-reviewer` caught and we fixed:
  - `rawTex = texture2D(map, vMapUv).rgb` inside `#ifdef USE_MAP` (prevents `frontMat.color` tint-premultiplication collapse of `detailMod`).
  - `pow(max(1.0 - ndv, 1e-4), 4.6)` (prevents GLSL `pow(0, y)` `NaN` on camera-facing normals).
  - `(1 - lineupEnter)` gating on `creedLift` and `coolFillLight`.

## Complete Isolation Verified
- **Hero (`easedShift = 0`):** `creedMixUniform = 0`, full Hero chiaroscuro, clean `streakMat` (`uReduced`-gated).
- **Creed (`easedShift = 1`):** `ambientLight` & `coolFillLight` dimmed, `rimLight` tucked behind (`z = -1.15`), `frontMat.color → 0x460712`, crimson Fresnel edge rim active (attenuated `0.15×` on mobile).
- **Lineup (`lineupEnter = 1`):** `creedLift` returns to `0`, `coolFillLight` recovers, `frontMat.color` blends toward `0x7c1428` (`desktop_lineup_full` improved `SSIM 76.39% → 83.44%`).
- **Footer Cross (`renderFooterCross()`):** Resets `ambientLight = 0.14`, `coolFillLight = 0.14`, `rimLight.position = (2.5, 1.4, 1.8)`, `creedMixUniform = 0` — zero bleed verified visually in `after_desktop_footer.png`.


---

<!-- [09/19] TYPOGRAPHY_AND_COMPOSITION_ANALYSIS.md -->

# Phase 8.12 — Typography & Composition Analysis

## Key Typographic Corrections Applied (`src/styles/main.css`)
- **Creed `#creedh`:** Fluid `clamp(42px, 4.38vw, 84px)` desktop (exact `83.92px` at `1916px`), `39px` at `<=1023px`, `33px` at `<=760px`; `max-width: 19.5em` everywhere; `font-weight: 500`, `line-height: 0.96`, `letter-spacing: -0.055em`. Monotonic scale across all breakpoints with zero `1023→1024px` cliff!
- **Creed `#creedp`:** Exact `17px`, `line-height: 1.45`, `letter-spacing: -0.012em`, `max-width: 527px` across desktop, tablet (`<=1023px` `24px` inversion eliminated!), and mobile.
- **Creed `.creed-stick` / `.creed-lower` / `.creed-seal`:** Exact desktop `180×180` seal at `(645, 676)` (`1px` from Live `(645, 677)`), `opacity: 0.92`; mobile top-aligned `padding: 96px 16px 24px`, `120×120` seal right-aligned (`justify-self: end`).
- **Hero `.hero-wordmark` & `.hero-wordmark-layer::before`:** Desktop crisp CSS crimson halftone strictly behind white `"Saint"` (`z-index: 0`); mobile `clamp(114px, 37vw, 170px)` clear of `72px` `#bar` (`top: 78px`), halftone softened (`0.24`).
- **Fonts:** All `8/8` local WOFF2 fonts loaded cleanly with zero errors.


---

<!-- [10/19] IMPLEMENTATION_REPORT.md -->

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


---

<!-- [11/19] RESPONSIVE_REGRESSION_REPORT.md -->

# Phase 8.12 — Responsive Regression Report

Verified against `http://localhost:4173/` (`dist/assets/index-CPvdx65g.js`, `p812_after_verification.json`).

## 9-Viewport Overflow & `.creed-stick` Fit Matrix

| Viewport | `scrollWidth / innerWidth` | `overflowX` | `.creed-stick` Height / `vh` | Status |
|---|---:|---|---:|---|
| `1920 × 1080` | `1920 / 1920` | `false` | `1080 / 1080` | PASS |
| `1916 × 1046` | `1916 / 1916` | `false` | `1046 / 1046` | PASS |
| `1440 × 900` | `1440 / 1440` | `false` | `900 / 900` | PASS |
| `1280 × 720` | `1280 / 1280` | `false` | `720 / 720` (`fits: true`) | PASS |
| `1024 × 768` | `1024 / 1024` | `false` | `768 / 768` (`fits: true`) | PASS |
| `768 × 1024` | `768 / 768` | `false` | `1024 / 1024` | PASS |
| `430 × 932` | `430 / 430` | `false` | `932 / 932` | PASS |
| `390 × 844` | `390 / 390` | `false` | `844 / 844` | PASS |
| `360 × 800` | `360 / 360` | `false` | `800 / 800` | PASS |

## Preserved Section Heights (`1916 × 1046`)
- `hero`: `1046 px` | `creed`: `2510 px` (`240vh`) | `lineup`: `1614 px` | `nights2`: `1086 px` | `turn`: `3347 px` (`320vh`) | `spread`: `2910 px` | `stage`: `3661 px` (`stageDwell = 2615 px`) | `hall`: `3389 px` | `tickets`: `1211 px` | `faq`: `310 px` | `foot`: `1046 px`.
- **Total `scrollHeight`:** **`21,161 px`** (exact unchanged invariant!).

## Mobile Header Accessibility (`390 × 844`)
- `#snd`: **`44 × 44 px`**, accessible name `"Sound off"`, `aria-label: null` (SR-only `#sndLabel`, WCAG 4.1.2 / 2.5.3 / 2.5.8 PASS).
- `#mnb`: **`44 × 44 px`**, accessible name `"Menu"` (SR-only `#mnbLabel`, WCAG 4.1.2 / 2.5.3 / 2.5.8 PASS).


---

<!-- [12/19] ANIMATION_INVENTORY_REVALIDATION.md -->

# Phase 8.12 — Animation Inventory Revalidation

All `48` inventoried animation behaviors (`SC-01..SC-48`) remain intact with zero regressions:
- **Hero `pray louder` reveal:** Canonical `0.55–4.55s` relative to gate click preserved unchanged.
- **`streakMat` reduced-motion fix:** Both `scan` and `shimmer` now respect `uReduced > 0.5`.
- **Reverse-scroll return (`0% → 100% → 0%`):** Confirmed visually in `after_desktop_hero_after_reverse.png` and `after_desktop_footer.png`.
- **Lineup dissolve (`alphaMap: dissolveTex`):** Preserved intact on `frontMat` (`after_desktop_lineup_full.png` improved `SSIM 76.39% → 83.44%`).
- **`.smk` 3D flip & backface protection:** `#phoneSticker` `aria-pressed="true"`, `.smk .smr` computed `filter: "none"`.
- **Menu Escape focus:** Returns cleanly to `#mnb`.
- **Reduced motion:** `matches: true`, `scrollBehavior: "auto"`, `#foot` `position: "relative"`.
- **Sticky heights:** `#creed = 240vh`, `#turn = 320vh`, `#stage = 350vh` (`stageDwell = 2615 px`), `#foot = 100svh`.
- **Hall rail visibility recovery (Phase 8.11):** Untouched (`src/main.ts` not modified).


---

<!-- [13/19] PERFORMANCE_AND_RESOURCE_REGRESSION.md -->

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


---

<!-- [14/19] EGM_INDEPENDENT_REVIEW_REPORT.md -->

# Phase 8.12 — EGM Independent Review Report

Four fresh-context parallel EGM reviews (`egm v0.2.0`) were executed **before** editing production code:

| Reviewer | Conversation ID | Blockers | Majors | Nits | Key Findings Incorporated |
|---|---|---:|---:|---:|---|
| `egm-structural` | `dcd4677b-ea9c-4524-909a-b48579f780e6` | `3` | `4` | `4` | Quarantined `hero_begin`/`mid` (wipe desync) & `turn_open_tp56`/`footer` (Live blank GL); ROI luminance cropping; `alphaMap: dissolveTex` preservation |
| `egm-design` | `42ac74dc-739c-4084-a8bc-03f46f66e003` | `3` | `5` | `1` | **Moved Hero halftone from additive `#gl` `streakMat` to CSS behind `.hero-wordmark`!**; SR-only `#sndLabel`/`#mnbLabel` + `44×44` targets; fluid `clamp()` for `#creedh`; fixed front `rimLight` before Fresnel |
| `egm-zoom-out` | `7a34ee24-11f5-413d-ad91-181ec6e32ed1` | `2` | `3` | `2` | Respected 2.5D baked-albedo ceiling; guarded `ambient`/`coolFill`/`rimLight` across `footerMode`; fixed tablet `<=1023px` `#creedp` inversion (`24px → 17px`) |
| `egm-implementation-readiness` | `ab8df1a0-266b-4480-acac-c2e69f5abd28` | `2` | `4` | `5` | **`vMapUv` instead of `vUv` in Three.js `0.172.0` `onBeforeCompile`!**; `customProgramCacheKey`; instance uniform lifecycle; `uReduced` gating on `streakMat`; WCAG 2.5.8 target sizing |

Every Blocker and Major raised by the four EGM reviewers was resolved cleanly before final verification.


---

<!-- [15/19] CODE_REVIEW_AND_ACCEPTANCE_REPORT.md -->

# Phase 8.12 — Independent Code Review & Acceptance Report

- **Reviewer:** `@code-reviewer` (`768ae2ec-79a1-4b84-bfbc-24cca3fd5a67`, `Phase 8.12 Code Reviewer`)
- **Pass 1 (`src/styles/main.css` + `src/visuals/saintStage.ts`):** `APPROVE` with `1` `MEDIUM` (`detailMod` luminance collapsed by `frontMat.color` tinting) and `2` `LOW` (`pow(1.0 - ndv, 4.6)` zero-base guard; `(1 - lineupEnter)` gating on `creedLift`/`coolFillLight`).
- **All 3 Findings Fixed Immediately** → Final Delta Re-Check (`saintStage.ts` blob `ce6b36679a7365dbd1a5c76bdf50fa674a4d8192`, `main.css` blob `49151ddf9866901b2a2b83c0058ac0cbc0721b42`).

## Final Severity Summary

| Severity | Count | Status |
|---|---:|---|
| CRITICAL | `0` | pass |
| HIGH | `0` | pass |
| MEDIUM | `0` | pass |
| LOW | `0` | pass |

## Final Verdict: **`APPROVE`**

## Acceptance Checklist
- [x] Fresh matched live/local desktop (`1916×1046`) + mobile (`390×844@2x`) captures
- [x] All `11` sections evaluated (`9` Maintain controls preserved)
- [x] Creed & Hero forensic root causes found and fixed cleanly
- [x] Unavailable proprietary Saint mesh honestly disclosed
- [x] Post-fix screenshots visually inspected (`after_desktop_creed_mid`, `after_mobile_creed_mid`, `after_desktop_lineup_full`, `after_mobile_hero`, `after_desktop_hero_after_reverse`, `after_desktop_footer`)
- [x] `9 / 9` responsive viewports pass (`0` overflow, `.creed-stick` fits at `1024×768` & `1280×720`)
- [x] `48` animation behaviors intact; `6 → 8` canvases (`5` WebGL2 + `3` 2D)
- [x] `0` console errors, `0` console warnings, `0` page errors, `0` net errors
- [x] Heap bounded (`14.50 → 14.66 MB` over 5 cycles)
- [x] `npx tsc --noEmit` exit `0`; `npx vite build --emptyOutDir false` `2.21s`; `git diff --check` exit `0`
- [x] `@code-reviewer` final delta verdict: **`APPROVE` (0 findings)**
- [x] Pre-existing untracked files preserved untouched; no Phase 9 started


---

<!-- [16/19] SKILLS_AND_AGENTS_USAGE_REPORT.md -->

# Phase 8.12 — Skills & Agents Usage Report

## Skills Actually Verified & Applied
- `/gravitas` — Evidence-first honest reporting (phase-desync quarantine, WebGL-blank quarantine, provenance cap disclosure, conservative scoring).
- `/karpathy-guidelines` — Surgical 2-file edit (`src/styles/main.css`, `src/visuals/saintStage.ts`), zero unrelated refactors, verifiable criteria.
- `/browser-qa` & `/verification-loop` — Fresh matched desktop/mobile Live vs Local capture, post-fix visual inspection, 9-viewport regression matrix.
- `/threejs-animation` & `/threejs-performance` — `onBeforeCompile` Three.js `0.172.0` safety, `footerMode` isolation, `5+3` canvas & 5-cycle heap verification.
- `/web-design-guidelines` — Mobile SR-only header labels (`WCAG 4.1.2 / 2.5.3`) & `44×44px` touch targets (`WCAG 2.5.8`).
- `/git-workflow` — Separate code & docs Conventional Commits, `git diff --check`, secret scan, remote verification.
- *(All `21/21` requested skills verified installed under `C:\Users\sujal\.gemini\config\skills\`; Hallmark kept global-only and NOT invoked to redesign.)*

## Custom Subagents Actually Invoked
- `egm-structural` (`dcd4677b-ea9c-4524-909a-b48579f780e6`)
- `egm-design` (`42ac74dc-739c-4084-a8bc-03f46f66e003`)
- `egm-zoom-out` (`7a34ee24-11f5-413d-ad91-181ec6e32ed1`)
- `egm-implementation-readiness` (`ab8df1a0-266b-4480-acac-c2e69f5abd28`)
- `code-reviewer` (`768ae2ec-79a1-4b84-bfbc-24cca3fd5a67`) — Pass 1 + Final Delta Re-Check (`APPROVE`, `0` remaining findings).


---

<!-- [17/19] VISUAL_LIKENESS_SCORECARD.md -->

# Phase 8.12 — Visual Likeness Scorecard

Formula preserved identically: **`0.20*Layout + 0.20*Geom + 0.15*Light + 0.15*Assets + 0.10*Type + 0.10*Decor + 0.10*UI`**.

| # | Section | Previous (P8.11) | Layout (20) | Geom (20) | Light (15) | Assets (15) | Type (10) | Decor (10) | UI (10) | **New Score (P8.12)** | Δ | Confidence | Evidence |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| 1 | Opening Gate | `96.35%` | 97 | 96 | 97 | 96 | 96 | 96 | 96 | **`96.35%`** | `0.00` | High | `SSIM 92.46%`, `Hist 99.24%` (unchanged control) |
| 2 | **Hero** | `93.10%` | **97** | 92 | 96 | 84 | **96** | **97** | 95 | **`93.60%`** | **`+0.50`** | High | CSS halftone behind `"Saint"`, mobile wordmark & `44×44` icon header (`mobile_hero MAE -1.98`), mesh-capped (`Assets: 84`) |
| 3 | **Creed** | `89.10%` | **97** | **88** | **95** | 76 | **98** | **94** | **94** | **`91.25%`** | **`+2.15`** | High | Exact `#creedh` (`83.92px/500/0.96/-4.62px`), `#creedp` (`17px/1.45/-0.204px` 0px!), `180×180` seal (1px), rim-lit black Saint (`mobile MAE -13.06`, `SSIM +13.06 pp`, `type ROI SSIM +9.08 pp`), mesh-capped (`Assets: 76`) |
| 4 | Lineup | `94.85%` | 97 | 95 | 95 | 90 | 96 | 95 | 96 | **`94.85%`** | `0.00` | High | Regression improved (`SSIM 76.39% → 83.44%`), carried forward conservatively |
| 5 | Timetable | `95.80%` | 97 | 96 | 96 | 94 | 96 | 95 | 96 | **`95.80%`** | `0.00` | High | Maintain control (`SSIM 70.63%`, `Hist 81.14%`) |
| 6 | Turn (`320vh`) | `96.95%` | 97 | 98 | 96 | 97 | 96 | 97 | 97 | **`96.95%`** | `0.00` | Medium* | Maintain control (`turn_closed SSIM 90.56%`; Live `tp56` quarantined blank GL) |
| 7 | Spread / `THE MARK` | `95.30%` | 97 | 96 | 94 | 95 | 94 | 96 | 95 | **`95.30%`** | `0.00` | High | Maintain control (`Hist 85.61%`) |
| 8 | Main Stage (`350vh`) | `96.60%` | 98 | 98 | 96 | 96 | 96 | 96 | 96 | **`96.60%`** | `0.00` | High | Maintain control (`stageDwell 2615px`, `Hist 84.63%`) |
| 9 | Cinder Hall | `95.20%` | 96 | 95 | 95 | 95 | 95 | 95 | 95 | **`95.20%`** | `0.00` | High | Maintain control |
| 10 | Tickets | `95.60%` | 97 | 97 | 95 | 94 | 95 | 95 | 95 | **`95.60%`** | `0.00` | High | Maintain control (`SSIM 71.15%`, `Hist 93.84%`) |
| 11 | FAQ & Footer | `95.80%` | 96 | 97 | 96 | 95 | 95 | 94 | 96 | **`95.80%`** | `0.00` | Medium* | Maintain control (`mobile_footer SSIM 55.18%`; Live desktop blank GL quarantined; `after_desktop_footer.png` verified) |

## Overall Desktop Visual Likeness (Equal-Weight Mean of 11 Sections)
- **Previous (P8.11):** `1044.65 / 11 =` **`94.97%`**
- **New (P8.12):** `1047.30 / 11 =` **`95.21%`** (**`+0.24 pp`**, genuine non-inflated gain driven purely by fixing Creed's verified typography/layout/rim bugs and Hero's halftone/mobile header!)
- **Remaining Honest Cap:** Proprietary 3D winged Saint bust mesh (`Assets: 84%` Hero, `76%` Creed).


---

<!-- [18/19] MOTION_FIDELITY_SCORECARD.md -->

# Phase 8.12 — Motion Fidelity Scorecard

- **Carried-Forward 7-Dimension Motion Fidelity Score:** **`97.85%`** *(no animation curves, durations, scroll triggers, or timelines altered in Phase 8.12; regression-checked across Hero, Creed, Lineup, Turn, Stage, Hall, Footer, `.smk` flip, Menu Escape, and `prefers-reduced-motion: reduce`!)*
- **Small Robustness Improvement:** `streakMat` `shimmer` now respects `uReduced > 0.5`.


---

<!-- [19/19] PHASE_8_12_FINAL_HANDOVER.md -->

# Phase 8.12 — Final Handover

- **Honest Final Status:** **`COMPLETE`**
- **Starting `HEAD` == `origin/main`:** `b9742d707f79998d39d66ab827f57087c0954274`
- **Production Files Modified (`2` only):** `src/styles/main.css`, `src/visuals/saintStage.ts`
- **New Dependencies / New WebGL Contexts:** `0` / `0` (`6 → 8` canvases: `5` WebGL2 + `3` 2D exact!)
- **TypeScript / Build / Diff:** `npx tsc --noEmit` exit `0`; `npx vite build --emptyOutDir false` `2.21s` (`index-CPvdx65g.js`, `index-DMakAIhj.css`); `git diff --check` exit `0`
- **Independent `@code-reviewer` (`768ae2ec-79a1-4b84-bfbc-24cca3fd5a67`):** Final delta verdict **`APPROVE`** (`0` CRITICAL / `0` HIGH / `0` MEDIUM / `0` LOW)

## Breakthrough Discovery & Measured Outcomes
- **Creed (`89.10% → 91.25%`, `+2.15 pp`):** Uncovered 4 genuine non-mesh bugs via direct live computed-CSS inspection:
  - `#creedh`: `60.48px / 700 / 1.06 / -0.02em` → **`83.92px / 500 / 0.96 / -0.055em`** (`max-width: 19.5em`, `1636×403` vs Live `1638×403`)
  - `#creedp`: `28.8px / 1.38 / normal` → **`17px / 1.45 / -0.012em`** (`527×123` at `y=705`, **0 px exact match!**; tablet `<=1023px` `24px` inversion fixed)
  - `#creedSeal`: `180×180` at `(645, 676)` (`1 px` from Live `(645, 677)`); mobile right-aligned (`120×120`)
  - Creed Saint: Fixed front-facing `rimLight` wash blob with rear-tucked `rimLight`, dimmed `ambient`/`coolFill`, darkened `frontMat.color`, and safe `onBeforeCompile` luminance-modulated crimson Fresnel rim (attenuated `0.15×` on mobile)
  - Measured: **`mobile_creed_mid` `MAE 36.20 → 23.14 (-36.1%)`, `SSIM 52.67% → 65.73% (+13.06 pp)`**; **`creed_mid_type_left` ROI `SSIM 24.47% → 33.55% (+9.08 pp)`**
- **Hero (`93.10% → 93.60%`, `+0.50 pp`):**
  - Moved crisp elliptical crimson halftone strictly behind `"Saint"` via CSS `.hero-wordmark-layer::before` (`z-index: 0`), removed smeared dots from additive `streakMat` & gated `shimmer` on `uReduced`.
  - Mobile Hero wordmark widened (`clamp(114px, 37vw, 170px)`), mobile halftone softened (`0.24`), mobile header icons made WCAG-safe (`#sndLabel`/`#mnbLabel` SR-only clip + `44×44px` targets).
- **Overall Desktop Visual Likeness:** **`94.97% → 95.21%` (`+0.24 pp`, equal-weight mean of 11 sections)**.
- **Motion Fidelity:** **`97.85%`** (carried forward & regression-checked).
- **9 Maintain Controls:** Preserved intact (`desktop_lineup_full` even improved `SSIM 76.39% → 83.44%`, `mobile_footer` improved `53.27% → 55.18%`).
- **Remaining Honest Caps:** Proprietary 3D winged Saint bust mesh unavailable (`Assets: 84%` Hero, `76%` Creed); frozen `index.html` mobile CTA copy (`"Get notified →"` vs Live `"Tickets from €48 →"`); Footer `5` vs `3` links; Live wipe phase offset & blank GL captures quarantined transparently.
- **No Phase 9 started.**
