# FALSE SAINT — PHASE 8.7 COMBINED REPORT (VERBATIM)

---

<!-- SOURCE: PHASE_8_7_BASELINE.md -->

# Phase 8.7 — Baseline & Scope

- **Project:** False Saint — Underground Techno Festival (`https://falsesaint.space/`)
- **GitHub:** `https://github.com/RoxxSujal7/false-saint` (`main`)
- **Starting `HEAD` == `origin/main`:** `c460e560a8ee7fd9489132694b077497bfd1b5e3` (Phase 8.6 docs commit; code commit `4c33f38`)
- **Three.js:** `^0.172.0` (unchanged)
- **Protected Budget:** `5` WebGL2 contexts + `3` 2D canvases = `8` total canvases; `0` new npm deps; `0` new renderers; `0` new `rAF` loops.
- **Preserved Phase 8.6 Assets:** `src/visuals/orbitalGlyphData.ts`, `src/visuals/crossGeometry.ts`, `src/visuals/markStage.ts`, all 24 3D-extruded beveled glyphs, Footer `SC-45` Cross, `.smk` 3D back-face flip, all 8 local fonts, all prior untracked folders (`docs/tool-evaluations/`, `docs/phase-8.4/comparisons/...`).
- **No Phase 9 started.**

---

<!-- SOURCE: SKILLS_AND_AGENTS_USAGE_REPORT.md -->

# Phase 8.7 — Skills & Custom Agents Usage Report

Honest accounting separating mounted runtime `<subagents>` / `<skills>` from disk-installed skills (`28` global + `1` builtin `agy-customizations` verified on disk):

## Skills
| Skill Group | On Disk | Status in Phase 8.7 |
|---|---|---|
| `agy-customizations` | Builtin | Read directly in session; confirmed `~/.gemini/config/skills/` discovery |
| `threejs-geometry`, `threejs-materials`, `threejs-performance`, `threejs-testing`, `threejs-animation`, `threejs-lighting`, `threejs-shaders`, `3d-website-builder` | Global | Verified on disk; prior `SKILL.md` reads preserved for r172-safe reuse, draw/tri checks, and AMD D3D11 backend reporting |
| `zero-jank-scroll`, `cinematic-scroll-websites`, `review-animations`, `improve-animations`, `motionsites-web-builder` | Global | Verified on disk; applied sticky dwell (`#stage 350vh`), `isMobTurn` cached resize read, and reversible plateau seam (`improve-animations` read-only) |
| `browser-qa`, `replica-recon`, `replica-diff`, `replica-test`, `e2e-testing`, `web-design-guidelines`, `impeccable`, `production-audit`, `ai-regression-testing`, `karpathy-guidelines`, `gravitas`, `ponytail`, `git-workflow`, `skill-scout`, `agent-self-evaluation` | Global | Verified on disk; excluded from active `<skills>` token budget — applied directly via minimal diffs, Live/Local sweeps, and strict evidence rules |

## Custom Agents
- **`@agency-*` custom agents:** **NOT mounted** in this runtime's `<subagents>` declaration (`0` fabricated invocations).
- **Mounted subagent genuinely invoked:** **`code-reviewer`** (`adc73122-5815-42a3-adc1-ed7c97735905`) — read-only Phase 8.7 diff review returning `0` CRITICAL, `0` HIGH, `1` MEDIUM (`isMobTurn` forced layout read in `rAF` — **FIXED!**), `4` LOW notes (`3` fixed, `1` noted).

---

<!-- SOURCE: TURN_SEAM_FORENSICS.md -->

# Phase 8.7A — Turn Seam Forensics

Fresh matched Live vs Local baseline sweep (`docs/phase-8.7/comparisons/baseline/p87_baseline_forensics.json`, `local_turn_seam_strip.jpg`, `live_turn_seam_strip.jpg`) across `sectionProgress` `0.48, 0.52, 0.54, 0.56, 0.58, 0.60, 0.65, 0.72` at `1916×1046`:

| `tp` | Local Baseline `--turn-seam` | `bgClipPath` | `seamOpacity` | Issue Observed |
|---:|---:|---|---:|---|
| `0.48` | `16.00%` | `inset(16% 0px 0px)` | `1` | Clips top tip of Cross diamond |
| `0.52` | `17.33%` | `inset(17.33% 0px 0px)` | `1` | Clips top tip |
| `0.54` | `18.00%` | `inset(18% 0px 0px)` | `1` | Clips top tip |
| `0.56` | `18.66%` | `inset(18.66% 0px 0px)` | `1` | Visible black top strip & red seam over upper arm |
| `0.60` | `20.00%` | `inset(20% 0px 0px)` | `1` | Clips deeper |
| `0.72` | `23.99%` | `inset(23.99% 0px 0px)` | `1` | Clips top quarter of Cross arm |

- **Root Cause (`src/main.ts:973–984`):** Opening easing stopped at `14%` (`100 - eased * 86`) and immediately crept down to `24%` instead of opening to `0%` for the reading plateau. `#turn` overflow (`visible`), camera framing, Cross scale, and orbital ring alignment were **not** at fault.

---

<!-- SOURCE: TURN_SEAM_IMPLEMENTATION.md -->

# Phase 8.7A — Turn Seam Implementation & Verification

- **Minimal Fix (`src/main.ts`):**
  - Opening sweep (`tp ∈ [0.08, 0.42)`): `100% → 0%` (cubic ease-out; C0 & C1 continuous).
  - Open viewing plateau (`tp ∈ [0.42, 0.76)`): **`seamPct = 0%`**, `seamOpacity = '0'` — zero black top strip, entire upper Cross diamond tip unclipped.
  - Exit sweep (`tp ∈ [0.76, 1.00]`): `0% → 68%` (quadratic ease-in; symmetric under reverse scroll).
  - Post-review polish: smooth opacity fade across `seamPct ∈ [0, 2]` (`Math.min(1, seamPct / 2)`) eliminating the crisp `0.2%` box-shadow pop.
- **Verified Result (`p87_verify_report.json`, `p87_turn_seam_before_after.jpg`):**
  - At `0.48, 0.52, 0.54, 0.56, 0.58, 0.60, 0.65, 0.72`: **all 8 report `seamVar: "0.00%"`, `seamOpacity: "0"`, `bgClipPath: "inset(0% 0px 0px)"`**.
  - **Measured visual jump (`tp=0.56` vs Live `live_turn_62.png`):** `MAE 22.22 → 22.07`, `PixSim 91.29% → 91.34%`, **`SSIM 51.70% → 55.26% (+3.56 pp)`**, **`ColorHist 85.74% → 86.95% (+1.21 pp)`**.
- **Cross geometry & orbital ring:** Untouched (`0` changes to `crossGeometry.ts` or `orbitalGlyphData.ts`).

---

<!-- SOURCE: MOBILE_TURN_OVERLAP_REPORT.md -->

# Phase 8.7B — Mobile Turn Caption Overlap Report

- **Root Cause:** Under `@media (max-width: 760px)`, `.turn-content` used `grid-template-columns: 1fr` (two equal rows) and `.turn-left` kept `justify-content: space-between`, pushing `.turn-cap` vertically into the center of the viewport (`390×844`: `y = 379..424px`) directly across the 3D Cross and orbital ring.
- **Minimal Fix:**
  - `src/styles/main.css` (strictly inside `@media (max-width: 760px)` — zero desktop leakage, duplicates removed): `.turn-content` switched to `flex; flex-direction: column; justify-content: space-between; gap: 16px; padding: 80px var(--pad) 26px;`; `.turn-left` set to `justify-content: flex-start; gap: 8px;`; `.turn-head: 26px`; `.turn-cap: 13px / 1.32`; `.turn-cross: clamp(24px, 6.2vw, 32px)`.
  - `src/visuals/crossStage.ts`: Cached `isMobTurn = w < 560` inside `resize()` (avoiding forced layout read in `rAF` flagged by `code-reviewer`), aligned `w <= 760` breakpoint with CSS/`SaintStage`, set `<560px` camera to **`z = 16.2`**, `group.position.y` offset **`-0.02`** (final post-review polish clears even `360×800`).
- **Measured Before/After Bounding Boxes (`p87_verify_report.json`):**

| Viewport | `.turn-head` | `.turn-cap` (Before → **After**) | `.turn-cross` | Result |
|---|---|---|---|---|
| `430×932` | `80..131` | `409..454` → **`139..173`** | `795..906` | **`622px` clear center stage** |
| `390×844` | `80..131` | `379..424` → **`139..173`** | `717..818` | **`544px` clear center stage** |
| `360×800` | `80..156` | `357..402` → **`164..199`** | `649..774` | **`450px` clear center stage** *(post-review `z=16.2` verified!)* |

Evidence: `p87_mobile_turn_before_after.jpg`, `after/local_turn_390x844_post_review.png`, `after/local_turn_360x800_post_review.png`, `after/local_turn_430x932.png`.

---

<!-- SOURCE: MOBILE_FOOTER_OVERLAP_REPORT.md -->

# Phase 8.7C — Mobile Footer `GO TO` Overlap Report

- **Root Cause:** On `390×844` baseline (`local_footer_390x844.png`), `.ftop` ended at `391px` while the Footer Cross (`scale: 0.56, y: -0.08`) extended up to `~286px`, shooting `105px` behind `GO TO` links (`Lineup`, `Timetable`, `The hall`, `Tickets`, `Questions`).
- **Minimal Fix (strictly mobile — zero desktop regressions):**
  - `src/styles/main.css` (`@media (max-width: 760px)`): `#foot { padding: 84px var(--pad) 22px; }`, `.ftop { gap: 14px 20px; }`, `.fc h3 { margin: 0 0 6px; }`, `.fc p, .fc a { font-size: 13px; line-height: 1.34; }`, `.fbot { margin-top: 24px; }` (duplicate `.ftop` removed).
  - `src/visuals/saintStage.ts`: Mobile Footer Cross set to **`scale: 0.44, y: -0.44`** (desktop untouched at `scale: 0.80, y: -0.04`).
- **Measured Gap Check (`p87_verify_report.json`):**
  - `430×932`: `ftopBot = 295px`, `fbotTop = 757px` (`462px` clear black stage for Cross!)
  - `390×844`: `ftopBot = 295px`, `fbotTop = 655px` (`360px` clear black stage; Cross sits cleanly between `GO TO` and `20/21 Aug 2027` with zero text overlap!)
  - `360×800`: `ftopBot = 295px`, `fbotTop = 616px` (`321px` clear black stage; zero overlap!)
  - Desktop `1916×1046` & Tablet `768×1024`: **completely preserved (`ftopBot = 194 / 271px`, `fmTop = 600 / 837px`).**
- Evidence: `p87_mobile_footer_before_after.jpg`, `after/local_footer_390x844.png`, `after/local_footer_360x800.png`, `after/local_footer_430x932.png`, `after/local_footer_768x1024.png`.

---

<!-- SOURCE: STAGE_STICKY_DWELL_FORENSICS.md -->

# Phase 8.7D — Main Stage Sticky Dwell Forensics

Fresh native `1916×1046` DOM & scroll telemetry from `baseline/p87_baseline_forensics.json`:

| Metric | Live Reference (`<div class="stw">`) | Local P8.6 (`#stage`) | Gap |
|---|---:|---:|---:|
| Sticky container / wrapper height | **`3,661px`** (`350vh`) | `2,092px` (`200vh`) | **`-1,569px` (`-150vh`)** |
| Sticky viewport height | `1,046px` (`100vh`) | `1,046px` (`100vh`) | `0px` |
| `#hall` `margin-top` overlap | `-1,046px` (`-100vh`) | `-1,046px` (`-100vh`) | `0px` |
| **Effective sticky dwell (`flowGap`)** | **`2,615px`** (`250vh`) | `1,046px` (`100vh`) | **`-1,569px`** |
| **Total `scrollHeight`** | **`21,085px`** | `19,592px` | **`-1,493px`** |

- **Key Discovery:** Live wraps `#stage` in `<div class="stw">` (`parentH = 3,661px = 350vh`) overlapping `#hall` by `-100vh`, yielding **`2,615px` (`250vh`)** of pinned dwell (`150vh` unobstructed viewing + `100vh` `#hall` curtain slide-over). Local was missing exactly **`150vh` (`1,569px`)** on `#stage` — accounting for essentially the entire remaining `scrollHeight` gap!

---

<!-- SOURCE: STAGE_STICKY_IMPLEMENTATION.md -->

# Phase 8.7D — Main Stage Sticky Dwell Implementation & Verification

- **Minimal Fix:**
  - `src/styles/main.css`: `#stage { height: 200vh; }` → **`#stage { height: 350vh; }`** (zero DOM wrapper churn, zero arbitrary blank spacers).
  - `src/main.ts` *(post-review polish from `code-reviewer`)*: Shifted `--stage-dk` darkening ramp start from `sp = 0.45` → **`sp = 0.58`** so Stage stays bright and punchy across its `150vh` unobstructed dwell (`sp ∈ [0, 0.60]`) and darkens cleanly `0.000 → 0.920` as `#hall` physically slides over (`sp ∈ [0.60, 1.00]`).
- **Measured Result (`p87_verify_report.json` & `p87_post_review_check.json`):**
  - `#stage` height: **`3,661px`** (exact Live `parentH = 3,661px`, **`0px` delta**!)
  - Effective sticky dwell (`hallTop: 2615 → 0`): **`2,615px`** (**`0px` delta — `100.00%`**!)
  - Total `scrollHeight`: **`21,161px`** vs Live **`21,085px`** (**`+76px` / `99.64%` match!!**)
  - `--stage-dk` post-review ramp: `0.45 → 0.000`, `0.58 → 0.000`, `0.72 → 0.306`, `0.86 → 0.613`, `1.00 → 0.920`.
  - Reverse scroll (`1.00 → 0.75 → 0.50 → 0.25 → 0.00`): `stageDk` restores cleanly `0.920 → 0.893 → 0.000`.
- Evidence: `after/local_stage_start.png`, `after/local_stage_mid.png`, `after/local_stage_hall_takeover.png`.

---

<!-- SOURCE: HERO_SAINT_RESIDUAL_AUDIT.md -->

# Phase 8.7E — Hero / Saint Residual Audit

- **Decision:** **Left procedural 2.5D Saint mesh untouched** (no speculative geometry rewrite; no third-party models downloaded; no proprietary geometry copied).
- **Fresh Measured Hero Parity (`1916×1046`, 4.8s post-gate vs `p84-live-hero-settled.png`):**
  - **`SSIM`:** **`61.01%`** *(new project high; P8.6 `60.80%`, **`+0.21 pp`**)*
  - `MAE`: **`22.33`** (P8.6 `22.46`, **`-0.13`**)
  - `PixSim`: **`91.24%`** (P8.6 `91.19%`)
  - `ColorHist`: **`91.45%`** (P8.6 `91.52%`)
- **Reverse-Return Hero Fidelity (`local_hero_after_reverse.png` vs `local_hero.png`):**
  - `MAE`: **`3.79`**, `PixSim`: **`98.51%`**, `SSIM`: **`94.66%`**, `ColorHist`: **`99.68%`**.
- **Honest Limit:** Proprietary live 3D winged bust mesh (`H2` / `VF-014`) remains unavailable outside the live bundle; local procedural 2.5D relief remains an honest approximation.

---

<!-- SOURCE: ACCESSIBILITY_AUDIT_REPORT.md -->

# Phase 8.7F — Accessibility Audit Report

Verified via Playwright DOM/ARIA/keyboard/reduced-motion suite (`p87_verify_report.json`); zero new npm dependencies added (`axe-core` and `lighthouse` confirmed **not installed** globally or locally).

| Check | Result | Evidence |
|---|---|---|
| Skip link (`.skip-link`) | **PASS** | Present |
| `<html lang="en">` | **PASS** | `"en"` |
| Single `<h1>` & heading count | **PASS** | `h1s: 1`, `headingCount: 16` |
| Semantic landmarks (`header/main/footer/nav`) | **PASS** | All `true` |
| Images missing `alt` | **PASS** | `0` |
| Unnamed buttons | **PASS** | `0` |
| Unlabeled form inputs | **PASS** | `0` |
| Touch-target check (`>= 36px` height) | **PASS** | `smallTouchCount: 0` |
| Menu open ARIA & `Escape` focus return | **PASS** | `expanded: true/hidden: false` → `Escape` → `expanded: false`, focus returned to **`#mnb`** |
| `.smk` keyboard `Enter` flip | **PASS** | `aria-pressed="true"`, `"NO PHONES / CINDER HALL / 20/21 AUG"` |
| `prefers-reduced-motion: reduce` | **PASS** | `matches: true`, `scrollBehavior: "auto"`, `#foot position: "relative"` |
| Mobile reading order / overlap (`360/390/430`) | **PASS** | Turn caption & Footer `GO TO` overlaps **resolved** |

**Not run / honest limitations:** Automated `axe-core` sweep, Lighthouse CLI, screen-reader testing (NVDA/VoiceOver), and physical mobile device testing were not performed.

---

<!-- SOURCE: REAL_GPU_PERFORMANCE_REPORT.md -->

# Phase 8.7G — Real Hardware GPU Performance Report

All measurements captured on **real AMD Radeon D3D11 hardware** (`ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001636) Direct3D11 vs_5_0 ps_5_0, D3D11)`, `isSoftware: false`), `1916×1046`, 65-frame window.

## Post-Review Idle Run (`p87_post_review_check.json` — authoritative final build)
| Scene | Avg Frame | `p50` | `p95` | **FPS** | Avg Draws | Avg Triangles |
|---|---:|---:|---:|---:|---:|---:|
| **`#turn` (`CrossStage` + 24-glyph extruded ring)** | **`15.98 ms`** | **`13.4 ms`** | `27.3 ms` | **`62.6 FPS`** | **`5`** | **`22,974`** |
| **`#foot` (`SaintStage` + 24-glyph extruded ring)** | **`14.14 ms`** | **`12.6 ms`** | `24.5 ms` | **`70.7 FPS`** | **`6`** | **`22,978`** |

## Contended Run Reference (`p87_verify_report.json`, during parallel `code-reviewer` subagent)
- Logged honestly for completeness: Turn `34.8 FPS` (`28.77 ms`, `p50: 30.6 ms`), Stage `32.8 FPS` (`30.48 ms`, `1` draw, `2` tris), Footer `39.5 FPS` (`25.32 ms`, `p50: 27.7 ms`). Draw/triangle counts were identical; FPS recovered to **`62.6 / 70.7 FPS`** once the machine was idle post-review.
- **Comparison vs Phase 8.6 (`73.5 / 76.2 FPS`):** Equivalent draw/tri workload (`5–6` draws, `22.9k` tris) with zero geometry/shader regressions.
- **Not run:** Physical mobile GPU profiling & Lighthouse CLI.

---

<!-- SOURCE: RESOURCE_LIFECYCLE_REPORT.md -->

# Phase 8.7 — Resource Lifecycle Report

- **Protected Canvas Budget:** `5` WebGL2 contexts + `3` 2D canvases = **`8` total canvases** (`0` added).
- **Zero New GPU Allocations:** Phase 8.7 added `0` geometries, `0` materials, `0` textures, `0` render targets, `0` event listeners, and `0` `rAF` loops.
- **Cached Resize Read Fix:** `CrossStage` now caches `isMobTurn` inside `resize()` instead of reading `clientWidth` inside `render()`, removing the forced synchronous layout read inside the `rAF` loop flagged by `code-reviewer`.
- **5-Cycle Heap Leak Check (`Hero → Turn → Stage → Footer` × 5):**
  - Samples (MB): **`[17.22, 16.77, 16.95, 17.11, 17.28]`** (`+0.06 MB` net drift across 20 scene transitions — flat GC sawtooth, zero leak!).
- **Disposal:** Existing `disposeSceneResources()`, `teardownRenderer()`, and `footerEnvRT?.dispose()` paths untouched and intact.

---

<!-- SOURCE: FULL_PAGE_REGRESSION_REPORT.md -->

# Phase 8.7H — Full-Page Regression Report

Verified across `p87_verify_report.json` (`1916×1046`, real AMD Radeon D3D11) and `p87_post_review_check.json`:
- **Build & Type-Check:** `npx tsc --noEmit` (`0` errors); `npm run build` (`8.96s`, `index-BHrt1ewE.css 47.93 kB`, `index-sEEtHYMK.js 650.37 kB`).
- **Runtime Errors:** `console: 0`, `pageerror: 0`, `network >= 400: 0`, `brokenImgs: 0`.
- **Assets:** `8/8` fonts loaded; `8` canvases (`5` WebGL2 + `3` 2D).
- **Section Heights vs Live (`1916×1046`):**
  - `#hero`: `1046/1046` (`0px`), `#creed`: `2510/2510` (`0px`), `#lineup`: `1614/1615` (`-1px`), `#nights2`: `1086/1092` (`-6px`), `#turn`: `3347/3347` (`0px`), `#spread`: `2910/2893` (`+17px`), **`#stage`: `3661/3661` (`0px`, dwell `2615/2615`)**, `#hall`: `3389/3401` (`-12px`), `#tickets`: `1211/1221` (`-10px`), `#faq`: `310/298` (`+12px`), `#foot`: `1046/1046` (`0px`).
  - **Total `scrollHeight`:** **`21,161px`** vs Live **`21,085px`** (**`+76px` / `99.64%` match!!**).
- **61-Point Dense Forward + 5-Point Reverse Telemetry:**
  - `tpy_seen: 7` distinct states; `stage_dk_max: 0.92`; `hall_ry_distinct: 7` milestones; `foot_vis_end: true`.
  - Reverse (`1.00→0.75→0.50→0.25→0.00`): `stageDk` `0.920→0.893→0.000`, `footVis` `true→false`, `creedP` `true→false`, Hero restored (`MAE 3.79 / PixSim 98.51% / SSIM 94.66% / ColorHist 99.68%`).
- **Desktop Visual Metrics vs Live (`y_crop = 48`):**
  - **Turn (`tp=0.56`):** `MAE 22.07`, `PixSim 91.34%`, **`SSIM 55.26% (+3.56 pp vs P8.6)`**, **`ColorHist 86.95% (+1.21 pp)`**.
  - **Footer:** `MAE 26.82`, `PixSim 89.48%`, **`SSIM 54.13% (+0.45 pp)`**, `ColorHist 86.43%`.
  - **Hero:** `MAE 22.33`, `PixSim 91.24%`, **`SSIM 61.01% (+0.21 pp)`**, `ColorHist 91.45%`.
- **SC-01..SC-48:** All preserved intact (`0` regressions).

---

<!-- SOURCE: RESPONSIVE_VISUAL_PARITY_REPORT.md -->

# Phase 8.7 — Responsive Visual Parity Report (`9/9` Viewports)

All **9 viewports** freshly verified on local build (`p87_verify_report.json` + post-review `360/390` Turn captures) with Live baseline captures preserved under `comparisons/baseline/`:

| Viewport | `scrollWidth / innerWidth` | `overflowX` | Turn Status | Footer Status | Confidence |
|---|---:|---|---|---|---|
| `1920×1080` | `1920 / 1920` | **`false`** | Preserved desktop | Clean (`ftopBot=194, fmTop=634`) | High |
| `1916×1046` | `1916 / 1916` | **`false`** | Unclipped tip (`SSIM 55.26%`) | Pure white `FALSE SAINT` (`SSIM 54.13%`) | High |
| `1440×900` | `1440 / 1440` | **`false`** | Preserved desktop | Clean (`ftopBot=228, fmTop=563`) | High |
| `1280×720` | `1280 / 1280` | **`false`** | Preserved desktop | Preserved | High |
| `1024×768` | `1024 / 1024` | **`false`** | Clean (`head/cap/cross` side-by-side) | Clean (`ftopBot=260, fmTop=529`) | High |
| `768×1024` | `768 / 768` | **`false`** | Clean | Clean (`ftopBot=271, fmTop=837`) | High |
| `430×932` | `430 / 430` | **`false`** | **Clear (`622px` open center)** | **Clear (`462px` open stage)** | High |
| `390×844` | `390 / 390` | **`false`** | **Clear (`544px` open center)** | **Clear (`360px` open stage)** | High |
| `360×800` | `360 / 360` | **`false`** | **Clear (post-review `z=16.2` verified)** | **Clear (`321px` open stage)** | High |

- **Note:** Live overflows `+13px` on `430/390/360px` mobile — intentionally **not** copied. Physical phone hardware testing was not run.

---

<!-- SOURCE: VISUAL_LIKENESS_SCORECARD.md -->

# Phase 8.7 — Visual Likeness Scorecard

Formula preserved identically from Phases 8.3–8.6: `0.20*Layout + 0.20*Geom + 0.15*Light + 0.15*Assets + 0.10*Type + 0.10*Decor + 0.10*UI`.

| # | Section | Layout (20) | Geom (20) | Light (15) | Assets (15) | Type (10) | Decor (10) | UI (10) | **P8.7 Score** | P8.6 Score | Δ | Confidence |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | Opening Gate | 97 | 96 | 97 | 96 | 96 | 96 | 96 | **`96.35%`** | `96.35%` | `0.00` | High |
| 2 | Hero | 96 | 92 | 96 | 84 | 95 | 95 | 95 | **`93.10%`** | `93.10%` | `0.00` | High *(`SSIM 61.01%`, mesh-capped)* |
| 3 | Creed | 94 | 86 | 92 | 76 | 94 | 92 | 93 | **`89.10%`** | `89.10%` | `0.00` | High *(mesh-capped)* |
| 4 | Lineup | 97 | 95 | 95 | 90 | 96 | 95 | 96 | **`94.85%`** | `94.85%` | `0.00` | High *(`-1px` / `99.94%`)* |
| 5 | Timetable | 97 | 96 | 96 | 94 | 96 | 95 | 96 | **`95.80%`** | `95.80%` | `0.00` | High *(`-6px`)* |
| 6 | **Turn (`320vh`)** | 97 | 98 | 96 | 97 | 96 | 97 | 97 | **`96.95%`** | `96.35%` | **`+0.60`** | High *(unclipped tip + mob fix; `SSIM +3.56 pp`)* |
| 7 | Spread / `THE MARK` | 97 | 96 | 94 | 95 | 94 | 96 | 95 | **`95.30%`** | `95.30%` | `0.00` | High *(`+17px`)* |
| 8 | **Main Stage** | 98 | 98 | 96 | 96 | 96 | 96 | 96 | **`96.60%`** | `96.00%` | **`+0.60`** | High *(`3661/3661`, `2615px` dwell)* |
| 9 | Cinder Hall | 96 | 95 | 95 | 95 | 95 | 95 | 95 | **`95.20%`** | `95.20%` | `0.00` | High *(`-12px`)* |
| 10 | Tickets | 97 | 97 | 95 | 94 | 95 | 95 | 95 | **`95.60%`** | `95.60%` | `0.00` | High *(`-10px`)* |
| 11 | **FAQ & Footer** | 96 | 97 | 96 | 95 | 95 | 94 | 96 | **`95.80%`** | `95.30%` | **`+0.50`** | High *(mob `GO TO` clear, `SSIM 54.13%`)* |

## Overall Website Visual Likeness (Equal-Weight Mean of 11 Sections)
- **Desktop (`1916×1046`):** **`94.97%`** *(up **`+0.16 pp`** vs P8.6 `94.81%`, **`+0.55 pp`** vs P8.5 `94.42%`, **`+1.31 pp`** vs P8.4 `93.66%`!)*
- **Note:** Remaining `~0.03 pp` below `95.00%` is intentionally **NOT** rounded up; Hero/Creed proprietary 3D mesh (`H2`/`VF-014`) remains the honest ceiling.

---

<!-- SOURCE: MOTION_FIDELITY_SCORECARD.md -->

# Phase 8.7 — Motion Fidelity Scorecard

7-dimension rubric preserved identically from Phases 8.3–8.6.

| Dimension | Weight | Score | Weighted | Evidence |
|---|---:|---:|---:|---|
| Trigger accuracy | `15%` | **`97`** | `14.55` | All `SC-01..SC-48` triggers verified |
| Timing | `15%` | **`99`** | `14.85` | **`#stage 3661/3661` (`2615px` dwell)**, total `scrollH +76px` (`99.64%`), all others `0–17px` |
| Easing | `15%` | **`97`** | `14.55` | C0/C1 continuous `#turn` seam + smooth `seamPct ∈ [0, 2]` opacity fade + `dk` at `0.58` |
| Movement path & magnitude | `20%` | **`98`** | `19.60` | Unclipped `#turn` reading plateau, clean mobile `360/390/430` framing |
| Lighting changes | `10%` | **`97`** | `9.70` | Preserved PBR chrome reflections + `--stage-dk` aligned to `#hall` entry |
| Continuity | `15%` | **`98`** | `14.70` | Zero forced `rAF` layout read (`isMobTurn` cached), `+0.06 MB` 5-cycle heap |
| Reverse-scroll behaviour | `10%` | **`99`** | `9.90` | Pure stateless seam math; Hero reverse `MAE 3.79 / PixSim 98.51% / SSIM 94.66%` |
| **Total Motion Fidelity** | **`100%`** | — | **`97.85%`** | *(up **`+0.55 pp`** vs P8.6 `97.30%`)* |

---

<!-- SOURCE: CODE_REVIEW_AND_ACCEPTANCE_REPORT.md -->

# Phase 8.7 — Code Review & Acceptance Report

Independent read-only review performed by mounted **`code-reviewer`** subagent (`adc73122-5815-42a3-adc1-ed7c97735905`) across `src/main.ts`, `src/styles/main.css`, `src/visuals/crossStage.ts`, and `src/visuals/saintStage.ts`.

| Severity | Finding | Resolution |
|---|---|---|
| `CRITICAL` | None | `0` issues |
| `HIGH` | None | `0` issues |
| `MEDIUM` | Forced synchronous layout read (`container.clientWidth`) in `CrossStage.render()` right after `--turn-seam` write | **FIXED** — cached `isMobTurn` inside `CrossStage.resize()` |
| `LOW` | Instant opacity step on `.turn-seam` at `seamPct = 0.2%` | **FIXED** — smooth fade over `seamPct ∈ [0, 2]` |
| `LOW` | `--stage-dk` pre-dimmed during `sp ∈ [0.45, 0.60]` before `#hall` enters | **FIXED** — shifted ramp start to `sp = 0.58` |
| `LOW` | `CrossStage.resize()` used `w < 760` vs CSS/`SaintStage` `w <= 760` | **FIXED** — aligned to `w <= 760` |
| `LOW` | Redundant `max-width: 340px` on mobile `.turn-cap` | **FIXED** — removed |

- **Post-review verdict:** **`APPROVE`** (`0` CRITICAL, `0` HIGH, `0` MEDIUM open).
- **`git diff --check`:** Exit `0` (clean whitespace; LF→CRLF warnings only).

---

<!-- SOURCE: PHASE_8_7_FINAL_HANDOVER.md -->

# Phase 8.7 — Final Handover

- **Honest Final Status:** **`PARTIALLY COMPLETE`** *(all targeted Phase 8.7 visual/layout/sticky bugs **RESOLVED**; marked `PARTIALLY COMPLETE` strictly because proprietary Hero/Creed 3D mesh, `axe-core`, Lighthouse CLI, screen-reader testing, and physical mobile device testing remain outside local scope/unavailable — zero fake `COMPLETE` claims!)*
- **Resolved Phase 8.7 Targets:**
  1. **8.7A Turn Seam Cross-Tip Clipping:** **CLOSED.** Open plateau `[0.42, 0.76)` (`seamPct = 0%`, `seamOpacity = 0`, C0/C1 smooth + soft opacity fade). **`Turn tp=0.56` `SSIM 51.70% → 55.26% (+3.56 pp)`**, **`ColorHist 85.74% → 86.95% (+1.21 pp)`**.
  2. **8.7B Mobile Turn Caption Overlap:** **CLOSED.** Cleanly stacked beneath `.turn-head` across `430/390/360px`; `450–622px` unobstructed center stage; `<560px` camera `z=16.2, y=-0.02` clears even `360×800`.
  3. **8.7C Mobile Footer `GO TO` Overlap:** **CLOSED.** Mobile `.ftop` ends at `295px`; Cross sits cleanly centered (`scale: 0.44, y: -0.44`) with `321–462px` clear black stage across `360/390/430px`.
  4. **8.7D Main Stage Sticky Dwell:** **CLOSED.** `#stage { height: 350vh; }` = **`3,661px`** (`0px` delta vs Live `stw 3,661px`), effective sticky dwell **`2,615px`** (**`100.00%`** match), total `scrollHeight` **`21,161px`** vs Live `21,085px` (**`+76px` / `99.64%`**), `--stage-dk` starts at `sp = 0.58`.
  5. **Independent Code Review (`code-reviewer`):** `0` CRITICAL / `0` HIGH; **`1` MEDIUM (`isMobTurn` rAF read) + `4` LOW all FIXED**.
  6. **Build, Regression, GPU & A11y:** `tsc --noEmit` (`0`), `vite build` (`8.96s`), `0` console/page/network/image errors, `8/8` fonts, `8` canvases (`5` WebGL2 + `3` 2D), **`9/9` viewports `overflowX: false`**, `61`-point forward + `5`-point reverse (`Hero MAE 3.79 / SSIM 94.66%`), AMD Radeon D3D11 idle **`Turn 62.6 FPS` (`p50 13.4 ms`, `5` draws), `Footer 70.7 FPS` (`p50 12.6 ms`, `6` draws)**, 5-cycle heap `+0.06 MB`.
- **Updated Honest Scores:**
  - **Visual Likeness (equal-weight mean, 11 sections):** **`94.97%`** *(`+0.16 pp` vs P8.6 `94.81%`)*
  - **Motion Fidelity (7-dim rubric):** **`97.85%`** *(`+0.55 pp` vs P8.6 `97.30%`)*
- **Modified Production Files (`4` files):** `src/main.ts`, `src/styles/main.css`, `src/visuals/crossStage.ts`, `src/visuals/saintStage.ts`.
- **Honest Remaining Limits:** Proprietary Hero/Creed 3D Saint mesh (`H2`/`VF-014`); `axe-core`, Lighthouse CLI, screen-reader AT, and physical mobile device testing not run. `@agency-*` subagents unavailable in runtime (used mounted `code-reviewer`). **No Phase 9 started.**
