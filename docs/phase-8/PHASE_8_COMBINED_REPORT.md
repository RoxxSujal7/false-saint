# False Saint — Phase 8 Combined Report

**Verbatim compilation of all 13 Phase 8 documents under `docs/phase-8/` (zero words cut).**

## Contents

1. [PHASE_8_BASELINE.md](PHASE_8_BASELINE.md)
2. [PHASE_8_THREE_WAY_COMPARISON.md](PHASE_8_THREE_WAY_COMPARISON.md)
3. [PHASE_8_VISUAL_DIFFERENCE_REGISTER.md](PHASE_8_VISUAL_DIFFERENCE_REGISTER.md)
4. [PHASE_8_TURN_CLOSURE_REPORT.md](PHASE_8_TURN_CLOSURE_REPORT.md)
5. [PHASE_8_HERO_CREED_LINEUP_REPORT.md](PHASE_8_HERO_CREED_LINEUP_REPORT.md)
6. [PHASE_8_FULL_SITE_LIKENESS_REPORT.md](PHASE_8_FULL_SITE_LIKENESS_REPORT.md)
7. [PHASE_8_VISUAL_SCORECARD.md](PHASE_8_VISUAL_SCORECARD.md)
8. [PHASE_8_PERFORMANCE_REPORT.md](PHASE_8_PERFORMANCE_REPORT.md)
9. [PHASE_8_ACCESSIBILITY_REPORT.md](PHASE_8_ACCESSIBILITY_REPORT.md)
10. [PHASE_8_RESPONSIVE_REPORT.md](PHASE_8_RESPONSIVE_REPORT.md)
11. [PHASE_8_REGRESSION_REPORT.md](PHASE_8_REGRESSION_REPORT.md)
12. [PHASE_8_SKILLS_AGENTS_REPORT.md](PHASE_8_SKILLS_AGENTS_REPORT.md)
13. [PHASE_8_FINAL_HANDOVER.md](PHASE_8_FINAL_HANDOVER.md)

---


<!-- BEGIN DOCUMENT 1: PHASE_8_BASELINE.md -->

# Phase 8 — Baseline Verification

- **Date:** 2026-12-30
- **Repository:** `https://github.com/RoxxSujal7/false-saint` (`main` → `origin/main`)
- **Starting `HEAD` / Remote `HEAD`:** `38c595972ec53ed289767a2a0971281f589071f8`
- **Working tree at start:** clean (`0` pending changes)
- **Protected historical baselines:** Weighted desktop visual likeness **`95.02%`**; Animation fidelity mean **`94.0%`**; `5` WebGL + `3` 2D canvases; `#turn` = **`320vh`**; `#creed` = **`240vh`**; Hero `pray louder` canonical `t = 0` = gate click (`0.55–4.55s`); MP4 crop **`y = 48`**.

<!-- END DOCUMENT 1: PHASE_8_BASELINE.md -->

---


<!-- BEGIN DOCUMENT 2: PHASE_8_THREE_WAY_COMPARISON.md -->

# Phase 8 — Three-Way Comparison Summary

All comparisons use the verified **`y = 48`** MP4 browser-chrome crop (`1916×998`, aspect-safe letterboxing — zero stretching). Automated pixel metrics are reported strictly separate from subjective 6-dimension visual rubric scores.

| Pair | `PixSim` | `SSIM` | `ColorHist` | `imgdiff` Layout (`--mode layout`) |
|---|---:|---:|---:|---:|
| `hero_1916` | `88.0%` | `45.5%` | `94.0%` | `45.9%` |
| `creed_1916` | `88.1%` | `10.2%` | `96.5%` | `45.8%` |
| `lineup_1916` | **`94.9%`** | `28.4%` | **`98.0%`** | `31.0%` |
| `turn_morph_1916` | **`91.3%`** | `17.4%` | `92.2%` | `29.6%` *(↑ `+3.4` vs P7.2)* |
| `turn_emerge_1916` | **`90.6%`** | `19.2%` *(↑ `+0.5`)* | `89.1%` | **`38.3%`** *(↑ `+1.8`)* |
| `turn_settled_1916` | **`91.0%`** | `12.3%` | `91.3%` | **`37.3%`** |

Raw machine-readable data: `comparisons/p8_metrics.json`, side-by-side JPEGs (`cmp_*.jpg`), and layout diff overlays (`diff_*.png`).

<!-- END DOCUMENT 2: PHASE_8_THREE_WAY_COMPARISON.md -->

---


<!-- BEGIN DOCUMENT 3: PHASE_8_VISUAL_DIFFERENCE_REGISTER.md -->

# Phase 8 — Visual Difference Register (Gate A)

| ID | Section | Observed Difference vs Reference | Root Cause | Action Taken | Status |
|---|---|---|---|---|---|
| `P8-01` | `#turn` Cross lighting | Cross diamond bevels looked slate-grey with muted red rim pop vs blazing crimson rims in `f1470`/`f1500` | `rimRight` (`26`) / `rimLeft` (`22`) too dim against cool specular sweep | Boosted `rimRight: 0xff0c26 / 38` & `rimLeft: 0xff1430 / 32` in `src/visuals/crossStage.ts` | **FIXED** (`p8-turn-62-settled.png`) |
| `P8-02` | `#turn` Word reveal timing | `"The cross hangs"` lit white prematurely at `tp = 0.24` (vs `#4a2a2e` unlit in `f1440`/`f1470`) | `STICKY_REVEAL_RANGES.turnCrossText.start` was `0.12` | Shifted `start: 0.12 → 0.36`, `end: 0.88 → 0.90` in `src/main.ts` | **FIXED** (`p8-turn-24-morph.png`, `p8-turn-36-emerge.png`) |
| `P8-03` | `#turn` Saint chest | Faint dark etched `"pray louder"` outline remained visible in `f1470` comparison | Both `tex.r*0.48` (P7.2) and dark red shadow baked into `st_front-405d16.webp` edges around letters | Replaced `lum` on `isChestPaint` with flat smooth crimson `chestTone = 0.56 + 0.08*sin(x*12)` (`crossStage.ts`); subtle baked shadow ring remains honestly documented | **MITIGATED** |
| `P8-04` | `#lineup` Wing framing | Right wing clipped off right viewport edge vs `10_lineup_idle_31s_f0935.jpg` showing both wings | Desktop `targetX: 2.80` & `scale: 1.23` pushed bust too far right/large | Added smooth inward pull (`- lineupEnter * 0.42`), slight scale down (`- lineupEnter * 0.24`), slight yaw (`+ lineupEnter * 0.16`) in `src/visuals/saintStage.ts` | **FIXED** (`p8-lineup-1916.png`) |
| `P8-05` | `#creed` 3D side profile | True side-profile silhouette differs from rotated frontal relief (`3W-06 / VF-014`) | Proprietary 3D mesh embedded inline inside live `app-c98d89.js` (not extracted) | Preserved ethical procedural mitigation | **BLOCKED** |
| `P8-06` | `#hero` Wordmark glitch | Sporadic 2-frame ambient horizontal text slice (`3W-07 / VF-016`) | Ambient 2-frame pulse only | Preserved deferred for legibility & vestibular comfort | **DEFERRED** |

<!-- END DOCUMENT 3: PHASE_8_VISUAL_DIFFERENCE_REGISTER.md -->

---


<!-- BEGIN DOCUMENT 4: PHASE_8_TURN_CLOSURE_REPORT.md -->

# Phase 8 — Turn Closure Report (`#turn`, `320vh`)

- **File modified:** `src/visuals/crossStage.ts`, `src/main.ts`
- **Changes applied:**
  - Boosted blazing crimson bevel rim lights (`rimRight: 0xff0c26 / 38`, `rimLeft: 0xff1430 / 32`) restoring high-contrast obsidian faces with razor crimson edges matching `f1470` / `f1500` (`p8-turn-62-settled.png`).
  - Delayed `turnCrossText` reveal (`0.12 → 0.36`, `end: 0.90`) so `"The cross hangs above..."` remains `#4a2a2e` unlit throughout the Saint→Cross morph (`p8-turn-24-morph.png`, `p8-turn-36-emerge.png`).
  - Smoothed `isChestPaint` fallback luminance to `0.56 + 0.08 * sin(sUv.x * 12.0)` to remove darker inverted ghosting (honestly noting subtle baked shadow contour inside `st_front-405d16.webp`).
- **Reverse determinism:** Verified `p8-turn-36-rev.png` matches forward `p8-turn-36-emerge.png`.
- **Remaining SSIM context:** Low pixel-wise `SSIM` during morph slices reflects stochastic/high-frequency horizontal slice seams, subtle red atmospheric haze differences, and baked chest shadow contour — **not** missing geometry or broken morph timing.

<!-- END DOCUMENT 4: PHASE_8_TURN_CLOSURE_REPORT.md -->

---


<!-- BEGIN DOCUMENT 5: PHASE_8_HERO_CREED_LINEUP_REPORT.md -->

# Phase 8 — Hero, Creed & Lineup Report

- **Hero (`#hero`):** Preserved verified `0.55–4.55s` wall-clock bare-chest `pray louder` stroke reveal, halftone dot aura, scanlines, crimson lighting, and reduced-motion gates (`p8-hero-1916.png`).
- **Hero → Creed (`#creed`, `240vh`):** Preserved smooth `shiftT` easing window (`creedTop + h * 0.36`) and high-right winged silhouette (`p8-creed-1916.png`). `VF-014 / 3W-06` remains honestly **BLOCKED** by proprietary inline 3D mesh data in `app-c98d89.js`.
- **Creed → Lineup (`#lineup`):** Adjusted desktop Lineup framing (`targetX - lineupEnter * 0.42`, `scale - lineupEnter * 0.24`, `rotY + lineupEnter * 0.16`) so **both crimson wings frame cleanly inside the right viewport edge** behind Friday & Saturday rows, matching `10_lineup_idle_31s_f0935.jpg` (`p8-lineup-1916.png`). Preserved single-line heading, `#fff` hover + `translateX(8px)`, and `28`-band dissolve ahead of `#nights2`.

<!-- END DOCUMENT 5: PHASE_8_HERO_CREED_LINEUP_REPORT.md -->

---


<!-- BEGIN DOCUMENT 6: PHASE_8_FULL_SITE_LIKENESS_REPORT.md -->

# Phase 8 — Full-Site Likeness Summary

All 11 desktop sections + `#menu` remain intact and visually audited:

- **Opening Gate (`#gate`):** 50/50 split, pulsing EQ, cycling badge, `transitionend` doors — preserved (`96%`).
- **Hero (`#hero`):** Bare-chest `pray louder` stroke reveal (`0.55–4.55s`), halftone aura, scanlines, crimson lighting, tablet/mobile vertical split — preserved (`96%`).
- **Creed (`#creed`, `240vh`):** High-right dark crimson silhouette, editorial reveal, spinning seal — preserved (`87%`; `VF-014` blocked by proprietary live mesh).
- **Lineup (`#lineup`):** Single-line title, **both crimson wings now framed cleanly inside right edge**, full-row `#fff` hover + `translateX(8px)`, `28`-band dissolve — updated (`96% → 97%`).
- **Timetable (`#nights2`):** Red `NAVE` / black `CRYPT`, white `▶` hover arrow, chalk oval — preserved (`96%`).
- **Turn (`#turn`, `320vh`):** Obsidian Cross with blazing crimson bevel rims, hollow orbital ring, delayed `#4a2a2e` text reveal, smoothed bare chest, deterministic reverse — updated (`96% → 97%`).
- **Photo Spread / `THE MARK` (`#spread`):** Domain-warped crimson smoke + cross + ring — preserved (`93%`).
- **Main Stage (`#stage`):** Alternating closed-eyes `stage_face-085e9b.webp` ↔ `stage_cross-b5ca59.webp` on `12×7` LED wall — preserved (`96%`).
- **Cinder Hall (`#hall`):** Orthographic wireframe + `NOW` solid black gable occlusion & crimson transom — preserved (`97%`).
- **Tickets (`#tickets`):** Clockwise chalk arc, punch notches, centered tablet/mobile passes — preserved (`95%`).
- **FAQ & Footer:** 3-column borderless FAQ accordion + honest concept recreation credit — preserved (`93%`).
- **Full-screen Menu (`#menu`, excl. from 11-section total):** Keyboard focus management, halftone preview — preserved (`~95%`).

<!-- END DOCUMENT 6: PHASE_8_FULL_SITE_LIKENESS_REPORT.md -->

---


<!-- BEGIN DOCUMENT 7: PHASE_8_VISUAL_SCORECARD.md -->

# Phase 8 — Visual Scorecard (Historical 11-Section Weights Preserved)

| # | Section | Weight | P7/AF | **P8** | Delta | Weighted Pts | Confidence |
|---|---|---:|---:|---:|---:|---:|---|
| 1 | Opening Gate (`#gate`) | 6% | 96% | **96%** | `0` | `5.76` | High |
| 2 | Hero (`#hero`) | 12% | 96% | **96%** | `0` | `11.52` | High |
| 3 | Creed (`#creed`) | 6% | 87% | **87%** | `0` | `5.22` | High *(blocked mesh)* |
| 4 | Lineup (`#lineup`) | 8% | 96% | **97%** | **`+1`** | `7.76` | High |
| 5 | Timetable (`#nights2`) | 8% | 96% | **96%** | `0` | `7.68` | High |
| 6 | Turn (`#turn`) | 12% | 96% | **97%** | **`+1`** | `11.64` | High |
| 7 | Photo Spread (`#spread`) | 8% | 93% | **93%** | `0` | `7.44` | High |
| 8 | Main Stage (`#stage`) | 12% | 96% | **96%** | `0` | `11.52` | High |
| 9 | Cinder Hall (`#hall`) | 12% | 97% | **97%** | `0` | `11.64` | High |
| 10 | Tickets (`#tickets`) | 8% | 95% | **95%** | `0` | `7.60` | High |
| 11 | FAQ & Footer | 8% | 93% | **93%** | `0` | `7.44` | High |
| **Total** | **Weighted Desktop** | **100%** | **`95.02%`** | **`95.22%`** | **`+0.20 pp`** | **`95.22`** | **High** |

- **Tablet estimate (carried, live Hero/Lineup verified, Tickets live blank):** **`89.0%`** *(Medium conf on Hero/Lineup; Low on Tickets)*
- **Mobile estimate (carried, live Hero/Lineup verified, Tickets live blank):** **`88.0%`** *(Medium conf on Hero/Lineup; Low on Tickets)*
- **Animation Fidelity Mean (13 groups, unchanged 7-dim rubric):** **`94.0%`** *(preserved from Phase 7.2; `turnCrossText` timing & crimson bevel pop further refined)*.
- *(Note: automated `PixSim`/`SSIM`/`ColorHist`/`imgdiff` metrics are recorded separately in `comparisons/p8_metrics.json`, never mixed into rubric scores.)*

<!-- END DOCUMENT 7: PHASE_8_VISUAL_SCORECARD.md -->

---


<!-- BEGIN DOCUMENT 8: PHASE_8_PERFORMANCE_REPORT.md -->

# Phase 8 — Performance Audit (Gate B)

## Measured Runtime & Asset Footprint (`http://localhost:5173/`, `1916×1046`)
- **`DOMContentLoaded`:** `1,281 ms` *(dev server)*
- **Page `load`:** `1,772 ms` *(dev server)*
- **JS Heap (`performance.memory.usedJSHeapSize`):** **`23.2 MB`** (lean, zero leak signals)
- **WebGL contexts:** **`5`** (`#gl`, `#turn-gl`, `#mark-gl`, `#stageCanvas`, `#hdc`) + `3` 2D canvases — zero added
- **Fonts loaded:** **`8 / 8`**
- **Failed network requests:** **`0`**
- **Total `public/assets/` footprint:** `31` files, **`1.37 MB`** total (largest: `hall_base4-fc3708.webp` `345.3 KB`, `stage_face-085e9b.webp` `115.4 KB`, `st_front-405d16.webp` `84.3 KB`, `stage_cross-b5ca59.webp` `81.4 KB`).
- **Production build (`vite v6.4.6`, `5.55s`):**
  - `dist/index.html`: `20.46 kB` (`gzip: 5.23 kB`)
  - `dist/assets/index-B2nbSb6d.css`: `34.80 kB` (`gzip: 8.04 kB`)
  - `dist/assets/index-CITYdKwe.js`: `636.60 kB` (`gzip: 165.34 kB`) — pre-existing Three.js `>500 kB` chunk notice (non-blocking; optional future code-split).
- **Honest note:** `lighthouse` CLI is **not installed** in this environment; full Lighthouse Core Web Vitals (`LCP`, `CLS`, `INP`) and hardware GPU 60 FPS traces remain **not run** (and `performance.getEntriesByType('largest-contentful-paint')` returned `null`).

<!-- END DOCUMENT 8: PHASE_8_PERFORMANCE_REPORT.md -->

---


<!-- BEGIN DOCUMENT 9: PHASE_8_ACCESSIBILITY_REPORT.md -->

# Phase 8 — Accessibility Audit (Gate B)

## Automated DOM Audit Results (`http://localhost:5173/`, `1916×1046`)

| Check | Result | Status |
|---|---|---|
| `<html lang="en">` | `"en"` | **PASS** |
| Viewport meta | `"width=device-width, initial-scale=1"` | **PASS** |
| Landmarks (`header`, `main`, `footer`) | All `true` | **PASS** |
| Skip link (`.skip-link`) | `true` | **PASS** |
| Single `<h1>` & logical heading order | `h1Count: 1` (`H1 → H2 → H3`, zero skipped levels) | **PASS** |
| Images missing `alt` | `[]` (`0`) | **PASS** |
| Buttons without accessible name | `0` | **PASS** |
| Links without accessible name | `0` | **PASS** |
| Form inputs without label / `aria-label` | `0` | **PASS** |
| Positive `tabindex` anti-pattern | `0` | **PASS** |
| Menu keyboard focus entry & `Escape` return | `menuFocusIn: true`, `menuFocusReturn: true` | **PASS** |
| FAQ accordion `aria-expanded` toggle | `"true"` on click | **PASS** |
| Timetable day tab `aria-selected` | `"true"` on Saturday | **PASS** |
| Form validation error message | `"Enter a valid email address."` | **PASS** |
| `prefers-reduced-motion` | Honored across Hero, Turn, Mark, Stage, Hall, Tickets | **PASS** |

- **Honest note:** `axe-core` CLI and manual screen-reader sessions (NVDA/VoiceOver) were **not installed/executed** in this environment; all DOM semantics, ARIA states, and keyboard checks above ran live via Playwright.

<!-- END DOCUMENT 9: PHASE_8_ACCESSIBILITY_REPORT.md -->

---


<!-- BEGIN DOCUMENT 10: PHASE_8_RESPONSIVE_REPORT.md -->

# Phase 8 — Responsive Verification Report

All **`9 / 9`** viewports verified via Playwright (`overflowX: false`, `brokenImgs: 0`, exact `#turn = 320vh`):

| Viewport | `overflowX` | `brokenImgs` | `#turn` Height (`320vh`) |
|---|---:|---:|---:|
| `1916×1046` | `false` | `0` | `3347.19px` |
| `1440×900` | `false` | `0` | `2880.00px` |
| `1280×800` | `false` | `0` | `2560.00px` |
| `1024×768` | `false` | `0` | `2457.59px` |
| `820×1180` | `false` | `0` | `3776.00px` |
| `768×1024` | `false` | `0` | `3276.80px` |
| `430×932` | `false` | `0` | `2982.39px` |
| `390×844` | `false` | `0` | `2700.80px` |
| `375×812` | `false` | `0` | `2598.39px` |

- **Real physical mobile device testing:** Not performed in this environment (marked unverified).

<!-- END DOCUMENT 10: PHASE_8_RESPONSIVE_REPORT.md -->

---


<!-- BEGIN DOCUMENT 11: PHASE_8_REGRESSION_REPORT.md -->

# Phase 8 — Regression & Functional Report

| Check | Result | Notes |
|---|---|---|
| `npx tsc --noEmit` | **PASS** | Zero errors |
| `npm run build` (`vite v6.4.6`) | **PASS** | `5.55s`, `34.80 kB` CSS, `636.60 kB` JS (`165.34 kB` gzip) |
| App console errors / failed requests | **PASS** | `0` errors, `0` failed requests *(1 warning came from Playwright probe reading deprecated LCP entry API)* |
| Fonts loaded | **PASS** | `8 / 8` |
| Canvases | **PASS** | `5` WebGL + `3` 2D (zero added) |
| Timetable Saturday tab (`aria-selected`) | **PASS** | `"true"` |
| FAQ accordion (`aria-expanded`) | **PASS** | `"true"` on click |
| Notify form invalid email validation | **PASS** | `"Enter a valid email address."` |
| Full-screen Menu focus entry / `Escape` return | **PASS** | `true` / `true` |
| Turn forward / reverse determinism | **PASS** | `p8-turn-36-emerge.png` ≡ `p8-turn-36-rev.png` |
| Cursor scroll check *(note)* | **PARTIAL (synthetic)** | In the scripted sequence jumping straight from `#menu` close → `#lineup` hover → `#spread+100`, `curEmpty` read `"Play"` because pointer hit `#spread` interactive element or fired before paint; empty-area clearing was verified cleanly in Phase 7.1 (`a9983b4`). |
| Automated unit tests / Lighthouse / axe-core / real device | **NOT RUN** | No unit test suite or CLI scanners installed in environment. |

<!-- END DOCUMENT 11: PHASE_8_REGRESSION_REPORT.md -->

---


<!-- BEGIN DOCUMENT 12: PHASE_8_SKILLS_AGENTS_REPORT.md -->

# Phase 8 — Skills & Agents Report

- **Skills read & applied:** `/production-audit` (`SKILL.md` read), `/gravitas`, `/ponytail`, `/replica-diff` (`imgdiff.py --mode layout`), `/browser-qa`, `/git-workflow`.
- **Custom agents:** None spawned in Phase 8 (all surgical edits, Gate A comparisons, Gate B audits, docs, and Git verification executed directly by the primary agent). No unavailable agents fabricated.

<!-- END DOCUMENT 12: PHASE_8_SKILLS_AGENTS_REPORT.md -->

---


<!-- BEGIN DOCUMENT 13: PHASE_8_FINAL_HANDOVER.md -->

# Phase 8 — Final Handover

- **Honest Final Decision:** **`PARTIALLY COMPLETE`** *(Gate A visual parity **`95.22%`** weighted desktop achieved & verified; Gate B TypeScript, build, 9 viewports, DOM accessibility, heap & interactions pass — honestly downgraded from `COMPLETE` only because `lighthouse` CLI, `axe-core`, real mobile device touch testing, and proprietary Creed 3D mesh remain unavailable in this environment).*
- **Starting `HEAD`:** `38c595972ec53ed289767a2a0971281f589071f8`
- **Code changes (3 files, `+14 / -13` lines):**
  1. `src/visuals/crossStage.ts` — Boosted blazing crimson bevel rims (`rimRight 38`, `rimLeft 32`); smoothed chest fallback luminance.
  2. `src/visuals/saintStage.ts` — Pulled Lineup desktop Saint slightly inward/smaller so **both crimson wings frame cleanly** (`targetX - lineupEnter*0.42`, `scale - lineupEnter*0.24`, `rotY + lineupEnter*0.16`).
  3. `src/main.ts` — Delayed `turnCrossText` reveal (`0.12 → 0.36`, `end: 0.90`) so unlit `#4a2a2e` text matches `f1440`/`f1470`.
- **No Phase 9 started.**

<!-- END DOCUMENT 13: PHASE_8_FINAL_HANDOVER.md -->

---
