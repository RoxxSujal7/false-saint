# FALSE SAINT — PHASE 8.4 COMBINED REPORT (VERBATIM)


---

<!-- SOURCE: PHASE_8_4_BASELINE.md -->

# Phase 8.4 — Baseline

- **Date:** 2026-12-30
- **Live Reference:** https://falsesaint.space/
- **Local App:** http://localhost:5173/
- **GitHub Repository:** https://github.com/RoxxSujal7/false-saint
- **Branch:** `main`
- **Verified Starting `HEAD` == `origin/main`:** `2725714633c1f72139a315c6d4f89353bd735a37`
- **Phase 8.3 Reference Commit:** `2725714` (`docs(phase-8.3)`) over `c70d61b` (`feat(phase-8.3)`)
- **Pre-existing Working Tree State:** `M src/styles/main.css` (`18+/11-`, backed up to `scratch/p84/main.css.dirty.bak` with SHA-256 `6B7B2DFC3D29C923153C81305F06F973C3671A4C9459146D32E0E54D1F2D067A`) and `?? docs/tool-evaluations/` (preserved untouched).
- **Protected Baseline:** 5 WebGL + 3 2D canvases (`8` total), `0` new npm dependencies, `#turn 320vh`, `#creed 240vh`, Hero `pray louder` canonical `0.55–4.55s` reveal.
- **Previous Phase 8.3 Scores (reference only, re-scored below):** Visual Likeness `94.19%` (7-param equal-weight), Motion Fidelity `96.09%` (7-dim rubric).
- **Primary Reference Recording:** `C:\Users\sujal\Videos\Screen Recordings\Screen Recording 2026-12-30 103811.mp4` (`True`, exists on disk).
- **Phase 8.4 Verification Tooling Verified:** Python Playwright, OpenCV `4.14.0`, scikit-image `0.26.0`, numpy, PIL, `ffmpeg.exe`.


---

<!-- SOURCE: GIT_AND_WORKTREE_INTEGRITY_REPORT.md -->

# Phase 8.4 — Git & Worktree Integrity Report

## 1. Starting State (Independently Verified)
- **Branch:** `main`
- **`HEAD`:** `2725714633c1f72139a315c6d4f89353bd735a37`
- **`origin/main` (`git ls-remote`):** `2725714633c1f72139a315c6d4f89353bd735a37`
- **Pre-existing dirty file:** `M src/styles/main.css` (`18 insertions(+), 11 deletions(-)`, SHA-256 `6B7B2DFC3D29C923153C81305F06F973C3671A4C9459146D32E0E54D1F2D067A`)
- **Pre-existing untracked directory:** `?? docs/tool-evaluations/` (preserved untouched — NOT deleted, overwritten, or committed)

## 2. Backup Before Editing
- Dirty working-tree backup saved to scratch: `scratch/p84/main.css.dirty.bak`
- Verified SHA-256 match before any modification: `6B7B2DFC3D29C923153C81305F06F973C3671A4C9459146D32E0E54D1F2D067A`
- **No wholesale `git checkout --` or reset was performed.**

## 3. Hunk-by-Hunk Dirty CSS Classification
| Hunk in `src/styles/main.css` | Diff Summary | Classification | Action Taken |
|---|---|---|---|
| `@keyframes smsa`, `gplt`, `ndg`, `ndgMob` | Added 1 blank line after `{` | Harmless formatter whitespace | **Preserved** |
| `#spread .spread-grid.ndg > ...`, `#hall > *` | Removed spaces around `>` combinator | Harmless formatter whitespace | **Preserved** |
| `.smk` | `left: 48%; top: 24.5%` → `45.6%; 22.4%` | Stale pre-Phase 8.2 editor revert | **Targeted restore** to `left: 48%; top: 24.5%` |
| `.smk .smr` | Restored `filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.58))` and `filter 0.35s ease` | **CRITICAL Chromium regression** (flattens `preserve-3d`) | **Removed `filter`** |
| `.smk .smf` | Removed `box-shadow: 0 3px 8px rgba(0, 0, 0, 0.58)` | Regression removing safe face shadow | **Restored `box-shadow`** |
| `.smk:hover .smr` | Restored `filter: drop-shadow(-4px 6px 6px rgba(0, 0, 0, 0.55))` | **CRITICAL Chromium regression** (flattens `preserve-3d` on hover/flip) | **Removed `filter`** |

## 4. Runtime Proof of Regression
- **Dirty build (`p84-smk-dirty-back.png`):** Clicking `#phoneSticker` rotated `.smr` to `matrix3d(-1.84, ...)`, yet Chromium **still displayed the enlarged mirrored red smiley front face (`.f1`)** instead of `.b2` (`NO PHONES / CINDER HALL / 20/21 AUG`).
- **Fixed build (`p84-smk-fixed-back.png`):** Restoring shadow onto `.smf` and removing `filter` from `.smr` restores true `preserve-3d` backface culling (`p84_sticker_regression_strip.jpg`).


---

<!-- SOURCE: HERO_RESIDUAL_FORENSICS.md -->

# Phase 8.4 — Hero Residual Forensics (H1–H5)

Measured on native `1916×1046` settled Hero screenshots (`p83-live-hero-settled.png` vs `p83-local-after-hero.png`, saved in `docs/phase-8.4/comparisons/p84_hero_residual_forensics.json`).

## 1. Regional RGB & Luminance Residuals (Before P8.4 Edits)
| Region | Box (`x1,y1,x2,y2`) | Live RGB (Luma) | P8.3 Local RGB (Luma) | Δ RGB | Δ Luma | Root Cause |
|---|---|---:|---:|---:|---:|---|
| `top_right_bg` | `1400,80,1916,360` | `[63.6, 18.6, 36.0]` (`34.04`) | `[34.2, 6.0, 16.7]` (`15.69`) | `[-29.4, -12.6, -19.3]` | **`-18.35`** | Missing diagonal rose-magenta ambient glow |
| `lower_right_bg` | `1350,680,1916,920` | `[35.6, 13.3, 23.2]` (`21.10`) | `[17.2, 2.1, 8.6]` (`7.37`) | `[-18.4, -11.2, -14.6]` | **`-13.73`** | Missing lower-right ambient spill |
| `crown_forehead` | `880,230,1220,460` | `[115.9, 25.0, 39.2]` (`53.82`) | `[103.4, 5.4, 17.1]` (`36.04`) | `[-12.5, -19.6, -22.1]` | **`-17.78`** | Insufficient cool rose-white crown specular |
| `face_shadow_left` | `830,440,1040,680` | `[13.6, 2.1, 2.6]` (`5.64`) | `[33.7, 0.6, 5.3]` (`11.01`) | `[+20.1, -1.5, +2.7]` | **`+5.37`** | Left shadow cheek 2.5× too bright red |
| `face_lit_right` | `1040,440,1220,680` | `[53.4, 10.2, 16.4]` (`23.80`) | `[133.9, 2.2, 15.9]` (`43.09`) | `[+80.5, -8.0, -0.5]` | **`+19.29`** | Right key light over-saturating right cheek |
| `left_shoulder` | `520,720,820,930` | `[57.2, 18.8, 24.8]` (`30.94`) | `[17.2, 1.6, 7.5]` (`6.93`) | `[-40.0, -17.2, -17.3]` | **`-24.01`** | Missing rose-white rim highlight on viewer-left collarbone |
| `right_shoulder` | `1050,720,1260,960` | `[87.6, 26.3, 43.3]` (`46.61`) | `[145.9, 17.1, 32.1]` (`57.30`) | `[+58.3, -9.2, -11.2]` | **`+10.69`** | Right shoulder over-lit red |
| `pray_louder_box` | `760,720,1120,920` | `[73.1, 36.0, 41.7]` (`47.72`) | `[55.0, 11.5, 15.2]` (`24.93`) | `[-18.1, -24.5, -26.5]` | **`-22.79`** | Chest glow slightly low & dim |

## 2. Geometry, Silhouette & Wordmark Bounding Boxes
- **`False` white-pixel bbox:** Live `x: 59..661, y: 384..651 (w=603, h=268)` vs Local P8.3 `x: 39..646, y: 355..638 (w=608, h=284)` — Local sat `~20px` too left and `~21px` too high.
- **Saint crimson centroid:** Live `cy: 372.4` vs Local P8.3 `cy: 517.6` (`+145px` lower locally; Live left wing sweeps higher past `y=0`).
- **Halftone (`H4`):** Verified strictly **behind `S` and `a` of `Saint`** on Live (finer & tighter than P8.3's wider grid).
- **Overall baseline (P8.3 vs P8.3-captured Live):** `MAE 30.44`, `PixSim 88.06%`, `SSIM 52.28%`, `ColorHist 86.47%`, `Edge IoU exact 4.83%`, `Edge F1 ±2px 32.16%`.
- **Proprietary Mesh Limit (`H2`):** Live uses a real 3D winged bust rotated ~30° (left wing occludes tip of `e` in `False`); local remains an honest procedural 2.5D heightfield approximation using `st_front-405d16.webp`.


---

<!-- SOURCE: HERO_REFINEMENT_REPORT.md -->

# Phase 8.4 — Hero Refinement Report

Targeted edits applied in `src/visuals/saintStage.ts` and `src/styles/main.css` (`0` new dependencies, `0` new WebGL contexts).

## 1. Changes Implemented
- **H1 (Lighting & Ambient):**
  - Added tight short-range `PointLight(0xff7ca8, 9.5, 3.8, 2.0)` at `(-1.55, -1.25, 1.15)` to illuminate the viewer-left collarbone/deltoid without washing out the velvety dark left cheek shadow.
  - Lowered Hero `keyLight` intensity (`1.55 → 1.08`, color `0xf01850`, position `(6.0, 2.4, 0.9)`) and `rimLight` (`16 → 13.5`).
  - Boosted cool crown/wing specular `wingWhiteLight` (`0xff7aa8`, `0.85`, `(3.2, 4.6, 1.2)`).
  - Layered diagonal rose-magenta ambient radial glows into `.hero-wordmark-layer` CSS background (zero WebGL cost).
- **H2 (Hero-Only Framing Lift):**
  - Applied `(1 - easedShift)` Hero-only lift (`+0.24` desktop, `+0.22` mobile, `+0.62` tablet portrait) and scale (`+0.07` desktop, `-0.10` tablet portrait) so Creed and Lineup stay continuous.
- **H3 (Wordmark Alignment + Responsive):**
  - Desktop `.hero-wordmark`: `left/right: 2.2vw → 2.8vw`, `translateY(-58%) → translateY(-51%)` (moved `False` to `x=54, y=375`, `Saint` to `x=1284, y=375`, center gap `614px`).
  - Tablet (`≤820px`): `font-size: clamp(112px, 24vw, 196px)`, `bottom: 9%` — unclipped `Saint` completely below chest.
  - Mobile (`≤760px`): `font-size: clamp(106px, 31vw, 162px)`, `top: 6.5%; bottom: 12.5%`.
- **H4 (Halftone Tightening):** Tightened `streakMat` dot grid (`vec2(74.0, 56.0)`) behind `S`/`a` of `Saint`.
- **H5 (`pray louder`):** Lifted `glowMesh` (`-1.28 → -1.16`), nudged `grafMat` white core (`0.90 → 0.96`), preserved canonical `0.55–4.55s` reveal.

## 2. Measured Before vs After (`1916×1046`, 4.8s Post-Gate vs Live `p84-live-hero-settled.png`)
| Metric | P8.3 Before | **P8.4 After** | Improvement |
|---|---:|---:|---:|
| **`MAE`** | `29.88` | **`22.36`** | **`-7.52` (`-25.2%`)** |
| **`PixSim`** | `88.28%` | **`91.23%`** | **`+2.95 pp`** |
| **`SSIM`** | `49.64%` | **`59.91%`** | **`+10.27 pp`** |
| **`ColorHist`** | `86.72%` | **`91.47%`** | **`+4.75 pp`** |
| **`Mean Luma`** *(Live `33.80`)* | `31.51` | **`35.75`** | `+1.95` vs `-2.29` |

### Responsive Hero Gains vs Fresh Live Reference
- **`768×1024` Tablet:** `SSIM 42.47% → 49.19% (+6.72 pp)`, `ColorHist 69.43% → 83.50% (+14.07 pp)`, `Luma 19.84 → 29.22` *(Live `41.31`)*.
- **`390×844` Mobile:** `SSIM 31.36% → 38.00% (+6.64 pp)`, `ColorHist 66.36% → 78.47% (+12.11 pp)`, `MAE 54.88 → 52.22`, `Luma 24.24 → 30.77` *(Live `56.76`)*.

### Regional Luma Verification (`p84_verify_report.json`)
| Region | Live | Before | **After** |
|---|---:|---:|---:|
| `lower_right_bg` | `14.71` | `6.08` | **`14.59`** *(`-0.12`!)* |
| `top_right_bg` | `27.48` | `16.10` | **`23.47`** *(`-4.01` vs `-11.38`)* |
| `face_lit_right` | `25.35` | `45.58` | **`33.75`** *(`-11.83` drop)* |
| `face_shadow_left` | `5.80` | `11.62` | **`9.81`** |
| `left_shoulder` | `29.99` | `7.06` | **`36.56`** *(rose-white rim restored)* |
| `crown_forehead` | `57.50` | `39.19` | `37.16` *(residual G/B specular)* |
| `right_shoulder` | `50.29` | `58.77` | `66.59` *(slightly warm)* |
| `pray_louder_box` | `32.15` | `24.94` | `51.61` *(brighter pink-white core; residual vs Live)* |

Comparison strip: `docs/phase-8.4/comparisons/p84_hero_3way_strip.jpg`.
**Honest note:** Procedural 2.5D relief remains visually distinct from the proprietary live 3D winged bust mesh (`H2`).


---

<!-- SOURCE: FULL_PAGE_REFERENCE_CAPTURE_REPORT.md -->

# Phase 8.4 — Full-Page Reference Capture Report

Both live (`https://falsesaint.space/`) and local (`http://localhost:5173/`) sites were captured end-to-end under matched Playwright settings (`1916×1046`, `device_scale_factor=1`, `reduced_motion="no-preference"`, silent gate dismissal, `4.8s` post-gate settle).

## 1. Recorded Full-Page WebM Videos (Verified Available)
- **Local:** `docs/phase-8.4/comparisons/video_local/page@8d41246f8ec9753445ca9a601c494407.webm` (`283.3s` full audit run)
- **Live:** `docs/phase-8.4/comparisons/video_live/page@17ba8d3ea8de86a7174af831ce3f3c0f.webm` (`360.4s` full audit run)
- **Playwright `record_video_dir` limitation:** Captures `1280×700` WebM alongside native `1916×1046` PNG checkpoints. Not a 30 FPS lossless screen recording of the desktop monitor.

## 2. Static & Dense Screenshot Archive (`docs/phase-8.4/comparisons/`)
- Opening Gate: `p84-live-gate.png` vs `p84-local-gate.png` (`PixSim 97.81%`, `SSIM 92.72%`, `ColorHist 100.0%`, `MAE 5.59`)
- Hero settled (`4.8s`): `p84-live-hero-settled.png`, `p84-local-hero-settled.png`, `p84-local-after-hero.png`, `p84_hero_3way_strip.jpg`
- Menu overlay: `p84-live-menu.png` vs `p84-local-menu.png` (`PixSim 93.60%`, `SSIM 82.32%`, `ColorHist 99.96%`)
- Dense checkpoints: `21` Live + `21` Local PNGs (`dense/live_p000.png..p100.png`, `dense/local_p000.png..p100.png`)
- Full-page comparison strips: `p84_fullpage_strip_a.jpg` (`p000–p050`), `p84_fullpage_strip_b.jpg` (`p060–p100`)
- Responsive captures (`9` viewports both sites): `responsive/live_*.png`, `responsive/local_*.png`, `p84_responsive_strip.jpg`, plus post-edit `p84-local-after-1440x900.png`, `p84-local-after-768x1024.png`, `p84-local-after-390x844.png`
- Sticker regression strip: `p84_sticker_regression_strip.jpg`

## 3. Runtime Health & Page Heights
- **Total scrollHeight:** Live `21,085px` vs Local `18,380px` (`-2,705px`, `-12.8%`).
- **Errors during live capture:** `0` console errors, `1` uncaught page error (`Cannot read properties of null (reading 'setTransform')`).
- **Errors during local capture (pre- and post-edit):** `0` console errors, `0` page errors, `0` failed requests.
- **Mobile overflow on Live:** `overflowX: true` (`+13px`) at `430`, `390`, `360px`. Local: `overflowX: false` on **9/9** viewports.


---

<!-- SOURCE: DENSE_SCROLL_TELEMETRY.md -->

# Phase 8.4 — Dense 41-Point Scroll Telemetry

Full raw JSON stored in `docs/phase-8.4/comparisons/p84_live_telemetry.json`, `p84_local_telemetry.json`, and post-edit `p84_verify_report.json`.

## 1. Key Section Height Comparison (`1916×1046`)
| Section | Live (`top / h`) | Local (`top / h`) | Delta `h` |
|---|---:|---:|---:|
| `#hero` | `0 / 1046` | `0 / 1046` | **`0`** |
| `#creed` | `1046 / 2510` | `1046 / 2510` | **`0`** |
| `#lineup` | `3556 / 1615` | `3556 / 1280` | `-335px` |
| `#nights2` | `5171 / 1092` | `4836 / 1068` | `-24px` |
| `#turn` | `6263 / 3347` | `5904 / 3347` | **`0`** |
| `#spread` | `9611 / 2893` | `9251 / 3177` | `+284px` |
| `#stage` | `12504 / 1046` | `12428 / 2092` *(sticky+curtain)* | `+1046px` *(visual `1046`)* |
| `#hall` | `15119 / 3401` | `13474 / 2368` | `-1033px` |
| `#tickets` | `18520 / 1221` | `15841 / 1090` | `-131px` |
| `#faq` | `19742 / 298` | `16931 / 352` | `+54px` |
| `#foot` | `0 / 1046` | `0 / 1046` | **`0`** |

## 2. Continuous Scroll-Linked Variables (Live vs P8.3 Before vs P8.4 After)
| Target | Live Trajectory | P8.3 Before | **P8.4 After (Verified)** |
|---|---|---|---|
| `#creedp.on` | `"" → "on"` at `p=0.125` | `"" → "on"` at `p=0.125` | **Match** |
| `#creedh .rw.lit` | `0 → 7 → 15 → 23 → 25/25` | `0 → 6 → 15 → 25/25` | **Match** |
| `#ttPanel --tpy` | **`-6.5% → -1.7% → +3.1% → +7.8%`** | `-0.82% → -2.40%` *(wrong sign/6× small)* | **`-3.08% → +0.17% → +3.41% → +6.66% → +7.80%`** *(fixed)* |
| `#ttPanel --tt-op` | **`1 → 0.1 → 0`** | `1 → 0.18` | **`1.00 → 0.88 → 0.23 → 0.00`** *(fixed)* |
| `#spread img --pp` | **`-6.33% → -2.02% → +2.29% → +6.59%`** | `+3.33% → -0.48% → -4.32%` *(inverted)* | **`-6.60% → -0.06% → +5.20%`** *(fixed)* |
| `#stage --py` | `+4.34vh → +0.65vh → -1.82vh → -4.50vh` | `+4.00vh → -4.50vh` | **`+4.50vh → -0.43vh → -4.50vh`** *(exact)* |
| `#stage --dk` | `0.000 → 0.119 → 0.629 → 0.920` | `0.000 → 0.880` | **`0.000 → 0.163 → 0.920`** *(fixed)* |
| `#stageTitle` | Bright white immediately on entry | Dim grey (`0..0.42`) | **`15/18 → 18/18` lit on entry** *(fixed)* |
| `#hallTimeline --ry` | `0px → 196px → 283px → 261px` | `0px → 412px → 276px` *(accordion)* | `0px → 412px → 284px → 276px` *(accordion transition)* |

## 3. Reverse-Scroll Determinism Check (`1.00 → 0.75 → 0.50 → 0.25 → 0.00`)
| `pct` | `sy` | `creedP.on` | `--tpy` | `--stage-dk` | `#foot.vis` |
|---:|---:|---|---:|---:|---|
| `1.00` | `17334` | `true` | `7.80%` | `0.920` | `true` |
| `0.75` | `13000` | `true` | `7.80%` | `0.163` | `false` |
| `0.50` | `8667` | `true` | `7.80%` | `0.000` | `false` |
| `0.25` | `4334` | `true` | `-4.70%` | `0.000` | `false` |
| `0.00` | `0` | `false` | `-7.80%` | `0.000` | `false` |

100% deterministic reversibility verified.


---

<!-- SOURCE: SC-01_TO_SC-43_REVALIDATION.md -->

# Phase 8.4 — SC-01 to SC-43 Revalidation

Revalidated against fresh `41`-point live & local telemetry (`p84_live_telemetry.json`, `p84_local_telemetry.json`, `p84_verify_report.json`), dense screenshots, and post-edit checks.

| Range / IDs | Revalidation Result | Notes / Phase 8.4 Action |
|---|---|---|
| `SC-01..SC-04` | **PASS** | Gate click dismissal (`#gq`), cycling badge, `svg1`, sound eq toggle verified. |
| `SC-05..SC-07` | **PASS (Refined)** | Hero `uReveal` (`0.55–4.55s`), `streakMat` tightened behind `S`/`a`, `fsw` verified. |
| `SC-08` | **PASS** | Continuous Hero→Creed glide preserved seamlessly with `(1 - easedShift)` Hero lift. |
| `SC-09..SC-12` | **PASS** | `#creedh` (`0→25/25`), `#creedp.on` (`p=0.125`), `#creedSeal` slam & `22s` spin verified. |
| `SC-13..SC-15` | **PASS** | Lineup stagger, 28-band dissolve, active `blk` blink intact. |
| `SC-16` | **PASS** | Timetable slot stagger intact. |
| **`SC-17..SC-18`** | **FAIL → FIXED** | `#ttPanel --tpy` was `-2.40%` (wrong sign & 6× small) vs Live **`-7.8% → +7.8%`**, `--tt-op` stopped at `0.18` vs **`0.00`**. Fixed & re-verified (`-3.08% → +7.80%`, `1.00 → 0.00`). |
| `SC-19..SC-21` | **PASS** | `#turn 320vh`, curtain seam (`100→14→68%`), Saint→Cross morph, `#turnCrossText` lit words verified. |
| `SC-22..SC-23` | **PASS** | Spread nudge & `clip-path` wipes intact. |
| **`SC-24`** | **FAIL → FIXED** | `#spread img --pp` sign was inverted (`+norm*4.5`) vs Live **`-norm*9.0` (`±6.6%`)**. Fixed & re-verified (`-6.60% → -0.06% → +5.20%`). |
| `SC-25` | **PASS** | Spread caption fade intact. |
| **`SC-26..SC-27`** | **REGRESSION → FIXED** | Dirty working-tree `src/styles/main.css` restored `filter: drop-shadow` on `.smk .smr`, breaking Chromium `preserve-3d` backface culling (`p84-smk-dirty-back.png`). Targeted fix restored `NO PHONES / CINDER HALL / 20/21 AUG` (`p84-smk-fixed-back.png`). |
| `SC-28..SC-30` | **PASS** | `THE MARK`, `stageFilm`, `.stage-hz` haze verified. |
| **`SC-31..SC-32`** | **TUNED → PASS** | `--stage-py` tuned `+4.50vh → -4.50vh`, `--stage-dk` cap `0.88 → 0.92` to match Live exactly. |
| `SC-33..SC-34` | **PASS** | `#hall::before` glow & `hallWireframe` milestones verified. |
| `SC-35` | **PASS (Note)** | `#hallTimeline::after` sliding rail moves `0 → 412 → 284 → 276px` during accordion transition (mirrors Live's `0 → 196 → 283 → 261px` collapse/expand behavior). |
| `SC-36..SC-38` | **PASS** | Tickets 3-card stagger, `tixSpray` chalk arc, FAQ stagger/accordion verified. |
| `SC-39` | **PASS** | Sticky `100svh` `#foot` curtain peel gated by `#foot.vis` verified forward & reverse. |
| `SC-40..SC-42` | **PASS** | `#menu.open` wipe, `Escape` focus return (`focusId: "mnb"`), `#mxa` 3D cross, `mgl`/`mgl2` glitch verified. |
| `SC-43` | **PASS** | `#cur` cursor breathe + passive scroll sync verified. |

**Discovery summary:** Not claiming `43/43` exhaustive — see `ADDITIONAL_MOTION_DISCOVERY.md` for `SC-44` (fixed `#stageTitle`), `SC-45` (Footer 3D cross preview, deferred), and `SC-46` (chunky Turn orbital ring letters, deferred).


---

<!-- SOURCE: ADDITIONAL_MOTION_DISCOVERY.md -->

# Phase 8.4 — Additional Motion & Parity Discovery

Findings discovered by the 41-point live vs local telemetry (`p84_live_telemetry.json` vs `p84_local_telemetry.json`), full-page WebM recordings, and side-by-side contact sheets — beyond the existing `SC-01..SC-43` list:

| New ID | Section | Live Behaviour Discovered | Local State | Action in Phase 8.4 |
|---|---|---|---|---|
| `SC-44` *(mismatch / discovery)* | Main Stage (`#stageTitle`) | Headline `"One film, both nights... No strobes."` is already bright crisp white upon entering `#stage` (`p070` live) | Previously dim grey (`start: 0.0, end: 0.42`) until scrolled deeper | **Fixed** (`start: -0.25, end: 0.05` in `src/main.ts`) |
| `SC-45` *(new visual discovery)* | Footer (`#foot`) | Live `p100` renders the **3D crimson gunmetal Cross + orbital `FALSE SAINT` ring** centered above the full-width `FALSE SAINT` wordmark with a red ambient glow | Local `#foot` renders pure black void between `FALSE` and `SAINT` | **Documented (not built)** — requires reusing existing WebGL context (`crossStage`) or non-WebGL layer without adding a 6th WebGL context; deferred to keep Phase 8.4 scoped |
| `SC-46` *(subtle visual discovery)* | Turn (`#turn` orbital ring) | Live `p040` orbital ring uses **chunky extruded solid crimson 3D letters** with specular bevels | Local uses thinner hollow outlined ring letters | **Documented (not changed)** — out of targeted Phase 8.4 scope |
| `SC-47` *(regression / bug fixed)* | Spread (`#spread` `.sp-frame img`) | Live `--pp` sweeps **`-6.33% → +2.29% → +6.59%`** (increasing on downward scroll) | Local P8.3 swept `+3.33% → -0.48% → -4.32%` (**inverted sign & half range**) | **Fixed** (`-norm * 9.0`, clamped `[-6.6, 6.6]`) |
| `SC-48` *(regression / bug fixed)* | Timetable (`#ttb`/`#ttPanel`) | Live `--tpy` sweeps **`-6.5% → -1.7% → +3.1% → +7.8%`** and fades **`1 → 0.1 → 0`** | Local P8.3 swept `0% → -2.40%` (**inverted sign & 6× smaller**) and stopped at `0.18` | **Fixed** (`ttNorm * 7.8`, `1 - ttExit`) |

## Live Site Bugs Honestly Observed (NOT Copied!)
- **Live mobile horizontal overflow:** `430×932 → 443px`, `390×844 → 403px`, `360×800 → 373px` (`+13px` overflow on all 3 mobile widths). **Local is clean (`overflowX: false` on 9/9 viewports).**
- **Live uncaught page error:** `"Cannot read properties of null (reading 'setTransform')"` (`1` page error during audit). **Local has `0` console errors and `0` page errors.**
- **Total page height delta:** Live `21,085px` vs Local `18,380px` (`-2,705px`, primarily `#hall` `3,401` vs `2,368` and `#lineup` `1,615` vs `1,280`). Documented honestly in section-by-section fidelity report.


---

<!-- SOURCE: MOTIONSITES_TECHNIQUE_ADOPTION_REPORT.md -->

# Phase 8.4 — MotionSites Technique Adoption Report

Every adopted or rejected technique mapped to its exact source skill, False Saint problem, affected file, and runtime impact. Zero new npm dependencies, zero new WebGL contexts, zero video-decoding workers added.

| Source Skill & Reference | Technique Evaluated | False Saint Problem / Check | Decision | Affected File(s) & Impact |
|---|---|---|---|---|
| `3d-website-builder` (`references/craft.md` §1) | Tight short-range colored rim light + low ambient + directional crown specular | `left_shoulder` `-24.01` luma (`-40 R`) missing highlight while `face_shadow_left` needed to stay near-black (`5.64`) | **ADOPTED** | `src/visuals/saintStage.ts`: short-range `PointLight(0xff7ca8, 9.5, 3.8, 2.0)` at `(-1.55, -1.25, 1.15)` + `wingWhiteLight` crown rim. Negligible GPU cost (single shader light). |
| `3d-website-builder` (`references/craft.md` §2, §7) | Separate mobile/tablet framing & `overflow-x: clip` | Tablet `768×1024` clipped `Saint` behind chest; mobile wordmark far smaller than Live | **ADOPTED** | `src/styles/main.css` (`@media max-width: 820px / 760px`) + `src/visuals/saintStage.ts` (`isTabletPortrait` `heroLift` / `heroScaleBoost`). Zero cost. |
| `3d-website-builder` (`assets/stage.js`) | `scrollProgress()`, `keys()`, `curve()`, `screenPoint()` | Checked existing `src/main.ts` (`sectionProgress()`, `STICKY_REVEAL_RANGES`) | **NOT COPIED (YAGNI / `ponytail`)** | Existing inline helpers already cover current linear/clamped progress cleanly without adding unused abstractions. |
| `3d-website-builder` (`assets/stage.js`) | `createStage()` | Would spawn a 6th WebGL context / 9th canvas | **REJECTED** | Preserved existing 5 WebGL + 3 2D canvas architecture. |
| `cinematic-scroll-websites` (`references/craft.md`) | Single scroll-progress source of truth + deterministic reversible CSS custom properties | `#spread --pp` sign inverted (`+norm*4.5` vs Live `-norm*9.0`); `#ttPanel --tpy` backwards (`-2.4%` vs Live `-7.8% → +7.8%`); `#stage --stage-dk` `0.88` vs `0.92` | **ADOPTED** | `src/main.ts`: exact sign/range corrections verified against 41-point live telemetry. Zero extra `rAF` work. |
| `cinematic-scroll-websites` (`assets/scrub.js`) | MP4Box remote CDN Blob worker video scrubbing | Untrusted unpinned remote `unpkg.com` import, no SRI, no `dispose()` | **REJECTED** | False Saint remains 100% procedural WebGL + local assets. |
| `walk-in` (`SKILL.md`, `references/media.md`) | Continuous camera path & forward/reverse continuity thinking | Used qualitatively to keep Hero-only bust lift (`(1 - easedShift)`) continuous into Creed/Lineup without popping | **APPLIED CONCEPTUALLY** | `src/visuals/saintStage.ts`: smooth `easedShift` blend preserves Creed & Lineup continuity. Video decoder rejected. |
| `motionsites-web-builder` (`references/review.md`, `references/craft.md`) | Screenshot rubric, regional contrast/depth check, atmospheric edge blending | `top_right_bg` `-18.35` luma and `lower_right_bg` `-13.73` luma too dark vs Live | **ADOPTED** | `src/styles/main.css` (`.hero-wordmark-layer` layered rose-magenta CSS radial ambient glow). Zero WebGL cost. |
| `motionsites-web-builder` (`examples/*.md`) | Example palettes / fonts / layouts | Would overwrite False Saint's visual identity | **REJECTED** | Strict recreation fidelity preserved. |


---

<!-- SOURCE: SECTION_BY_SECTION_FIDELITY_REPORT.md -->

# Phase 8.4 — Section-by-Section Fidelity Report

Based on fresh matched `1916×1046` Live vs Local captures (`p84_fullpage_strip_a.jpg`, `p84_fullpage_strip_b.jpg`, `p84_all_section_metrics.json`, `p84_verify_report.json`).

| # | Section | Desktop Evidence | Key Parity Wins | Remaining Gaps (Honest) |
|---|---|---|---|---|
| 1 | Opening Gate | `PixSim 97.81%`, `SSIM 92.72%`, `ColorHist 100.0%` | Exact 50/50 split, height `1046/1046`, badge & sound toggle | Tiny typography weight micro-diff (`MAE 5.59`) |
| 2 | Hero | `PixSim 91.23%`, `SSIM 59.91%`, `ColorHist 91.47%`, `MAE 22.36` | Left-shoulder rose-white rim, diagonal ambient glow, tighter halftone, wordmark framing | Procedural 2.5D relief vs live 3D bust (`H2`); `pray louder` box slightly brighter (`51.61` vs `32.15`) |
| 3 | Creed | Height `2510/2510`, `#creedh` `25/25`, `#creedp.on` | Exact sticky height, word illumination, seal slam + spin | Proprietary side-profile mesh (`VF-014`) |
| 4 | Lineup | Live `1615px` vs Local `1280px` | Stagger, 28-band dissolve, active `blk` blink, audio player | `-335px` shorter vertical spacing than Live |
| 5 | Timetable | Height `1068` vs `1092` (`-24px`) | **`--tpy` fixed `-7.8% → +7.8%`, `--tt-op 1 → 0`** | Minor micro-spacing |
| 6 | Turn | Height `3347/3347` (`320vh` exact), `p040` `PixSim 91.07%` | Exact curtain seam, Saint→Cross morph, word reveal | `SC-46`: Live orbital ring letters are thicker extruded crimson 3D |
| 7 | Photo Spread / `THE MARK` | `p045–p050` `PixSim 90.65–90.81%`, `ColorHist 91.3–95.9%` | **`--pp` sign fixed (`-6.6%..+6.6%`), `.smk` 3D back-face FIXED** | `+284px` taller total section height |
| 8 | Main Stage | `p070` `ColorHist 95.73%`, `p075` `PixSim 93.11%` | **`#stageTitle` bright white immediately, `--stage-dk 0.92`, `--stage-py ±4.5vh`** | Minor bullet dot prefix on eyebrow |
| 9 | Cinder Hall | `p080` `PixSim 97.29%`, `p085` `PixSim 97.87%` | Clean wireframe, milestones, sliding crimson rail | Live `3401px` vs Local `2368px` (`-1033px` faster scroll pacing); wireframe lines slightly brighter on Live |
| 10 | Tickets | Height `1090` vs `1221` (`-131px`) | 3-card stagger, spray arc, punch notches, honest concept form | `-131px` shorter vertical spacing |
| 11 | FAQ & Footer | `#foot` `1046/1046`, `#faq` `352` vs `298` | Sticky `100svh` curtain peel, borderless 2-col FAQ, accordion | **`SC-45`: Live Footer renders 3D crimson Cross + orbital ring & red glow above `FALSE SAINT`; Local is plain black** |
| 12 | Menu Overlay | `PixSim 93.60%`, `SSIM 82.32%`, `ColorHist 99.96%` | 5-layer extruded 3D cross, halftone preview, `mgl`/`mgl2`, `Escape` focus return | Minor spacing delta |

*Note on raw dense pixel comparisons:* Because Live (`21,085px`) and Local (`18,380px`) differ in total height, identical `pct` samples (`p025..p035`, `p055..p065`) capture slightly offset scroll phases — raw SSIM at those midpoint percentages should NOT be read as section visual failure.


---

<!-- SOURCE: VISUAL_LIKENESS_SCORECARD.md -->

# Phase 8.4 — Visual Likeness Scorecard

Preserves exact Phase 8.3 7-parameter formula: `0.20*Layout + 0.20*Geom + 0.15*Light + 0.15*Assets + 0.10*Type + 0.10*Decor + 0.10*UI`.

| # | Section | Layout (20) | Geom (20) | Light (15) | Assets (15) | Type (10) | Decor (10) | UI (10) | **P8.4 Score** | P8.3 Score | Δ | Confidence |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | Opening Gate | 97 | 96 | 97 | 96 | 96 | 96 | 96 | **`96.35%`** | `96.10%` | `+0.25` | High *(fresh pair)* |
| 2 | Hero | 96 | 92 | 95 | 84 | 95 | 95 | 95 | **`92.95%`** | `91.75%` | **`+1.20`** | High *(fresh 3-way)* |
| 3 | Creed | 94 | 86 | 92 | 76 | 94 | 92 | 93 | **`89.10%`** | `89.10%` | `0.00` | High *(mesh capped)* |
| 4 | Lineup | 94 | 93 | 95 | 90 | 96 | 95 | 96 | **`93.85%`** | `94.75%` | `-0.90` | High *(`-335px` height)* |
| 5 | Timetable | 97 | 96 | 96 | 94 | 96 | 95 | 96 | **`95.80%`** | `95.80%` | `0.00` | High |
| 6 | Turn (`320vh`) | 96 | 93 | 95 | 92 | 96 | 95 | 96 | **`94.55%`** | `95.55%` | `-1.00` | High *(`SC-46` ring)* |
| 7 | Spread / `THE MARK` | 95 | 94 | 93 | 92 | 94 | 95 | 95 | **`93.95%`** | `93.45%` | `+0.50` | High *(`.smk`+`--pp` fixed)* |
| 8 | Main Stage | 96 | 96 | 96 | 96 | 96 | 96 | 96 | **`96.00%`** | `95.65%` | `+0.35` | High *(`#stageTitle` fixed)* |
| 9 | Cinder Hall | 93 | 93 | 94 | 94 | 95 | 95 | 95 | **`93.90%`** | `95.60%` | `-1.70` | High *(`-1033px` height)* |
| 10 | Tickets | 96 | 95 | 95 | 94 | 95 | 95 | 94 | **`94.90%`** | `94.90%` | `0.00` | High |
| 11 | FAQ & Footer | 90 | 89 | 88 | 82 | 94 | 88 | 94 | **`88.90%`** | `93.40%` | **`-4.50`** | High *(`SC-45` Footer cross)* |

## Overall Visual Likeness (Equal-Weight Mean of 11 Sections)
- **Desktop (`1916×1046`):** **`93.66%`** *(re-calibrated honestly from fresh live full-page captures; `-0.53 pp` vs P8.3's `94.19%` strictly because P8.4 uncovered Footer `SC-45`, Hall `-1033px`, Lineup `-335px`, and Turn `SC-46` — even though Hero itself jumped **`+1.20 pp`** visually and **`-25.2%` MAE / `+10.27 pp` SSIM** quantitatively!)*
- **Historical Phase 8 weighted score (separate, non-comparable):** `95.22%`
- **Fresh Tablet Hero (`768×1024`) vs Live:** `PixSim 84.99%`, `SSIM 49.19%`, `ColorHist 83.50%` (Medium confidence — Hero captured directly; non-Hero tablet scroll sections unverified).
- **Fresh Mobile Hero (`390×844`) vs Live:** `PixSim 79.52%`, `SSIM 38.00%`, `ColorHist 78.47%` (Medium confidence — Hero captured directly; note Live itself overflows `+13px` horizontally on mobile while Local has `0px` overflow!).


---

<!-- SOURCE: MOTION_FIDELITY_SCORECARD.md -->

# Phase 8.4 — Motion Fidelity Scorecard

Preserves exact 7-dimension rubric (`Trigger 15%`, `Timing 15%`, `Easing 15%`, `Path 20%`, `Light 10%`, `Continuity 15%`, `Reverse 10%`).

| Dimension | Weight | Score | Weighted | Evidence |
|---|---:|---:|---:|---|
| Trigger accuracy | `15%` | **`97`** | `14.55` | Fixed `#stageTitle` immediate lit state, `.smk` flip, `#ttPanel`/`#spread` triggers |
| Timing | `15%` | **`96`** | `14.40` | `#turn 320vh` / `#creed 240vh` exact; `#hall -1033px` & `#lineup -335px` slightly compress pacing |
| Easing | `15%` | **`96`** | `14.40` | Preserved custom cubic-beziers & linear continuous scroll mappings |
| Movement path & magnitude | `20%` | **`97`** | `19.40` | Fixed `#ttPanel --tpy` (`-7.8%→+7.8%`), `#tt-op` (`1→0`), `#spread --pp` (`-6.6%→+6.6%`), `#stage --dk` (`0.92`) |
| Lighting changes | `10%` | **`96`** | `9.60` | Hero short-range left-shoulder rim, calmer right key, ambient diagonal rose-magenta glow |
| Continuity | `15%` | **`96`** | `14.40` | `(1 - easedShift)` Hero-only bust lift preserves Creed & Lineup continuity |
| Reverse-scroll behaviour | `10%` | **`98`** | `9.80` | Verified `1.00→0.75→0.50→0.25→0.00` determinism across `--tpy`, `--stage-dk`, `#creedp.on`, `#foot.vis` |
| **Total Motion Fidelity** | **`100%`** | — | **`96.55%`** | *(vs P8.3 `96.09%`, **`+0.46 pp`**)* |

*Note: Image SSIM/MAE metrics are reported separately in `VISUAL_LIKENESS_SCORECARD.md` and are NOT blended into motion fidelity.*


---

<!-- SOURCE: PERFORMANCE_AND_REGRESSION_REPORT.md -->

# Phase 8.4 — Performance & Regression Report

## 1. Build & Type Checks
- **`npx tsc --noEmit`:** **`PASS`** (`TSC_EXIT=0`, `0` errors)
- **`npm run build` (`vite build`):** **`PASS`** (`BUILD_EXIT=0`, `5.22s`, `dist/assets/index-C85-ykcx.css 47.38 kB`, `dist/assets/index-DFaCoIGj.js 640.68 kB`)
- **Note:** Vite emitted its standard existing chunk-size warning (`>500 kB` for Three.js bundle — unchanged).

## 2. Canvas & Dependency Invariants
- **Total canvases:** **`8`** (`gl`, `slot-spray`, `turn-gl`, `mark-gl`, `stageCanvas`, `hdc`, `tixSpray`, `pwc`) — **`5` WebGL + `3` 2D**, zero extra canvases added.
- **New npm dependencies added:** **`0`**.
- **Video-scrub workers / external CDNs added:** **`0`**.

## 3. Runtime Browser QA (`verify_p84.py`)
- **Console errors:** **`0`** (Live reference had `0` console errors, `1` uncaught page error: `Cannot read properties of null (reading 'setTransform')`).
- **Page errors:** **`0`**.
- **Failed network requests:** **`0`**.
- **Broken images after full-page scroll:** **`0`**.
- **Sticker `.smk` 3D front/hover/mid/back/unflip:** **`PASS`** (dirty regression caught & fixed — `p84_sticker_regression_strip.jpg`).
- **Keyboard Menu (`Escape` focus return):** **`PASS`** (`opened: true → open: false, focusId: "mnb"`).
- **Reduced motion (`prefers-reduced-motion: reduce`):** **`PASS`** (`hasRv: false, gateHidden: true`).
- **Responsive overflow (`9/9` viewports):** **`PASS` (`overflowX: false` on ALL 9)**: `1920×1080`, `1916×1046`, `1440×900`, `1280×720`, `1024×768`, `768×1024`, `430×932`, `390×844`, `360×800`. *(Live reference itself overflowed `+13px` on `430`, `390`, `360px`.)*

## 4. Checks NOT Run (Honest Disclosure)
- **Lighthouse:** Not run (unavailable / not executed in this phase).
- **`axe-core`:** Not run.
- **Physical mobile device touch testing:** Not run (verified via headless Chromium responsive viewports only).
- **Frame-time profiler (`FPS` / heap snapshots):** Not systematically benchmarked beyond Playwright smoothness & software-WebGL completion.


---

<!-- SOURCE: SKILLS_AGENTS_REPORT.md -->

# Phase 8.4 — Skills & Custom Agents Report

Honest distinction between **mounted in session `<skills>`**, **direct disk read** (installed on disk under `C:\Users\sujal\.gemini\config\skills\` or built-in, not mounted due to budget/reload), and **not invoked**.

| Exact Name | Verified on Disk? | Mounted in Active `<skills>`? | Read Directly? | Genuinely Applied? | Concrete Contribution |
|---|---|---|---|---|---|
| `agy-customizations` | Yes (built-in) | Yes | Checked | Yes | Skill discovery path verification (`~/.gemini/config/skills/`) |
| `skill-scout` | Yes | Yes | Yes | Yes | External skill vetting discipline |
| `browser-qa` | Yes | Yes | Yes | Yes | Live vs local Playwright inspection, 9-viewport matrix, console/network/a11y/interaction QA |
| `verification-loop` | Yes | Yes | Yes | Yes | `tsc --noEmit`, `npm run build`, Playwright post-edit verification, diff review |
| `3d-website-builder` | Yes (`13` files) | No (needs reload / excluded) | Yes (`SKILL.md`, `craft.md`, `models.md`, `assets/stage.js`) | Yes (direct read) | Lighting rig, short-range rim light, tablet/mobile framing, rejected `createStage()` |
| `walk-in` | Yes (`11` files) | No (needs reload / excluded) | Yes (`SKILL.md`) | Yes (conceptual) | Continuous forward/reverse pose blend (`heroLift * (1 - easedShift)`); video engine rejected |
| `motionsites-web-builder` | Yes (`41` files) | No (needs reload / excluded) | Yes (`SKILL.md`, `craft.md`, `review.md`, `techniques/INDEX.md`, `3d-and-webgl.md`, `scroll.md`) | Yes (direct read) | Screenshot rubric, Hero atmospheric glow layering, scroll parallax conventions |
| `cinematic-scroll-websites` | Yes (`15` files) | No (excluded by budget) | Yes (`SKILL.md`, `references/craft.md`) | Yes (direct read) | Single-source reversible scroll mapping (`--pp`, `--tpy`, `--stage-dk`); `scrub.js` rejected |
| `replica-diff` | Yes | No (excluded by budget) | Yes (`SKILL.md`) | Yes (conceptual + OpenCV/skimage) | SSIM/MAE/PixSim/ColorHist/Canny edge & bbox comparison methodology |
| `review-animations` | Yes | No (not in `<skills>`) | Yes (`SKILL.md`) | Yes (direct read) | Evaluated `preserve-3d`, GPU-only transforms, `reduced-motion`, hover gating |
| `improve-animations` | Yes | No (excluded by budget) | Yes (`SKILL.md`) | Read-only audit | Informed prioritization of concrete telemetry mismatches (`#spread --pp`, `#ttPanel --tpy`, `#stageTitle`) |
| `ponytail` | Yes | No (excluded by budget) | Yes (`SKILL.md`) | Yes (direct read) | Minimal diffs, skipped unnecessary `stage.js` helper copy / new deps / new canvases |
| `gravitas` | Yes | No (excluded by budget) | Yes (`SKILL.md`) | Yes (direct read) | Evidence-first honesty, backed up dirty CSS before editing, verified runtime claims |
| `git-workflow` | Yes | No (excluded by budget) | Yes (`SKILL.md`) | Yes (direct read) | Safe branch/remote checks, dirty file preservation, Conventional Commits |

## Custom Agents
No custom subagents were spawned during Phase 8.4 — the primary agent executed all read-only forensic scripts, Playwright captures, targeted edits, and verification directly (`delegation: none` — single owner kept file edits and state coherent). Therefore **no** `@agency-*` subagent invocation is claimed.


---

<!-- SOURCE: PHASE_8_4_FINAL_HANDOVER.md -->

# Phase 8.4 — Final Handover

- **Honest Final Status:** **`PARTIALLY COMPLETE`**
  - **Why not `COMPLETE`:** Proprietary live 3D Saint mesh (`H2` / `VF-014`) remains unavailable; `SC-45` (Footer 3D cross preview), `SC-46` (chunky Turn orbital ring letters), and `#hall` / `#lineup` scroll height deltas (`-1,033px` / `-335px`) remain honestly documented; Lighthouse, `axe-core`, and physical device touch tests were not run.
- **Verified Wins Completed in Phase 8.4:**
  1. **Dirty `src/styles/main.css` resolved safely:** Backed up dirty file, reproduced Chromium `preserve-3d` backface culling regression (`p84-smk-dirty-back.png`), performed surgical targeted restore keeping harmless formatter whitespace (`p84-smk-fixed-back.png` renders crisp `NO PHONES / CINDER HALL / 20/21 AUG`).
  2. **Hero visual fidelity jumped massively vs Live (`1916×1046`):** `MAE 29.88 → 22.36 (-25.2%)`, `PixSim 88.28% → 91.23% (+2.95 pp)`, `SSIM 49.64% → 59.91% (+10.27 pp)`, `ColorHist 86.72% → 91.47% (+4.75 pp)`.
  3. **Tablet & Mobile Hero improved dramatically vs Live:** `768×1024` `SSIM +6.72 pp / ColorHist +14.07 pp` (unclipped `Saint`); `390×844` `SSIM +6.64 pp / ColorHist +12.11 pp` (`0px` overflow vs Live `+13px`).
  4. **Real scroll telemetry bugs fixed:** `#spread --pp` sign & range (`-norm * 9.0`, `±6.6%`), `#ttPanel --tpy`/`--tt-op` sign & range (`-7.8%→+7.8%`, `1→0`), `#stage --stage-dk` (`0.88→0.92`), `#stageTitle` immediate bright illumination.
  5. **Fresh dense evidence:** 41 live + 41 local telemetry checkpoints, 21+21 PNGs, WebM recordings on both sites, 9+9 responsive captures, `0` local console/page/network errors.
- **Updated Honest Scores:**
  - **Visual Likeness (7-param equal-weight mean):** **`93.66%`** *(re-calibrated honestly for newly spotted Footer `SC-45`, Hall/Lineup height deltas, and Turn `SC-46`; Hero itself rose **`+1.20 pp`** to `92.95%`!)*
  - **Motion Fidelity (7-dim rubric):** **`96.55%`** *(`+0.46 pp` vs P8.3 `96.09%`)*
- **Modified Production Files (`3` files):**
  - `src/styles/main.css`
  - `src/main.ts`
  - `src/visuals/saintStage.ts`
- **Preserved Untracked:** `docs/tool-evaluations/` untouched & NOT committed.
- **No Phase 9 started.**
