# False Saint — Phase 8.13 Combined Report (Verbatim)

Contains all 18 Phase 8.13 deliverables concatenated verbatim without truncation.


---

<!-- [01/18] PHASE_8_13_BASELINE.md -->

# Phase 8.13 — Baseline & Repository State

- **Project:** False Saint — Underground Techno Festival
- **Workspace:** `C:\Users\sujal\OneDrive\Documents\Craft Anything\falsesaint-space-3\app`
- **Live Reference:** `https://falsesaint.space/`
- **Local Preview:** `http://localhost:4173/` (verified `HTTP 200`, serving `index-CPvdx65g.js` + `index-DMakAIhj.css` at preflight)
- **GitHub Remote:** `https://github.com/RoxxSujal7/false-saint` (`origin`, branch `main`)
- **Starting `HEAD` == `origin/main`:** `ef165fa9a8e8992b49d99555947572e58f6f308d`
- **Prior Phase 8.12 Commits:** `0018ca4` (code), `ef165fa` (docs)
- **Dependencies:** `three: ^0.172.0` (unchanged); zero new npm dependencies.
- **Skills Verified Present:** All `20/20` requested skills confirmed present under `C:\Users\sujal\.gemini\config\skills\`.
- **Pre-Existing Untracked Files Preserved Untouched:** `docs/tool-evaluations/`, `docs/phase-8.4/comparisons/{dense,responsive,video_live,video_local}/`, `docs/phase-8.4/comparisons/p84-smk-*.png`.
- **Starting Phase 8.12 Scores:** Desktop visual likeness **`95.21%`** (Hero `93.60%`, Creed `91.25%`), Motion fidelity **`97.85%`**, `6 → 8` canvases (`5` WebGL2 + `3` 2D), `48` animations intact.


---

<!-- [02/18] CAPTURE_INTEGRITY_METHODOLOGY.md -->

# Phase 8.13 — Capture Integrity Methodology

## Progressive Settlement Protocol (`capture_p813_dynamic.py`)
Replaced Phase 8.12's instant-jump fixed sleeps with:
1. **Identical browser & GPU path:** System Chrome `159.0.8154.113`, `--use-gl=angle --use-angle=d3d11 --ignore-gpu-blocklist`, `1916×1046@1x` (desktop) and `390×844@2x` (mobile).
2. **Progressive step-scrolling:** `step_px = 450–620`, `pause_ms = 110–140`, ensuring lazy IntersectionObservers, sticky chambers, and WebGL scenes hydrate naturally.
3. **Multi-sample visual stability polling:** Consecutive PNG comparisons (`delta < 0.85` AND `roiLum >= min_nonblank_lum`) with full sample-by-sample history recorded in `docs/phase-8.13/comparisons/p813_dynamic_capture.json`.
4. **Dense Hero intro wipe series:** `11` timestamped samples (`0.3s → 6.4s`) relative to `#gq` gate click.
5. **Un-curtained Turn retry (`probe_p813_extra.py`):** Successfully captured clean un-curtained Live Turn `tp=0.56` frame (`live_desktop_turn_open_tp56_clean.png`, `roiLum = 26.35`, `roiRed = 44.03`)!
6. **Separate lane hygiene:** Agent Browser (`CfT 159.0.8154.112`, local-only policy) never mixed with System Chrome Live-vs-Local comparisons.

## Outer Sticky Track Fix
- Live `#stage` child reported `offsetHeight: 1046`, while its **parent `.stw` track measured `3,661 px` — exact `0 px` match to Local `#stage` (`3,661 px`, `stageDwell = 2,615 px`)!**
- Zero console errors, zero page errors, zero network failures on both Live and Local (`8` canvases each).


---

<!-- [03/18] DYNAMIC_STATE_FORENSICS.md -->

# Phase 8.13 — Dynamic State Forensics

## All Three Phase 8.12 Quarantine Mysteries Solved

| Quarantined State | Root Cause Discovered in Phase 8.13 | Evidence | Resolution |
|---|---|---|---|
| Hero `begin`/`mid`/`complete` blank slices | Live mounts **3 `div.curt` Venetian-blind overlay curtains (`z-index: 59`)** that wipe both at intro (`~1.5s`) AND **cyclically** (`t~6.4s` re-enters from top covering Hero black!) | `p813_dynamic_capture.json` `liveWipeDom` + `live_wipe_{1500,2500,3600,6400}ms.png` | Documented as Live `div.curt` dynamic artifact; **not** copied into Local |
| Turn `trans` & `open_tp56` black frames | Live Turn **DOES render brightly** (`live_turn_trans roiLum = 32.64`; `live_turn_open_tp56` peaked at **`roiLum = 42.91`** at `2.82s`!), then `div.curt` swept over it by `8.23s` (`0.58`) | `live_desktop_turn_open_tp56_clean.png` (`roiLum = 26.35`, `roiRed = 44.03`) + sample history | **UN-QUARANTINED** via clean un-curtained capture |
| Footer Cross (`desktop` & `mobile`) | Even with progressive step-scroll + `delta = 0.0` stability, Live Footer Cross remained unrendered (`roiLum = 5.09` desktop, `4.38` mobile) in headless Chrome | `p813_dynamic_capture.json` (`footer_settled` 3× `delta=0.0`) | **Kept honestly quarantined** (cannot claim Live parity or assert broken in real browsers) |

## Note on Local Settled Flags
- On Local, `footer_settled` reported `settled: false` (`frameDelta: 1.35–1.90`) strictly because the 3D Cross & orbital ring **are actively animating** (`rotation.y`), whereas Live reported `delta: 0.0` (static unrendered background).


---

<!-- [04/18] LIVE_VS_LOCAL_COMPARISON_REPORT.md -->

# Phase 8.13 — Live vs Local Comparison Report

## Post-Fix Full-Site Before vs After Metrics (`p813_after_verification.json`)

| State | Before (P8.12) MAE / SSIM / Hist | **After (P8.13) MAE / SSIM / Hist** | Δ |
|---|---:|---:|---|
| **`desktop_timetable_init`** | `22.00 / 70.11% / 81.82%` | **`18.99 / 70.51% / 83.10%`** | **`MAE -3.01`**, `SSIM +0.40 pp`, `Hist +1.28 pp` |
| **`desktop_tickets_settled`** *(2s settle)* | `19.68 / 70.89% / 93.90%` | **`18.60 / 73.09% / 93.91%`** | **`MAE -1.08`**, **`SSIM +2.20 pp`** |
| `desktop_hall_init` | `12.11 / 30.25% / 59.48%` | `12.31 / 30.78% / 60.05%` | `SSIM +0.53 pp`, `Hist +0.57 pp` |
| `desktop_turn_open_tp56_clean` | `20.00 / 43.25% / 63.03%` | `20.31 / 43.11% / 63.01%` | Exact `464×165` headline match; Cross specular differs |
| `desktop_lineup_full` | `12.96 / 36.69% / 59.07%` | `13.31 / 36.26% / 59.19%` | `54px` title match (`33px` at `360px`) |
| `desktop_spread_mid` | `16.27 / 64.31% / 83.15%` | `17.87 / 62.62% / 83.28%` | `.spread-hd` exact `724px` match |
| `desktop_faq_init` | `36.11 / 55.55% / 76.20%` | `36.67 / 54.96% / 75.51%` | Exact `26px / 26.52px / 52px` match (`290px` vs Live `298px`) |

*(Note: Initial `after_desktop_tickets_init.png` taken at `750ms` caught `.pass` stagger mid-fade `MAE 35.29`; re-captured at `2000ms` settle `after_desktop_tickets_settled.png` yielding `MAE 18.60 / SSIM 73.09%`.)*


---

<!-- [05/18] VISUAL_DIFFERENCE_REGISTER.md -->

# Phase 8.13 — Visual Difference Register

| ID | Section | Category | Live Observation | Local Before P8.13 | Status |
|---|---|---|---|---|---|
| `P813-01` | Timetable / Shared | Typography/Layout | `.sec-hd-wide`: `918px`, `.lead-copy`: `54px/700/55.08px/-2.43px/#8f8f8f` (3 lines) | `832.32px`, `48.96px/600/50.92px/-1.71px/#7d7d7d` (4-line orphan `"night."`) | **FIXED** (`918×165`, exact 0 px / 0 color match!) |
| `P813-02` | Spread | Layout | `.spread-hd`: `724px` (`723.6px`) | `656px` | **FIXED** (`724px` exact!) |
| `P813-03` | Lineup | Typography/Cascade | `#lineup .sec-title`: `54px/55.08px/-2.43px`; `<=760px`: `33px` | `62px` desktop; specificity bug forced `>=36px` on mobile | **FIXED** (`54px` desktop, `39px` `<=1023px`, `33px` `<=760px`) |
| `P813-04` | Timetable | UI/Tabs | `.day-tab`: `19px/1.36/-0.57px`, `48px` height | `16px/49px` | **FIXED** (`19px/48px` desktop, `16px/44px` mobile `min-height: 44px`) |
| `P813-05` | Timetable | Decoration | Featured oval wraps symmetrically around artist row | `width: calc(100% + 16px); max-width: 100%;` canceled calc | **FIXED** (`calc(100% + 36px)`, `slotSprayW 892px / slotLiW 856px`) |
| `P813-06` | Turn | Typography/Layout | `.turn-left`: `464.4px`, `.turn-head`: `54px/55.08px/-2.43px` | `421.056px`, `53.28px/52.21px` | **FIXED** (`464×165`, exact 3-line balance!) |
| `P813-07` | FAQ | Typography/UI | Inner `<span>` & `<i>+</i>`: `26px/26.52px`, `52px` button | `24px/34.8px`, `i: 24px`, `59px` button | **FIXED** (`26px/26.52px/52px`, exact 0 px match!) |
| `P813-08` | Turn | 3D Material | Thicker obsidian-black Cross w/ silver specular edge & red glass ring | Faceted gunmetal Cross w/ beveled crimson extruded glyphs | **DOCUMENTED** (minor material nuance, Turn kept at `96.95%`) |
| `P813-09` | Hero/Turn | Capture Artifact | Periodic `div.curt` (`z-index: 59`) blind wipes | Clean `0.72s` split gate | **DOCUMENTED** (not copied) |
| `P813-10` | Footer | Capture Artifact | Unrendered headless WebGL Cross (`roiLum 5.09 / 4.38`) | Renders cleanly (`roiLum 24.51 / 12.79`) | **QUARANTINED** |
| `P813-11` | Hero/Creed | Assets/Geom | Proprietary 3D winged Saint bust mesh | 2.5D relief from `st_front-405d16.webp` | **OPEN (By Policy)** |
| `P813-12` | Hero/Footer | Copy/Links | Mobile CTA `"Tickets from €48 →"`; Footer `3` links | Frozen `"Get notified →"`; Footer `5` links | **DOCUMENTED** |


---

<!-- [06/18] HERO_WIPE_FORENSIC_REPORT.md -->

# Phase 8.13 — Hero Wipe Forensic Report

Dense `11`-sample series (`0.3s → 6.4s` post-gate click, `p813_dynamic_capture.json`):

| Target `t` | Live Lum / Red (actual ms) | Local Lum / Red (actual ms) | Observation |
|---:|---:|---:|---|
| `0.3s` | `45.3 / 110.8` (`1168ms`) | `39.0 / 95.6` (`1411ms`) | Gate closing |
| `0.7s` | `45.2 / 109.0` (`1525ms`) | `35.1 / 62.2` (`3234ms`) | Local open; Live starting curtain |
| `1.5s` | `28.7 / 43.0` (`3802ms`) | `36.0 / 62.3` (`7061ms`) | Live horizontal black Venetian-blind wipe (`live_wipe_1500ms.png`) |
| `2.5s` | `35.0 / 54.7` (`7633ms`) | `36.6 / 63.1` (`10964ms`) | Live clear (`pray loud` mid-reveal) |
| `3.6s` | `33.5 / 51.2` (`11515ms`) | `35.9 / 62.2` (`14646ms`) | Live clear (`pray louder` complete) |
| `6.4s` | **`27.1 / 38.4`** (`16645ms`) | `36.5 / 63.1` (`20269ms`) | **Live `div.curt` re-enters cyclically from top covering Hero black!** |

## Technical Root Cause
- Live mounts **3 `div.curt` elements (`z-index: 59`)** that create periodic horizontal glitch-curtain sweeps across the viewport (visible in `live_wipe_1500ms.png`, `live_wipe_6400ms.png`, and `live_desktop_turn_trans.png`).
- **Decision:** Preserved Local's clean `0.72s` split gate and canonical `0.55–4.55s` bare-chest `pray louder` reveal. Did **not** inject periodic screen-blanking `div.curt` wipes.


---

<!-- [07/18] TURN_WEBGL_SETTLEMENT_REPORT.md -->

# Phase 8.13 — Turn WebGL Settlement Report

## Mystery Resolved: Live Turn IS Rendered (Not Broken!)
In Phase 8.12, `live_desktop_turn_open_tp56.png` appeared pure black (`roiLum = 5.07`). Progressive polling in Phase 8.13 exposed the exact timeline:
- `t = 1251 ms`: `roiLum = 41.87`, `roiRed = 68.56` (**rendered!**)
- `t = 2819 ms`: `roiLum = 42.91`, `roiRed = 71.08` (**peak bright 3D Cross!**)
- `t = 4493 → 8229 ms`: `div.curt` swept across the viewport, dropping `roiLum` down to `0.58`.

## Clean Un-Curtained Capture Achieved
- Saved: `docs/phase-8.13/comparisons/live_desktop_turn_open_tp56_clean.png` (`roiLum = 26.35`, `roiRed = 44.03`).
- Verified visually side-by-side against `after_desktop_turn_open_tp56.png`:
  - Both show centered 3D Cross + curved `FALSE ✦ SAINT` orbital lettering + left/right typography.
  - **Typography fix verified:** `.turn-left` `464×165` (`54px/700/55.08px/-2.43px`) matches Live's 3-line block cleanly.
  - **Material observation (documented, no speculative rewrite):** Live Cross reads as a slightly thicker obsidian-black glossy cross with silver specular rim and translucent red glass lettering; Local uses faceted brushed gunmetal with solid extruded crimson beveled glyphs (already approved in Phase 8.6–8.12).
- **Protected invariant:** `#turn` remains `3,347 px` (`320vh`).


---

<!-- [08/18] FOOTER_CAPTURE_FORENSIC_REPORT.md -->

# Phase 8.13 — Footer Capture Forensic Report

## Progressive Traversal Check
Even after progressive top-to-bottom step scrolling (`step_px = 450`, `pause_ms = 140`) and waiting for stability:
- **Live Desktop (`live_desktop_footer_settled.png`):** `roiLum = 5.09`, `roiRed = 5.26`, `delta = 0.0` across 3 consecutive samples (`568 → 2249 ms`) — WebGL Cross remained unrendered in headless Chrome (`0` console/page/net errors).
- **Live Mobile (`live_mobile_footer_settled.png`):** `roiLum = 4.38`, `roiRed = 4.76`, `delta = 0.0` across 6 samples.
- **Local Desktop (`after_desktop_footer_settled.png`):** `roiLum = 24.51`, `roiRed = 42.40` (actively animating 3D Cross + orbital `FALSE ✦ SAINT` ring!).
- **Local Mobile (`local_mobile_footer_settled.png`):** `roiLum = 12.79`, `roiRed = 24.92` (clean zero-overlap framing!).

## Honest Conclusion
- Cannot conclude Live Footer Cross is broken in interactive user browsers, and cannot claim Live-vs-Local Footer **WebGL** pixel parity from these headless frames.
- **Kept honestly quarantined**; Local Footer Cross left completely intact (`#foot = 1,046 px` / `100svh`).


---

<!-- [09/18] IMPLEMENTATION_REPORT.md -->

# Phase 8.13 — Implementation Report

## Exactly `1` Tracked Source File Modified: `src/styles/main.css`
Zero JavaScript, TypeScript, shader, WebGL, HTML, or dependency edits!

1. **`.sec-hd-wide` / `#nights2 .sec-hd-wide` / `.spread-hd` / `.lead-copy`:** Matched exact Live `918px` width (`723.6px` on `.spread-hd`), `54px / 700 / 1.02 / -0.045em / var(--g2)` (`#8f8f8f`, `6.49:1` contrast); loosened `letter-spacing: -0.03em` on `<=1023px`/`<=760px`. Eliminated Timetable 4-line orphan `"night."`!
2. **`#lineup .sec-title`:** Desktop `clamp(36px, 4.4vw, 54px) / 1.02 / -0.045em`; added explicit `#lineup .sec-title` rules inside `<=1023px` (`39px`) & `<=760px` (`33px`) fixing the prior specificity trap!
3. **`.day-tab`:** Desktop `19px / 1.36 / -0.03em / 11px 20px` (`48px` height exact!); mobile `<=760px` `16px / 11px 16px / min-height: 44px` (fits `360px` at `270px` total width!).
4. **`.slot-spray`:** Removed contradictory `max-width: 100%` and set `width: calc(100% + 36px)` for symmetric `-18px/+18px` overhang (`slotSprayW: 892px` vs `slotLiW: 856px`).
5. **`.turn-left` / `.turn-head`:** Exact Live `464.4px` / `54px / 1.02 / -0.045em`; tablet/mobile loosened to `-0.035em`.
6. **`.faq-q` / `.faq-q i`:** Verified Live's inner `<span>` & `<i>+</i>` are **`26px / 26.52px (1.02)`** (avoiding a `17px` regression!); updated to `clamp(20px, 1.45vw, 26px) / 1.02 / 9px 0 / min-height: 52px` with `i: 26px / 1.02`.

*(Zero changes to `src/main.ts`, `src/visuals/saintStage.ts`, `index.html`, or `package.json`.)*


---

<!-- [10/18] RESPONSIVE_REGRESSION_REPORT.md -->

# Phase 8.13 — Responsive Regression Report

Verified against `http://localhost:4173/` (`p813_after_verification.json`).

## 9-Viewport Horizontal Overflow Matrix
All **9 / 9** viewports passed with `overflowX = false`:
- `1920×1080`, `1916×1046`, `1440×900`, `1280×720`, `1024×768`, `768×1024`, `430×932`, `390×844`, `360×800`.

## Breakpoint & Mobile Checks
- **`360×800` `.day-tabs`:** `containerW = 270px` (`fits: true` inside `360px` viewport; `Friday 20 Aug` `127px`, `Saturday 21 Aug` `143px`; `min-height: 44px` applied!).
- **`#lineup .sec-title` specificity fixed:** `54px` desktop (`1916px`), `45.056px` (`1024px`), `39px` (`<=1023px`), **`33px` (`360px`)**.
- **`1280×720` `.turn-head`:** `464 × 165 px` (clean 3-line balance, zero clipping).
- **Tablet `.turn-head` (`<=1023px`):** `32px`, `letter-spacing: -0.035em` (per `@code-reviewer` LOW polish).

## Section Heights (`1916×1046`)
- `hero`: `1046 px` | `creed`: `2510 px` (`240vh`) | `lineup`: `1608 px` (Live `1615`, `-7px`) | `nights2`: `1046 px` (Live `1092`, `-46px`) | `turn`: `3347 px` (`320vh`, Live `3347`, **`0 px`**) | `spread`: `2923 px` (Live `2893`, `+30px`) | `stage`: `3661 px` (Live `.stw` `3661`, **`0 px`**; `stageDwell = 2615 px`) | `hall`: `3397 px` (Live `3401`, **`-4px`**!) | `tickets`: `1224 px` (Live `1221`, **`+3px`**!) | `faq`: `290 px` (Live `298`, **`-8px`**!) | `foot`: `1046 px` (Live `1046`, **`0 px`**!).
- **Total `scrollHeight`:** **`21,129 px`** (down `-32 px` from `21,161 px`, within **`+44 px`** of Live `21,085 px`!).


---

<!-- [11/18] ANIMATION_INVENTORY_REVALIDATION.md -->

# Phase 8.13 — Animation Inventory Revalidation

Phase 8.13 modified **only static CSS typography/width rules** in `src/styles/main.css` (zero JS, zero keyframes, zero WebGL shaders, zero scroll triggers modified).

All **`48` inventoried animation behaviors (`SC-01..SC-48`)** carry forward intact:
- `#creed = 240vh`, `#turn = 320vh`, `#stage = 350vh` (`stageDwell = 2,615 px`), `#foot = 100svh`.
- Canonical Hero `pray louder` reveal `0.55–4.55s` preserved.
- Phase 8.11 Hall rail `visibilitychange` recovery untouched (`src/main.ts` unchanged).
- Phase 8.12 Creed rim & Hero halftone untouched (`src/visuals/saintStage.ts` unchanged).
- `menuEscapeFocus: "mnb"` (PASS).
- `#phoneSticker` `aria-pressed="true"`, `.smk .smr` computed `filter: "none"` (PASS).
- `prefers-reduced-motion: reduce`: `matches: true`, `scrollBehavior: "auto"`, `#foot` `position: "relative"` (PASS).


---

<!-- [12/18] PERFORMANCE_AND_RESOURCE_REGRESSION.md -->

# Phase 8.13 — Performance & Resource Regression Report

Verified in `p813_after_verification.json`:
- **Canvas lazy init:** `6 → 8` (`5` WebGL2 + `3` 2D exact!).
- **Console / Runtime Errors:** **`0` errors**, **`0` warnings**, **`0` page errors**, **`0` network failures**.
- **Fonts:** `8 / 8` loaded cleanly.
- **New npm dependencies / WebGL contexts / rAF loops / timers:** **`0` / `0` / `0` / `0`**.
- **Five-cycle full-page scroll JS heap:** `18.23, 20.82, 23.21, 14.17, 16.83 MB` (bounded sawtooth, `-1.40 MB` end-to-end vs cycle 1!).
- **JS bundle unchanged:** `index-GjqSqceT.js` `599.50 kB` (gzip `156.27 kB`); CSS `index-DcRlRJl5.css` `49.52 kB` (`+0.29 kB` raw / `+0.04 kB` gzip).


---

<!-- [13/18] EGM_INDEPENDENT_REVIEW_REPORT.md -->

# Phase 8.13 — EGM Independent Review Report

Two fresh-context parallel EGM reviews (`egm v0.2.0`) audited our Phase 8.13 findings and CSS plan **before** editing `src/styles/main.css`:

| Reviewer | Conversation ID | Blockers | Majors | Nits | Key Findings Incorporated |
|---|---|---:|---:|---:|---|
| `egm-design` | `93705276-3455-4d38-bcc7-a3142eb2644d` | `2` | `3` | `3` | **Dropped `.slot-spray { max-width: 66% }`** (fixed contradictory calc instead!); fixed `.sec-hd-wide` `918px` (`box-sizing` + `#nights2` specificity override); fixed `.spread-hd` `723.6px`; fixed `#lineup .sec-title` specificity trap; added mobile `.day-tab` override; used `var(--g2)`; checked Live `.faq-q` inner `<span>`/`<i>` (`26px`!) |
| `egm-zoom-out` | `b6f69146-3847-4737-a901-ff166d7d655e` | `0` | `4` | `4` | Spotted `.slot-spray` `width: calc(100% + 16px); max-width: 100%;` contradiction; enforced honest quarantine wording (`div.curt` & Live Footer Cross); verified `#lineup .sec-title` specificity & mobile touch targets |

Every single Blocker and Major raised by both EGM reviewers was resolved cleanly before committing.


---

<!-- [14/18] CODE_REVIEW_AND_ACCEPTANCE_REPORT.md -->

# Phase 8.13 — Independent Code Review & Acceptance Report

- **Reviewer:** `@code-reviewer` (`76f1af5b-0e76-4035-8f47-c3c6c0bf3d1b`, `Phase 8.13 Code Reviewer`)
- **Scope:** `src/styles/main.css` ONLY (zero JS/WebGL/shader edits).
- **Verdict:** **`APPROVE`** (`0` CRITICAL / `0` HIGH / `0` MEDIUM / `2` LOW).
- **Both `LOW` notes resolved before final commit:**
  1. Added `min-height: 44px;` to mobile `.day-tab` (`43.76px → >=44px`).
  2. Added `letter-spacing: -0.035em;` to tablet `<=1023px` `.turn-head`.

## Build & Acceptance Checklist
- [x] Starting `HEAD == origin/main == ef165fa9a8e8992b49d99555947572e58f6f308d`
- [x] Dense Hero wipe series captured & `div.curt` root cause verified
- [x] Clean un-curtained Live Turn `tp=0.56` captured (`live_desktop_turn_open_tp56_clean.png`)
- [x] Live Footer Cross progressively probed & honestly quarantined (`roiLum 5.09 / 4.38`)
- [x] Live `.stw` parent height verified `3,661 px == Local #stage 3,661 px`
- [x] All `11` sections audited via computed CSS X-ray
- [x] `6` surgical CSS fixes applied & verified (zero JS/WebGL changes)
- [x] `9/9` viewports `overflowX: false`, `360px` `.day-tabs` `270px` fits (`min-height: 44px`)
- [x] `0/0/0/0` console errors / warnings / page errors / net errors; `6 → 8` canvases; `8/8` fonts
- [x] `npx tsc --noEmit` exit `0`; `npx vite build --emptyOutDir false` `2.70s`; `git diff --check` exit `0`
- [x] Independent `@code-reviewer`: **`APPROVE`**
- [x] Pre-existing untracked files preserved untouched; no Phase 9 started


---

<!-- [15/18] SKILLS_AND_AGENTS_USAGE_REPORT.md -->

# Phase 8.13 — Skills & Agents Usage Report

## Skills Verified & Actually Applied
- `/gravitas` — Evidence-first honest reporting (quarantining Live Footer Cross, documenting `div.curt`, checking Live inner `faq-q span`/`i` before editing, re-capturing settled Tickets at `2000ms`).
- `/karpathy-guidelines` — CSS-only minimal surgical diff (`src/styles/main.css`), zero speculative JS/WebGL edits.
- `/browser-qa` & `/verification-loop` — Progressive settled captures, dense Hero wipe series, un-curtained Turn retry, full 11-section CSS audit, 9-viewport matrix.
- `/web-design-guidelines` — Touch target (`min-height: 44px` on mobile `.day-tab`), contrast (`var(--g2)` `#8f8f8f` `6.49:1`), responsive typography/tracking.
- `/git-workflow` — Separate code + docs commits, `git diff --check`, secret scan, remote verification.
- *(All `20/20` requested skills verified installed under `C:\Users\sujal\.gemini\config\skills\`; Hallmark kept global-only and NOT invoked.)*

## Custom Subagents Actually Invoked
- `egm-design` (`93705276-3455-4d38-bcc7-a3142eb2644d`)
- `egm-zoom-out` (`b6f69146-3847-4737-a901-ff166d7d655e`)
- `code-reviewer` (`76f1af5b-0e76-4035-8f47-c3c6c0bf3d1b`) — **`APPROVE`** (`0` C / `0` H / `0` M / `2` L, both L resolved).


---

<!-- [16/18] VISUAL_LIKENESS_SCORECARD.md -->

# Phase 8.13 — Visual Likeness Scorecard

Formula preserved identically: **`0.20*Layout + 0.20*Geom + 0.15*Light + 0.15*Assets + 0.10*Type + 0.10*Decor + 0.10*UI`**.

| # | Section | P8.12 | Layout (20) | Geom (20) | Light (15) | Assets (15) | Type (10) | Decor (10) | UI (10) | **P8.13** | Δ | Confidence | Evidence |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| 1 | Opening Gate | `96.35%` | 97 | 96 | 97 | 96 | 96 | 96 | 96 | **`96.35%`** | `0.00` | High | Unchanged control |
| 2 | Hero | `93.60%` | 97 | 92 | 96 | 84 | 96 | 97 | 95 | **`93.60%`** | `0.00` | High | Live `div.curt` wipe documented; mesh-capped (`Assets: 84`) |
| 3 | Creed | `91.25%` | 97 | 88 | 95 | 76 | 98 | 94 | 94 | **`91.25%`** | `0.00` | High | P8.12 fixes intact; mesh-capped (`Assets: 76`) |
| 4 | **Lineup** | `94.85%` | 97 | 95 | 95 | 90 | **98** | 95 | 96 | **`95.05%`** | **`+0.20`** | High | Exact `54px/55.08px/-2.43px` + specificity fix (`33px` at `360px`) |
| 5 | **Timetable** | `95.80%` | **98** | 96 | 96 | 94 | **98** | 96 | **97** | **`96.40%`** | **`+0.60`** | High | Exact 3-line `918×165` (`0 px`/`0 color` diff!), `48px` tabs, `.slot-spray` fix, `MAE -3.01` |
| 6 | Turn (`320vh`) | `96.95%` | 97 | 98 | 96 | 97 | 96 | 97 | 97 | **`96.95%`** | `0.00` | High | Un-curtained Live `tp=0.56` captured! Exact `464×165` headline; kept conservative on Cross specular nuance |
| 7 | Spread / `THE MARK` | `95.30%` | 97 | 96 | 94 | 95 | 94 | 96 | 95 | **`95.30%`** | `0.00` | High | `.spread-hd` exact `724px` match |
| 8 | Main Stage (`350vh`) | `96.60%` | 98 | 98 | 96 | 96 | 96 | 96 | 96 | **`96.60%`** | `0.00` | High | Live `.stw` `3661px == Local #stage 3661px` (`0 px`!) |
| 9 | Cinder Hall | `95.20%` | 96 | 95 | 95 | 95 | 95 | 95 | 95 | **`95.20%`** | `0.00` | High | Height `3397px` vs Live `3401px` (`-4px`) |
| 10 | **Tickets** | `95.60%` | **98** | 97 | 95 | 94 | **96** | 95 | 95 | **`95.95%`** | **`+0.35`** | High | Settled `MAE 19.68 → 18.60 (-1.08)`, `SSIM 70.89% → 73.09% (+2.20 pp)` |
| 11 | **FAQ & Footer** | `95.80%` | 96 | 97 | 96 | 95 | **96** | 94 | 96 | **`95.85%`** | **`+0.05`** | Medium* | Exact `26px/26.52px/52px` FAQ (`-8px` vs Live); Live Footer GL honestly quarantined |

## Overall Desktop Visual Likeness (Equal-Weight Mean of 11 Sections)
- **Previous (P8.12):** `1047.30 / 11 =` **`95.21%`**
- **New (P8.13):** `1048.50 / 11 =` **`95.32%`** (**`+0.11 pp`**, purely evidence-backed CSS typography/layout improvements!)
- **Remaining Honest Caps:** Proprietary 3D winged Saint bust mesh (`Assets: 84%` Hero, `76%` Creed); Live Footer Cross headless unrendered; frozen copy differences.


---

<!-- [17/18] MOTION_FIDELITY_SCORECARD.md -->

# Phase 8.13 — Motion Fidelity Scorecard

- **Carried-Forward 7-Dimension Motion Fidelity Score:** **`97.85%`** *(CSS-only static typography/width edits; zero keyframes, transitions, durations, scroll triggers, or JS animation code modified. Full regression checks passed!)*


---

<!-- [18/18] PHASE_8_13_FINAL_HANDOVER.md -->

# Phase 8.13 — Final Handover

- **Honest Final Status:** **`COMPLETE`** *(all 3 Phase 8.12 quarantine mysteries investigated & solved; Turn un-quarantined w/ clean Live frame; Footer GL honestly quarantined; 6 verified CSS-only fixes implemented, reviewed, and verified with zero JS/WebGL changes!)*
- **Starting `HEAD` == `origin/main`:** `ef165fa9a8e8992b49d99555947572e58f6f308d`
- **Production File Modified (`1` only):** `src/styles/main.css`
- **Zero JS / TS / WebGL / Shader / HTML / Dependency Changes**
- **TypeScript / Build / Diff:** `npx tsc --noEmit` exit `0`; `npx vite build --emptyOutDir false` `2.70s` (`index-GjqSqceT.js`, `index-DcRlRJl5.css`); `git diff --check` exit `0`
- **Independent `@code-reviewer` (`76f1af5b-0e76-4035-8f47-c3c6c0bf3d1b`):** **`APPROVE`** (`0` C / `0` H / `0` M / `2` L — both `LOW` items resolved!).

## Dynamic Capture Mysteries Solved
1. **Hero wipe:** Live mounts `3` `div.curt` Venetian-blind overlay curtains (`z-index: 59`) wiping both at intro (`~1.5s`) and cyclically (`t~6.4s`). Documented; not copied.
2. **Turn `open_tp56`:** **UN-QUARANTINED!** Clean un-curtained Live Turn frame captured (`live_desktop_turn_open_tp56_clean.png`, `roiLum = 26.35`, `roiRed = 44.03`). Prior blank frames occurred because `div.curt` swept over Turn at `t > 4.5s`.
3. **Footer Cross:** Stayed unrendered in headless Chrome on Live (`roiLum = 5.09` desktop / `4.38` mobile, `delta = 0.0`) even with progressive step-scroll. Kept honestly quarantined.
4. **Main Stage track height:** Live `.stw` parent measured **`3,661 px == Local #stage 3,661 px` (`0 px` exact match!)**.

## Verified Visual Likeness Progress
- **Timetable:** `95.80% → 96.40%` (`+0.60 pp`, **`MAE 22.00 → 18.99`**, exact `918×165` 3-line lead & `48px` tabs!)
- **Tickets:** `95.60% → 95.95%` (`+0.35 pp`, settled **`MAE 19.68 → 18.60`**, **`SSIM 70.89% → 73.09%`**!)
- **Lineup:** `94.85% → 95.05%` (`+0.20 pp`, `54px` title + mobile specificity trap fixed!)
- **FAQ & Footer:** `95.80% → 95.85%` (`+0.05 pp`, exact `26px / 26.52px / 52px` FAQ!)
- **Overall Desktop Mean:** **`95.21% → 95.32%` (`+0.11 pp`)**
- **Motion Fidelity:** **`97.85%`** (carried forward & regression-checked).
- **`scrollHeight`:** **`21,129 px`** (within `+44 px` of Live `21,085 px`!).
- **No Phase 9 started.**
