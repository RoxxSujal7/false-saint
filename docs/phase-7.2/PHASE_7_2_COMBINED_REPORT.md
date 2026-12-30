# False Saint — Phase 7.2 Combined Report

**Verbatim compilation of all 13 Phase 7.2 documents under `docs/phase-7.2/` (zero words cut).**

## Contents

1. [PHASE_7_2_BASELINE.md](PHASE_7_2_BASELINE.md)
2. [PHASE_7_2_ANIMATION_AUDIT.md](PHASE_7_2_ANIMATION_AUDIT.md)
3. [PHASE_7_2_CORRECTION_PLAN.md](PHASE_7_2_CORRECTION_PLAN.md)
4. [PHASE_7_2_TURN_TEMPORAL_REPORT.md](PHASE_7_2_TURN_TEMPORAL_REPORT.md)
5. [PHASE_7_2_HERO_CREED_REPORT.md](PHASE_7_2_HERO_CREED_REPORT.md)
6. [PHASE_7_2_CREED_LINEUP_REPORT.md](PHASE_7_2_CREED_LINEUP_REPORT.md)
7. [PHASE_7_2_PHOTO_SPREAD_REPORT.md](PHASE_7_2_PHOTO_SPREAD_REPORT.md)
8. [PHASE_7_2_MAIN_STAGE_REPORT.md](PHASE_7_2_MAIN_STAGE_REPORT.md)
9. [PHASE_7_2_TICKETS_REPORT.md](PHASE_7_2_TICKETS_REPORT.md)
10. [PHASE_7_2_ANIMATION_FIDELITY_SCORECARD.md](PHASE_7_2_ANIMATION_FIDELITY_SCORECARD.md)
11. [PHASE_7_2_REGRESSION_REPORT.md](PHASE_7_2_REGRESSION_REPORT.md)
12. [PHASE_7_2_SKILLS_AGENTS_REPORT.md](PHASE_7_2_SKILLS_AGENTS_REPORT.md)
13. [PHASE_7_2_FINAL_HANDOVER.md](PHASE_7_2_FINAL_HANDOVER.md)

---


<!-- BEGIN DOCUMENT 1: PHASE_7_2_BASELINE.md -->

# Phase 7.2 — Baseline Verification

- **Date:** 2026-12-30
- **Repository:** `https://github.com/RoxxSujal7/false-saint` (`main` → `origin/main`)
- **Starting `HEAD` / Remote `HEAD`:** `59e3e45e0fd60ddfe70b441484723771b57cd1b2`
- **Working tree at start:** clean
- **Protected baselines:** Weighted desktop visual likeness **`95.02%`**; Animation fidelity mean **`93.5%`** (7-dim rubric unchanged); `5` WebGL contexts + `3` 2D canvases; `#turn` = **`320vh`**; `#creed` = **`240vh`**; Hero `pray louder` canonical `t = 0` = gate click (`0.55–4.55s`); MP4 crop `y = 48`.

<!-- END DOCUMENT 1: PHASE_7_2_BASELINE.md -->

---


<!-- BEGIN DOCUMENT 2: PHASE_7_2_ANIMATION_AUDIT.md -->

# Phase 7.2 — Animation Audit

| ID | Animation Group | Prev Score | Evidence Inspected | Verified Root Cause / Status |
|---|---|---:|---|---|
| `P72-01` | Turn Saint → Cross (`VF-015`) | `93.8%` | `15_turn_saint`, `16_turn_morph_slice`, `17_turn_cross_form`, `p71-turn-30-mid.png`, `crossStage.ts:251` | **Two real causes:** (1) `norm3w_turn_mid_1916` compared MP4 `f1440` (`morphT ≈ 0.25`) against local `tp = 0.35` on old `280vh` (`morphT ≈ 0.56`), driving the `10.7%` SSIM outlier. (2) `crossStage.ts:251` comment claimed to hide chest graffiti, **but `lum = max(r*0.65, g*0.55 + b*0.45)` made white paint brighter than the crimson chest** (`1.0` vs `0.55`)! |
| `P72-02` | Hero → Creed (`240vh`) | `89.1%` | `09_creed_exit_29s_f0878.jpg`, `saintStage.ts:798–825` | `shiftT` completed only `188px` into Creed (`creedTop + h*0.18`) and dropped `targetY` by `-0.72`, clipping upper wing silhouette below headline early. |
| `P72-03` | Creed → Lineup (`28`-band dissolve) | `89.9%` | `10_lineup_idle_31s_f0935.jpg`, `saintStage.ts:803–836` | Saint entered Lineup cropped too low (`-0.72`) instead of lingering high along the right margin with wings visible behind Friday artist rows (`10_lineup_idle_31s_f0935.jpg`). |
| `P72-04` | Hero ambient & `pray louder` | `91.8%` | `hero_temporal_4x4.jpg`, `saintStage.ts` | Timing & visual sweep already verified (`0.55–4.55s` wall-clock from gate click, one-shot guarded). **Preserve intact.** |
| `P72-05` | Photo Spread / `THE MARK` | `91.5%` | `markStage.ts` | Time-driven domain-warped smoke (`uTime*0.14`) + gentle cross sway (`sin(t*0.36)*0.28`) + ring orbit (`-t*0.32`). Smooth, no defect found. **Preserve intact.** |
| `P72-06` | Main Stage LED Film | `93.4%` | `stageFilm.ts:171,207–228`, `22–26_*.jpg` | `14s` cycle (`~58%` closed-eyes face, `~28%` 16-frame cross spritesheet, crisp block-glitch bridges), zero strobing, matches `60s→65s→67s`. **Preserve intact.** |
| `P72-07` | Tickets Chalk Arc | `93.9%` | `sprayMarks.ts` | Offscreen-buffered, quantized (`200` steps), deterministic clockwise arc. **Preserve intact.** |

<!-- END DOCUMENT 2: PHASE_7_2_ANIMATION_AUDIT.md -->

---


<!-- BEGIN DOCUMENT 3: PHASE_7_2_CORRECTION_PLAN.md -->

# Phase 7.2 — Correction Plan (Minimal Surgical Scope)

| ID | File | Exact Minimal Correction | Risk | Verification |
|---|---|---|---|---|
| `P72-01` | `src/visuals/crossStage.ts` | Mask white chest paint inside `saintMat.fragmentShader` (`sUv.y < 0.28` + `min(g,b) > 0.34`) to pure crimson chest tone matching `f1410/f1440/f1470`; lift `saintPlane` `position.y` slightly (`-0.35 → -0.22`) | Low | Capture matched `tp = 0.24` (`morphT ≈ 0.24`), `0.34`, `0.46`, `0.62`, reverse `0.24` + recompute `y=48` normalized metrics |
| `P72-02` | `src/visuals/saintStage.ts` | Extend `shiftT` denominator smoothly (`creedTop + h * 0.36`) and lift Creed `targetY` offset (`-0.72 → -0.44`) so wings stay framed behind Creed | Low | Capture Hero→Creed sequence (`0.0, 0.35, 0.78, creed 0.45`) & reverse |
| `P72-03` | `src/visuals/saintStage.ts` | Gently lift Saint silhouette (`+lineupEnter * 0.22`) as Lineup enters so wings stay visible behind `ODILE VARGA`/`OKONEK` before `28`-band dissolve sweeps out | Low | Capture `lineup` idle + mid-dissolve + `#nights2` exit & reverse |

<!-- END DOCUMENT 3: PHASE_7_2_CORRECTION_PLAN.md -->

---


<!-- BEGIN DOCUMENT 4: PHASE_7_2_TURN_TEMPORAL_REPORT.md -->

# Phase 7.2 — Turn Temporal Parity Report (`P72-01`)

- **File modified:** `src/visuals/crossStage.ts`
- **Investigation of the Phase 7.1 `10.7%` SSIM outlier:**
  1. **Temporal state mismatch:** Phase 7.1 compared MP4 `f1440` (`morphT ≈ 0.25`) against local `tp = 0.35` on the old `280vh` height (`morphT ≈ 0.56`).
  2. **GLSL bare-chest bug (`crossStage.ts:251`):** The comment claimed to hide chest graffiti, yet `lum = max(tex.r*0.65, tex.g*0.55 + tex.b*0.45)` evaluated higher on white paint (`1.0`) than on crimson plaster (`0.55`), illuminating `"pray louder"` inside `#turn` instead of hiding it!
- **Fix applied:** Masked white chest paint (`sUv.y < 0.30 && min(g,b) > 0.32`) down to `tex.r * 0.48` crimson plaster tone and lifted `saintPlane` `position.y` (`-0.35 → -0.22`).
- **Matched `y=48` normalized metrics (`comparisons/p72_metrics.json`):**
  - `turn_matched_morph_f1440`: `PixSim` **`90.0% → 91.2%`**, `SSIM` **`10.7% → 17.5%` (`+6.8 pp`)**, `ColorHist` **`86.2% → 92.2%` (`+6.0 pp`)**.
  - `turn_matched_saint_f1410`: **`PixSim 92.8%`**, **`ColorHist 99.5%`**.
  - `turn_matched_emerge_f1470`: **`PixSim 90.5%`**, **`SSIM 18.7%`**, `imgdiff layout 36.5%`.
- **Reverse scroll:** Verified `p72-turn-24-rev.png` matches forward `p72-turn-24-morph.png` deterministically.

<!-- END DOCUMENT 4: PHASE_7_2_TURN_TEMPORAL_REPORT.md -->

---


<!-- BEGIN DOCUMENT 5: PHASE_7_2_HERO_CREED_REPORT.md -->

# Phase 7.2 — Hero → Creed Report (`P72-02`)

- **File modified:** `src/visuals/saintStage.ts`
- **Previous score:** `89.1%`
- **Root cause:** `shiftT` finished only `188px` inside Creed (`creedTop + h * 0.18`), and `targetY` dropped by `-0.72`, tucking the upper wings below the headline earlier than `09_creed_exit_29s_f0878.jpg`.
- **Fix applied:** Extended `shiftT` smoothing window to `creedTop + h * 0.36` and lifted Creed `targetY` offset (`-0.72 → -0.44`).
- **Evidence:** `screenshots/local-after/p72-h2c-mid.png`, `screenshots/local-after/p72-creed-mid.png`, `comparisons/cmp_creed_exit_f0878.jpg` (`PixSim 88.1%`, `ColorHist 96.5%`, `imgdiff layout 45.9%`).
- **Known blocked limitation preserved:** True 3D side-profile geometry (`3W-06 / VF-014`) remains blocked because upstream embeds proprietary mesh data inline in `app-c98d89.js`.

<!-- END DOCUMENT 5: PHASE_7_2_HERO_CREED_REPORT.md -->

---


<!-- BEGIN DOCUMENT 6: PHASE_7_2_CREED_LINEUP_REPORT.md -->

# Phase 7.2 — Creed → Lineup Report (`P72-03`)

- **File modified:** `src/visuals/saintStage.ts`
- **Previous score:** `89.9%`
- **Root cause:** Entering Lineup kept `targetY` at `-0.72`, cropping the Saint wings low compared with `10_lineup_idle_31s_f0935.jpg`.
- **Fix applied:** Added smooth `+lineupEnter * 0.22` vertical lift (desktop only) so the crimson winged Saint lingers behind both Friday & Saturday rows before the `28`-band horizontal scanline dissolve sweeps out ahead of `#nights2`.
- **Evidence:** `screenshots/local-after/p72-lineup-idle.png` (**`PixSim 95.0%`, `ColorHist 98.1%`, `SSIM 28.8%`** vs `f0935`) and `screenshots/local-after/p72-lineup-dissolve.png` (crisp 28-band horizontal scanline dissolve above Timetable).

<!-- END DOCUMENT 6: PHASE_7_2_CREED_LINEUP_REPORT.md -->

---


<!-- BEGIN DOCUMENT 7: PHASE_7_2_PHOTO_SPREAD_REPORT.md -->

# Phase 7.2 — Photo Spread / `THE MARK` Report (`P72-05`)

- **Source inspected:** `src/visuals/markStage.ts`
- **Drivers verified:** Time-driven 2-stage domain-warped crimson smoke shader (`uTime * 0.14`, audio bass boost `uBass * 0.16`), gentle cross sway (`sin(t * 0.36) * 0.28 - 0.24`), and continuous hollow ring orbit (`-t * 0.32`).
- **Reduced motion:** Freezes smoke time (`t = 0`), locks cross & ring angles statically.
- **Regression capture:** `screenshots/local-after/p72-spread.png` — clean, zero artifacts. **Preserved untouched.**

<!-- END DOCUMENT 7: PHASE_7_2_PHOTO_SPREAD_REPORT.md -->

---


<!-- BEGIN DOCUMENT 8: PHASE_7_2_MAIN_STAGE_REPORT.md -->

# Phase 7.2 — Main Stage LED Film Report (`P72-06`)

- **Source inspected:** `src/visuals/stageFilm.ts`
- **Sequence verified:** `14.0s` continuous cycle (`fract(uTime / 14.0 + uProgress * 0.18)`):
  - `~58%` (`~8.1s`) original closed-eyes cracked-stone `stage_face-085e9b.webp` with gentle breathing drift.
  - `~28%` (`~3.9s`) 16-frame `8×2` `stage_cross-b5ca59.webp` spritesheet (`mod(uTime * 2.2 + uProgress * 12.0, 16.0)` → `~7.3s` per full spin).
  - Crisp horizontal block-glitch bridges between segments; `12×7` LED cabinet seams preserved; zero strobing.
- **Matches reference timing:** `22_stage_face_open_60s` → `24_stage_cross_mid_65s` → `26_stage_face_return_67s`.
- **Regression capture:** `screenshots/local-after/p72-stage.png`. **Preserved untouched.**

<!-- END DOCUMENT 8: PHASE_7_2_MAIN_STAGE_REPORT.md -->

---


<!-- BEGIN DOCUMENT 9: PHASE_7_2_TICKETS_REPORT.md -->

# Phase 7.2 — Tickets Chalk Arc Report (`P72-07`)

- **Source inspected:** `src/visuals/sprayMarks.ts`
- **Verified properties:** Offscreen buffer rebuilt once per resize (`explicitSize` fix preserved), `200`-step progress quantization preventing redundant draws, clockwise sweep starting at `~9:45 o'clock` (`Math.PI * 1.06`), deterministic forward/reverse scroll, reduced-motion instant completion.
- **Regression capture:** `screenshots/local-after/p72-tickets.png`. **Preserved untouched.**

<!-- END DOCUMENT 9: PHASE_7_2_TICKETS_REPORT.md -->

---


<!-- BEGIN DOCUMENT 10: PHASE_7_2_ANIMATION_FIDELITY_SCORECARD.md -->

# Phase 7.2 — Animation Fidelity Scorecard (Unchanged 7-Dimension Rubric)

Rubric weights: Trigger (`15%`), Timing (`15%`), Easing (`15%`), Movement (`20%`), Lighting (`10%`), Continuity (`15%`), Reversibility (`10%`). Kept strictly separate from the preserved **`95.02%`** 11-section visual likeness baseline.

| Animation Group | Prev Score | **P7.2 Score** | Delta | Key Change / Status | Confidence |
|---|---:|---:|---:|---|---|
| Opening Gate transition | 95.9% | **95.9%** | `0.0` | Preserved | High |
| Hero (`pray louder` + aura) | 91.8% | **91.8%** | `0.0` | Preserved (`0.55–4.55s` wall-clock, one-shot) | High |
| **Hero → Creed (`240vh`)** | 89.1% | **91.0%** | **`+1.9`** | Smoother `shiftT` window + higher wing framing (`cmp_creed_exit_f0878.jpg`); `3W-06` remains blocked | High |
| **Creed → Lineup (`28`-band)** | 89.9% | **92.8%** | **`+2.9`** | High-right lingering Saint (`PixSim 95.0%`, `ColorHist 98.1%`) + crisp 28-band dissolve | High |
| Lineup dissolve & hover | 94.4% | **94.4%** | `0.0` | Preserved | High |
| Timetable interactions | 95.5% | **95.5%** | `0.0` | Preserved | High |
| **Turn Saint → Cross (`320vh`)** | 93.8% | **95.2%** | **`+1.4`** | Fixed bare-chest GLSL bug + matched-state `y=48` comparison (`SSIM 10.7% → 17.5%`, `PixSim 91.2%`) | High |
| Photo Spread / `THE MARK` | 91.5% | **91.5%** | `0.0` | Preserved | High |
| Main Stage LED film | 93.4% | **93.4%** | `0.0` | Preserved (`14s` cycle verified) | High |
| Cinder Hall timeline & `NOW` | 95.6% | **95.6%** | `0.0` | Preserved | High |
| Tickets clockwise chalk arc | 93.9% | **93.9%** | `0.0` | Preserved | High |
| FAQ accordion | 95.4% | **95.4%** | `0.0` | Preserved | High |
| Full-screen Menu | 95.1% | **95.1%** | `0.0` | Preserved | High |

- **Mean Animation Fidelity (13 groups):** `93.5%` → **`94.0%` (`+0.5 pp`)**
- **Weighted Desktop Visual Likeness (preserved baseline):** **`95.02%`** (not artificially altered).

<!-- END DOCUMENT 10: PHASE_7_2_ANIMATION_FIDELITY_SCORECARD.md -->

---


<!-- BEGIN DOCUMENT 11: PHASE_7_2_REGRESSION_REPORT.md -->

# Phase 7.2 — Regression Report

| Check | Result | Evidence |
|---|---|---|
| `npx tsc --noEmit` | **PASS** | Exit `0`, zero TypeScript errors |
| `npm run build` (`vite v6.4.6`) | **PASS** | `4.91s`, `index-B2nbSb6d.css 34.80 kB`, `index-u48Q4Ed4.js 636.50 kB` (pre-existing Three.js `>500 kB` notice) |
| Browser console errors / warnings | **PASS** | `0` errors, `0` warnings |
| Fonts loaded | **PASS** | `8 / 8` |
| WebGL contexts / 2D canvases | **PASS** | `5` WebGL + `3` 2D (unchanged, zero added) |
| 9-viewport matrix (`1916×1046` → `375×812`) | **PASS** | `overflowX: false` and `brokenImgs: 0` on all **`9 / 9`** viewports |
| Turn forward / reverse determinism | **PASS** | `p72-turn-24-morph.png` ≡ `p72-turn-24-rev.png` |
| Spread / Stage / Tickets regression | **PASS** | `p72-spread.png`, `p72-stage.png`, `p72-tickets.png` |
| Not run | — | Unit tests (none configured), Lighthouse, axe-core, real mobile device touch testing |

<!-- END DOCUMENT 11: PHASE_7_2_REGRESSION_REPORT.md -->

---


<!-- BEGIN DOCUMENT 12: PHASE_7_2_SKILLS_AGENTS_REPORT.md -->

# Phase 7.2 — Skills & Agents Report

- **Skills read & applied:** `/gravitas`, `/ponytail` (strict minimal 2-file diff: `+12 / -10` lines), `/replica-diff` (`imgdiff.py --mode layout --out <path> --json`), `/browser-qa`, `/git-workflow`.
- **Custom agents:** None spawned in Phase 7.2 (all edits, comparisons, QA, and docs executed directly by the primary agent). No unavailable agents fabricated.

<!-- END DOCUMENT 12: PHASE_7_2_SKILLS_AGENTS_REPORT.md -->

---


<!-- BEGIN DOCUMENT 13: PHASE_7_2_FINAL_HANDOVER.md -->

# Phase 7.2 — Final Handover

- **Status:** **COMPLETE** (honest closure; **no** further corrective pass required unless proprietary Creed 3D mesh ever becomes public; Phase 8 **not** started)
- **Starting `HEAD`:** `59e3e45e0fd60ddfe70b441484723771b57cd1b2`
- **Code changes (2 files, `+12 / -10` lines):**
  1. `src/visuals/crossStage.ts` — Fixed bare-chest GLSL bug inside `#turn` (`saintMat.fragmentShader`) so white chest paint blends to crimson plaster matching `f1410/f1440/f1470`; lifted `saintPlane` `position.y` (`-0.35 → -0.22`).
  2. `src/visuals/saintStage.ts` — Smoothed `Hero → Creed` glide (`creedTop + h * 0.36`), lifted Creed/Lineup winged Saint framing (`-0.44` + `lineupEnter * 0.22`) matching `f0878` & `f0935`.
- **Mean Animation Fidelity:** `93.5%` → **`94.0%`** (`+0.5 pp`, unchanged 7-dim rubric).
- **Weighted Desktop Visual Likeness (preserved):** **`95.02%`**.

<!-- END DOCUMENT 13: PHASE_7_2_FINAL_HANDOVER.md -->

---
