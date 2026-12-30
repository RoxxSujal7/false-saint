# False Saint — Phase 7.1 Combined Report

**Verbatim compilation of all 9 Phase 7.1 verification documents under `docs/phase-7.1/` (zero words cut).**

## Contents

1. [PHASE_7_1_BASELINE.md](PHASE_7_1_BASELINE.md)
2. [TURN_HEIGHT_AND_PACING_REPORT.md](TURN_HEIGHT_AND_PACING_REPORT.md)
3. [HERO_REVEAL_TIMING_REPORT.md](HERO_REVEAL_TIMING_REPORT.md)
4. [SCREENSHOT_NORMALIZATION_REPORT.md](SCREENSHOT_NORMALIZATION_REPORT.md)
5. [CURSOR_SCROLL_BEHAVIOUR_REPORT.md](CURSOR_SCROLL_BEHAVIOUR_REPORT.md)
6. [DOCUMENTATION_CONSISTENCY_REPORT.md](DOCUMENTATION_CONSISTENCY_REPORT.md)
7. [PHASE_7_1_REGRESSION_REPORT.md](PHASE_7_1_REGRESSION_REPORT.md)
8. [PHASE_7_1_SKILLS_AGENTS_REPORT.md](PHASE_7_1_SKILLS_AGENTS_REPORT.md)
9. [PHASE_7_1_FINAL_HANDOVER.md](PHASE_7_1_FINAL_HANDOVER.md)

---


<!-- BEGIN DOCUMENT 1: PHASE_7_1_BASELINE.md -->

# Phase 7.1 — Baseline Verification

- **Date:** 2026-12-30
- **Repository:** `https://github.com/RoxxSujal7/false-saint`
- **Branch:** `main` (tracking `origin/main`)
- **Starting `HEAD` / Remote `HEAD`:** `9da1145dcab62a7975461640472fc2baf1ca69b3` *(includes `9450bcc` + verbatim combined report `9da1145`; preserved cleanly)*
- **Working tree at start:** clean (`0` uncommitted files)
- **Dev server:** `http://localhost:5173/` (`VITE v6.4.6`)
- **Reported visual likeness baseline (preserved, not inflated):** **`95.02%`** weighted desktop (`94.45%` unweighted Phase 7 mean, `93.5%` animation fidelity mean)

## Open Inconsistencies Addressed in Phase 7.1
1. `#turn` height mismatch (`280vh` local vs `320vh` live).
2. Hero `pray louder` & `.hero-bottom` timing/trigger documentation & initial `gate-lock` paint flash (`opacity: 0.163`).
3. MP4 Brave browser chrome crop (`68px` assumed vs actual `48px` verified pixel boundary!).
4. Stale `PLAY` cursor pill on wheel/programmatic scroll (`3W-08`).
5. Stale `Open` statuses in `docs/animation-forensics/THREE_WAY_DIFFERENCE_REGISTER.md`.

<!-- END DOCUMENT 1: PHASE_7_1_BASELINE.md -->

---


<!-- BEGIN DOCUMENT 2: TURN_HEIGHT_AND_PACING_REPORT.md -->

# Turn Section Height & Scroll Pacing Report

- **Priority:** P0
- **File modified:** `src/styles/main.css` (`#turn { height: 280vh; }` → **`#turn { height: 320vh; }`**)

## 1. Live vs Local Measurements (Before & After)

| Viewport | Live `#turn` Height | Local Before (`280vh`) | Local After (`320vh`) | Live `#spread` Top | Local After `#spread` Top | Delta |
|---|---:|---:|---:|---:|---:|---|
| **`1916×1046`** | **`3347.19px`** (`320vh`) | `2928.80px` (`-418.4px`) | **`3347.19px`** (`320vh`) | `9611px` | `9251px` | **`0.00px` `#turn` match** |
| **`1440×900`** | **`2880.00px`** (`320vh`) | `2520.00px` (`-360.0px`) | **`2880.00px`** (`320vh`) | `8494px` | — | **`0.00px` `#turn` match** |

*Why `280vh` previously existed:* Phase 7 extended `#turn` conservatively from `220vh → 280vh` as a stepping stone without re-measuring live at both viewports. Live measures **`320vh`** at both `1916×1046` and `1440×900`, so matching `320vh` is strictly evidence-backed.

## 2. Normalized Progress & Reversibility Verification (`1916×1046`)

`CrossStage.render(tp, ...)` uses normalized section progress `tp ∈ [0, 1]` (`morphWindow = [0.16, 0.50]`, `ringFade = [0.36, 0.54]`), so extending `#turn` from `280vh → 320vh` preserved every visual seam state automatically with calmer pacing:

| `tp` | State | Screenshot | Verification |
|---:|---|---|---|
| `0.00` | Entry | `screenshots/p71-turn-00-entry.png` | Clean black entry before curtain |
| `0.14` | Saint in aperture | `screenshots/p71-turn-14-saint.png` | Saint centered inside crimson opening |
| `0.30` | Mid-morph glitch | `screenshots/p71-turn-30-mid.png` | Slice wave synced between Saint crown & emerging Cross |
| `0.46` | Cross + ring emerge | `screenshots/p71-turn-46-emerge.png` | Hollow `FALSE SAINT` orbital ring wrapped around gunmetal Cross |
| `0.62` | Settled Cross | `screenshots/p71-turn-62-settled.png` | Sharp bevel specular sweep, zero Saint residue |
| `0.95` | Turn exit | `screenshots/p71-turn-95-exit.png` | Curtain closes downward cleanly toward dagger tip |
| `0.30` *(reverse)* | Reverse mid-morph | `screenshots/p71-turn-30-rev.png` | **Deterministic visual match** to forward `0.30` |

- **Word reveal (`#turnCrossText`):** Reaches `22/22` lit words at `tp = 0.95`. *(Scripted jump logged transient intermediate rAF lags on SwiftShader because `updateRevealWords()` runs on `requestAnimationFrame`.)*
- **Status:** **FIXED & VERIFIED.**

<!-- END DOCUMENT 2: TURN_HEIGHT_AND_PACING_REPORT.md -->

---


<!-- BEGIN DOCUMENT 3: HERO_REVEAL_TIMING_REPORT.md -->

# Hero `pray louder` Timing & Trigger Report

## 1. Authoritative Single Time Origin (`t = 0`)

- **Canonical trigger (`t = 0`):** **Gate choice click event** inside `enterSite()` (`src/main.ts` line ~457), triggered by `#gs` (`Enter with sound`) or `#gq` (`Enter in silence`).
- **One-shot guard added (`src/visuals/saintStage.ts`):** `if (this.heroIntroStart !== null) return;` ensures repeated/duplicate events can never restart the Hero intro.

## 2. Canonical Timeline (All Relative to Gate Click `t = 0`)

| State | Live Evidence (`1916×1046` / MP4) | Local Driver (`saintStage.ts` / `main.css`) | `uReveal` | Result |
|---|---|---|---:|---|
| Gate locked (`t < 0`) | Gate opaque; bottom metadata hidden | `body.gate-lock .hero-bottom { opacity: 0; transition: none; }` *(verified `hbOpLocked: "0"`, `hbTransLocked: "none"` — fixed initial paint flash of `0.163`!)* | `0.00` | **Fixed** |
| Gate opening (`0.00–0.72s`) | Split doors slide apart (`720ms`) | CSS `transform 0.72s cubic-bezier(0.76,0,0.24,1)` + `transitionend` | `0.00` | Match |
| Bare chest entry (`0.00–0.55s`) | Bare crimson chest (`f0165`) | Clean inpainted base texture; graffiti overlay masked | `0.00` | Match |
| Paint start (`+0.55s`) | First stroke (`af-live-03` ~`1.2s` `"l"`) | `Math.min(1, Math.max(0, (introElapsed - 0.55) / 4.0))` | `0.00+` | Match |
| `.hero-bottom` fade (`+0.55s → +1.40s`) | Hidden `1.2s` (`af-live-03`), visible `2.7s` (`af-live-04`) | CSS `transition: opacity 0.85s ease 0.55s` upon removing `gate-lock` | — | Aligned |
| Mid-write (`~2.5s`) | Partial `"pr"`/`"pro"` (`af-live-04`/`05`) | Left-to-right brush mask + bright tip (`af-after-02-hero-t12.png`) | `~0.49` | Match |
| Complete (`+4.55s`) | `"pray louder"` settled (`f0300`) | Completed white letters + restrained glow | `1.00` | Match |
| Reduced motion | — | `reducedMotion ? 1 : ...` + instant `.hero-bottom` opacity | `1.00` | Verified |

## 3. Honest Capture-Latency Note

Under headless SwiftShader WebGL, software rendering runs at `~1 FPS`, causing `page.screenshot()` and `requestAnimationFrame` loops to advance slower than hardware GPUs (`~2.6s` per screenshot). Progress calculations strictly use wall-clock `performance.now() / 1000` (`introElapsed`), never frame counts, so real user GPUs animate smoothly at exact `0.55s → 4.55s` speed regardless of refresh rate.

Reconciles earlier doc discrepancy (`0.6–4.8s` prose vs actual **`0.55–4.55s`** code).

<!-- END DOCUMENT 3: HERO_REVEAL_TIMING_REPORT.md -->

---


<!-- BEGIN DOCUMENT 4: SCREENSHOT_NORMALIZATION_REPORT.md -->

# Screenshot Normalisation Report

## 1. Forensic Finding — Exact MP4 Browser Chrome Boundary

Measured pixel RGB row means across `f0300_10s.jpg` (`1916 × 1046`, DPR `1`):

- `y = 44..46`: Brave toolbar grey `(54, 56, 55)` / mean `[48.1..52.8]`
- `y = 47`: 1px anti-aliased bottom toolbar border `[48.6, 43.4, 47.0]`
- **`y = 48`: TRUE webpage content start** — corner `(2, 2, 2)`, row mean `[23.6, 5.7, 14.0]`

**Finding:** Prior comparison scripts assumed `crop((0, 68, 1916, 1046))`, which inadvertently clipped **`20px` of actual top webpage header/Hero content**. The verified content rectangle is **`(0, 48, 1916, 1046)` → `1916 × 998`** (no stretching; aspect-safe letterboxing preserves true proportions).

## 2. Historical vs Normalized Metrics (`comparisons/normalized_metrics.json`)

| Pair | MP4 Normalized (`y=48..1046`) `PixSim / SSIM / ColorHist` | Legacy (`y=68`) `PixSim / SSIM / ColorHist` | Live (aspect-safe) `PixSim / SSIM / ColorHist` | `imgdiff` Layout vs MP4 (`y=48`) |
|---|---|---|---|---:|
| `hero_settled_1916` | `87.6% / 44.6% / 93.6%` | `87.8% / 47.0% / 93.3%` | `86.3% / 40.7% / 93.9%` | **`50.7%`** |
| `hero_mid_write_1916` | `89.1% / 50.7% / 94.3%` | `89.4% / 54.4% / 94.0%` | `86.3% / 40.0% / 94.3%` | **`52.4%`** |
| `hero_1440` | `89.9% / 60.3% / 91.9%` | `90.2% / 63.1% / 91.6%` | `89.0% / 59.7% / 95.0%` | **`45.3%`** |
| `turn_mid_1916` | `90.0% / 10.7% / 86.2%` | `90.3% / 16.7% / 86.2%` | `91.1% / 26.9% / 85.3%` | **`30.0%`** |

*(Historical metrics in `docs/phase-7/` and `docs/animation-forensics/` are preserved untouched for auditability. `/replica-diff` `imgdiff.py --mode layout` ignores color and is reported strictly as supplementary layout evidence.)*

<!-- END DOCUMENT 4: SCREENSHOT_NORMALIZATION_REPORT.md -->

---


<!-- BEGIN DOCUMENT 5: CURSOR_SCROLL_BEHAVIOUR_REPORT.md -->

# Cursor Scroll Behaviour Report (`3W-08`)

- **File modified:** `src/main.ts`
- **Root Cause:** Previously, `scroll` either didn't re-hit-test the element under the stationary cursor or blindly called `clearCursorState()` without calling `applyCursorPos()`.

## 1. Fix Applied

Extracted `syncCursorFromTarget(target: Element | null)` shared by both `pointermove` and a passive `scroll` listener:
- `onCursorScroll` queries `document.elementFromPoint(curX, curY)`.
- If the element now under the stationary pointer **is** a `[data-cur]` control, the pill accurately reflects its label; if it is **not** (e.g., empty space, `#spread`, `#hall`), `.big` and text are cleared immediately and `applyCursorPos()` re-centers the dot.
- Properly cleaned up via `window.removeEventListener('scroll', onCursorScroll)` in `pagehide`.

## 2. Verification Results

| Scenario | Before Fix | After Fix |
|---|---|---|
| Hover `OKONEK` | `"Play"` (`big: true`) | `"Play"` (`big: true`) |
| Scroll to empty `#spread` background | `"Play"` *(stuck!)* | **`""` (`big: false`)** |
| Real `mouse.wheel(0, 1200)` while another `[data-cur]` control remains under pointer | `"Play"` | `"Play"` *(accurate hit-test)* |
| `mouseleave` / `blur` | Cleared | Cleared |

- **Status:** **`FIXED` (verified across empty-target scroll & live hit-test preservation).**

<!-- END DOCUMENT 5: CURSOR_SCROLL_BEHAVIOUR_REPORT.md -->

---


<!-- BEGIN DOCUMENT 6: DOCUMENTATION_CONSISTENCY_REPORT.md -->

# Documentation Consistency Report

Reconciled all discrepancies between the pre-fix forensic documents and the actual verified codebase without rewriting historical records:

1. **`docs/animation-forensics/THREE_WAY_DIFFERENCE_REGISTER.md`:** Preserved all original pre-fix `Open` rows verbatim and appended the authoritative **Phase 7.1 Status Reconciliation Addendum** updating `3W-01..3W-05`, `3W-08`, and `3W-09` to **`Fixed`**, preserving `3W-06` as **`Blocked`**, `3W-07` as **`Deferred`**, and confirming `3W-10..3W-12` **`Fixed` (no regression)**.
2. **Hero timing origin reconciliation:** Earlier prose alternated between `"0.6–4.8s post-gate"` and `"0.55–4.55s"`. Authoritative code value is **`t = 0` = gate click (`enterSite()`) → paint `0.55s → 4.55s` (`4.0s` duration)** (`HERO_REVEAL_TIMING_REPORT.md`).
3. **`#turn` height reconciliation:** Earlier report noted `280vh` vs live `320vh`. Local `#turn` is now **`320vh`** matching live identically at `1916×1046` (`3347.19px`) and `1440×900` (`2880px`).
4. **MP4 browser chrome crop reconciliation:** Prior reports assumed `68px`; pixel proof established Brave toolbar ends at `y = 47`, so normalized comparisons use **`(0, 48, 1916, 1046)`** (`SCREENSHOT_NORMALIZATION_REPORT.md`). Historical metrics remain untouched.
5. **Visual likeness score integrity:** Preserved **`95.02%`** weighted desktop baseline without artificial inflation.

<!-- END DOCUMENT 6: DOCUMENTATION_CONSISTENCY_REPORT.md -->

---


<!-- BEGIN DOCUMENT 7: PHASE_7_1_REGRESSION_REPORT.md -->

# Phase 7.1 — Regression Report

| Check | Result | Evidence |
|---|---|---|
| `npx tsc --noEmit` | **PASS** | Exit `0`, zero TypeScript errors |
| `npm run build` (`vite v6.4.6`) | **PASS** | `8.13s`, `index-B2nbSb6d.css 34.80 kB`, `index-BMniDosB.js 636.27 kB` (pre-existing Three.js `>500 kB` notice) |
| Browser console errors / warnings | **PASS** | `0` errors, `0` warnings |
| Fonts loaded | **PASS** | `8 / 8` |
| WebGL contexts / 2D canvases | **PASS** | `5` WebGL + `3` 2D (unchanged, zero added contexts) |
| 9-viewport matrix (`1916×1046` → `375×812`) | **PASS** | `overflowX: false` and `brokenImgs: 0` on all **`9 / 9`** viewports |
| `#turn` `320vh` match | **PASS** | `3347.19px` @ `1916×1046`, `2880px` @ `1440×900` |
| `#turn` morph & reverse determinism | **PASS** | `p71-turn-30-mid.png` ≡ `p71-turn-30-rev.png` |
| `.hero-bottom` pre-gate flash fix | **PASS** | `hbOpLocked: "0"`, `hbTransLocked: "none"` |
| `3W-08` cursor scroll hit-test | **PASS** | Clears to `""` on empty `#spread` background |
| Menu keyboard focus open/close | **PASS** | `menuFocusIn: true`, `menuFocusReturn: true` |
| Not run | — | Unit tests (none configured), Lighthouse, automated axe-core, real mobile device testing |

<!-- END DOCUMENT 7: PHASE_7_1_REGRESSION_REPORT.md -->

---


<!-- BEGIN DOCUMENT 8: PHASE_7_1_SKILLS_AGENTS_REPORT.md -->

# Phase 7.1 — Skills & Agents Report

Honest record of capabilities actually used in Phase 7.1:

## Skills Actually Read & Applied
- `/gravitas` (`SKILL.md` read) — ground before mutating, exact verification, honest uncertainty.
- `/ponytail` (`SKILL.md` read) — surgical minimal diffs (`3` files, `+19 / -11` lines, zero unnecessary abstractions/dependencies).
- `/replica-diff` — ran `imgdiff.py --mode layout --out <path> --json` for normalized `y = 48` supplementary layout comparisons.
- `/browser-qa` — Playwright live/local measurements, 9-viewport matrix, wheel-scroll cursor check, `#turn` `320vh` captures.
- `/git-workflow` — clean Conventional Commits, `git diff --check`, push to `origin/main`, `git ls-remote` verification.

## Custom Agents
- **Unavailable / not spawned in Phase 7.1:** All edits, measurements, normalized comparisons, and documentation were executed directly by the primary agent to keep the minimal `+19 / -11` diff and Playwright state coherent. No agent invocation is fabricated.

<!-- END DOCUMENT 8: PHASE_7_1_SKILLS_AGENTS_REPORT.md -->

---


<!-- BEGIN DOCUMENT 9: PHASE_7_1_FINAL_HANDOVER.md -->

# Phase 7.1 — Final Handover

- **Status:** **COMPLETE** (Phase 8 **not** started)
- **Starting HEAD:** `9da1145dcab62a7975461640472fc2baf1ca69b3`
- **Code changes (3 files, `+19 / -11` lines):**
  1. `src/styles/main.css` — `#turn` aligned to exact live **`320vh`**; `body.gate-lock .hero-bottom` given `transition: none;` to eliminate initial `opacity: 0.163` paint flash.
  2. `src/visuals/saintStage.ts` — one-shot guard in `startHeroIntro()` (`if (this.heroIntroStart !== null) return;`).
  3. `src/main.ts` — shared `syncCursorFromTarget()` used on both `pointermove` and passive `scroll` (`document.elementFromPoint(curX, curY)`) + clean removal in `pagehide`.
- **Visual Likeness:** Preserved **`95.02%`** weighted desktop baseline (not artificially changed).
- **Mean Animation Fidelity:** **`93.5%`** (unchanged rubric; `#turn` pacing and cursor consistency hardened).
- **All 5 Phase 7.1 inconsistencies resolved & verified.**

<!-- END DOCUMENT 9: PHASE_7_1_FINAL_HANDOVER.md -->

---
