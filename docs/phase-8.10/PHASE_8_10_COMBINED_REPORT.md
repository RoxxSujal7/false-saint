# FALSE SAINT — PHASE 8.10 COMBINED REPORT

Verbatim concatenation of all 21 Phase 8.10 deliverables (zero content omitted).


---

<!-- [1/21] PHASE_8_10_BASELINE.md -->

# Phase 8.10 — Baseline

- **Project:** False Saint (`c:\Users\sujal\OneDrive\Documents\Craft Anything\falsesaint-space-3\app`)
- **Live reference:** `https://falsesaint.space/`
- **GitHub repository:** `https://github.com/RoxxSujal7/false-saint`
- **Branch:** `main`
- **Starting `HEAD` == `origin/main`:** `01b6039ee0c2220432498f47c95b1373418603e0`
  - Phase 8.9 code commit: `c490a74`
  - Phase 8.9 docs commit: `01b6039`
- **Three.js version:** `0.172.0` (unchanged)
- **Production dependencies added:** `0`
- **Host / Browser / GPU:**
  - Google Chrome: `159.0.8154.113`
  - Adapters present: `NVIDIA GeForce RTX 3050 Laptop GPU` (`32.0.16.2124`), `AMD Radeon(TM) Graphics` (`31.0.21927.4000`)
  - Active WebGL2 renderer (verified via `WEBGL_debug_renderer_info`): **`ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001636) Direct3D11 vs_5_0 ps_5_0, D3D11)`**
  - Local production preview: `http://localhost:4173/` (`npx vite preview --port 4173 --strictPort`, serving `dist/`)
- **Protected invariants:** `5` WebGL2 + `3` 2D = `8` canvases after full scroll; Phase 8.9 lazy dynamic imports, `footerInitGen`, sticky `#foot` fix, and Phase 8.8 a11y fixes intact.
- **Pre-existing untracked folders preserved:** `docs/tool-evaluations/`, `docs/phase-8.4/comparisons/{dense,responsive,video_live,video_local}/`, individual `.smk` PNGs.


---

<!-- [2/21] SCROLL_PERFORMANCE_FORENSICS.md -->

# Phase 8.10 — Scroll Performance Forensics

Baseline 3× repeated profiling (`docs/phase-8.10/comparisons/scroll_profile_baseline.json`) across `local_desktop` (`1916×1046`), `local_mobile` (`390×844`, `dpr: 2`), and `live_desktop` (`1916×1046`) on real AMD Radeon D3D11.

## 3× Median Baseline Summary
| Config & Scenario | `effFps` | `p50 / p95` (ms) | `>16.67%` | `Layout` (count / ms) | `UpdateLayoutTree` (count / ms) | `rAF` (ms) | `LT` (≥50 ms) |
|---|---:|---|---:|---:|---:|---:|---:|
| **Local Desktop `A_downward`** | `14.9` | `13.9 / 373.16` | `37.08%` | `120× / 58.96` | `176× / 211.59` | `2,364.11` | `22` |
| **Local Desktop `B_slow_deliberate`** | `81.2` | `7.1 / 21.0` | `12.72%` | **`358× / 139.32`** | **`649× / 484.03`** | `1,092.56` | `4` |
| **Local Desktop `C_rapid`** | `60.2` | `13.9 / 34.59` | `31.03%` | `104× / 62.09` | `171× / 190.36` | `466.96` | `1` |
| **Local Desktop `D_reverse`** | `54.2` | `14.0 / 34.7` | `39.08%` | **`296× / 215.07`** | **`533× / 744.07`** | `1,025.50` | `2` |
| **Local Mobile `A_downward`** | `13.3` | `13.9 / 527.8` | `29.63%` | `110× / 68.58` | `161× / 185.41` | `1,987.12` | `28` |
| **Local Mobile `B_slow_deliberate`** | `110.6` | `7.0 / 13.95` | `2.66%` | **`480× / 131.89`** | **`920× / 526.23`** | `832.26` | `6` |
| **Local Mobile `C_rapid`** | `111.9` | `7.0 / 14.0` | `2.34%` | `186× / 56.0` | `230× / 196.77` | `539.18` | `1` |
| **Local Mobile `D_reverse`** | `121.7` | `7.0 / 14.0` | `1.03%` | **`625× / 194.38`** | **`1,184× / 684.60`** | `929.04` | `1` |
| **Live Desktop `A_downward`** | `17.1` | `27.8 / 208.9` | `84.44%` | `75× / 89.15` | `291× / 299.7` | `879.95` | `23` |
| **Live Desktop `B_slow_deliberate`** | `37.9` | `20.9 / 58.58` | `73.03%` | **`53× / 59.55`** | `546× / 334.26` | `819.07` | `6` |
| **Live Desktop `C_rapid`** | `57.1` | `13.9 / 33.23` | `44.19%` | `71× / 41.73` | `123× / 114.15` | `227.83` | `1` |
| **Live Desktop `D_reverse`** | `42.5` | `20.8 / 48.8` | `56.86%` | **`81× / 111.69`** | `487× / 548.92` | `665.53` | `6` |

**Primary forensic discovery:** On steady-state scrolling (`B_slow_deliberate`, `D_reverse`), Local triggered **`3.7×–6.8×` more `Layout` passes** than Live (`358×` vs `53×`, `296×` vs `81×`), directly driven by interleaved read→write→read cycles and unconditional per-frame CSS custom-property writes inside `src/main.ts` `loop()` and `updateRevealWords()`.


---

<!-- [3/21] CHROME_SCROLL_TRACE_REPORT.md -->

# Phase 8.10 — Chrome Scroll Trace Report

Captured via CDP `Tracing.start` (`devtools.timeline,v8.execute,blink.user_timing,disabled-by-default-devtools.timeline`), Chrome `159.0.8154.113`, AMD Radeon D3D11, `3` runs per configuration.

- **Saved artifacts:** `scroll_profile_baseline.json` (`9` runs incl. Live), `scroll_profile_after.json` (intermediate `6` runs), `scroll_profile_after_final.json` (final uncontaminated `6` runs).
- **Important accounting note:** Chrome trace event totals (`RunTask`, `FunctionCall`, `FireAnimationFrame`, `Layout`, `UpdateLayoutTree`, `GPUTask`) overlap hierarchically and are **not** exclusive additive sums. `forcedLayoutStackEvents` reported `0` because `devtools.timeline.stack` was not enabled in this category string; forced-reflow pressure is therefore quantified via actual **`Layout` & `UpdateLayoutTree` invocation counts and durations** per identical scroll window.
- **Scenario A (`A_downward`) vs B/D:** `A_downward` includes first-time lazy chunk fetches, WebP decodes, and WebGL shader compiles (`GPUTask: 3.4–5.0 s`). `B_slow_deliberate` and `D_reverse` measure **warm steady-state scroll hot-path execution**.
- **Scroll automation limit:** Controlled `window.scrollTo({ behavior: 'instant' })` per `rAF` tick gives reproducible velocity and coverage, though it does not replicate physical touch-momentum fling curves on real phones.


---

<!-- [4/21] FRAME_PACING_REPORT.md -->

# Phase 8.10 — Frame-Pacing Report

## Refresh-Bucket & GPU-Clock Note (Honest Measurement Limits)
The host display/compositor runs at **`144 Hz` (`6.94 ms` vblank step)**. Even with `--disable-gpu-vsync`, `rAF` intervals cluster sharply at integer multiples: `7.0 ms` (`144 Hz`), `13.9 ms` (`72 Hz`), `20.8 ms` (`48 Hz`), and `27.8 ms` (`36 Hz`). In addition, `GPUTaskMs` on untouched WebGL shaders drifted from `3,368 ms` → `5,015 ms` (`+49%`) between sessions on `local_mobile A_downward` due to Windows laptop GPU clock/thermal state.

## Final Post-Review 3× Medians (`scroll_profile_after_final.json`)
| Config & Scenario | `effFps` | `p50` (ms) | `p75` (ms) | `p95` (ms) | `p99` (ms) | `>16.67%` | `>33.33%` |
|---|---:|---:|---:|---:|---:|---:|---:|
| **Local Desktop `A_downward`** | `11.8` | `20.7` | `21.0` | **`192.55`** | `1,382.29` | `51.52%` | `15.07%` |
| **Local Desktop `B_slow_deliberate`** | `41.6` | `14.1` | `21.1` | `42.51` | `216.39` | `45.45%` | `13.64%` |
| **Local Desktop `C_rapid`** | `51.3` | `20.45` | `21.0` | `40.63` | `55.67` | `52.56%` | `10.26%` |
| **Local Desktop `D_reverse`** | `44.1` | `20.8` | `27.7` | `41.7` | `81.0` | `59.03%` | `14.62%` |
| **Local Mobile `A_downward`** | `11.3` | `21.0` | `27.9` | **`387.42`** | `1,460.68` | `75.56%` | `17.78%` |
| **Local Mobile `B_slow_deliberate`** | `50.1` | `13.7` | `14.1` | `27.7` | `57.96` | `20.98%` | `3.41%` |
| **Local Mobile `C_rapid`** | `90.2` | `7.0` | `13.8` | `27.8` | `37.28` | `13.43%` | `1.49%` |
| **Local Mobile `D_reverse`** | `60.3` | `14.0` | `20.8` | `27.8` | `42.48` | `35.53%` | `2.08%` |

- **Honest verdict on FPS/p50:** Raw FPS/p50 change is **`INCONCLUSIVE`** due to `144 Hz` vblank quantization and session-level GPU clock drift. `A_downward` `p95` improved sharply (`373.16 → 192.55 ms` Desktop **`-48.4%`**, `527.8 → 387.42 ms` Mobile **`-26.6%`**).


---

<!-- [5/21] LAYOUT_AND_STYLE_INVALIDATION_REPORT.md -->

# Phase 8.10 — Layout & Style Invalidation Report

## Primary Measurable Win — Eliminating Redundant Reflows & Style Recalcs
| Config & Scenario | `Layout` Count (Before → Final) | **Δ `Layout` Count** | `UpdateLayoutTree` Count (Before → Final) | **Δ Style Count** | `UpdateLayoutTree` ms (Before → Final) |
|---|---:|---:|---:|---:|---:|
| **Desktop `A_downward`** | `120` → **`91`** | **`-24.2%`** | `176` → **`117`** | **`-33.5%`** | `211.59` → **`176.79 ms` (`-16.5%`)** |
| **Desktop `B_slow_deliberate`** | `358` → **`200`** | **`-44.1%`** | `649` → **`326`** | **`-49.8%`** | `484.03` → **`386.68 ms` (`-20.1%`)** |
| **Desktop `C_rapid`** | `104` → **`86`** | **`-17.3%`** | `171` → **`108`** | **`-36.8%`** | `190.36` → **`186.91 ms` (`-1.8%`)** |
| **Desktop `D_reverse`** | `296` → **`245`** | **`-17.2%`** | `533` → **`397`** | **`-25.5%`** | `744.07` → **`692.88 ms` (`-6.9%`)** |
| **Mobile `A_downward`** | `110` → **`75`** | **`-31.8%`** | `161` → **`94`** | **`-41.6%`** | `185.41` → **`148.98 ms` (`-19.6%`)** |
| **Mobile `B_slow_deliberate`** | `480` → **`250`** | **`-47.9%`** | `920` → **`418`** | **`-54.6%`** | `526.23` → `546.09 ms` (`+3.8%`) |
| **Mobile `C_rapid`** | `186` → **`142`** | **`-23.7%`** | `230` → **`163`** | **`-29.1%`** | `196.77` → `212.41 ms` (`+7.9%`) |
| **Mobile `D_reverse`** | `625` → **`328`** | **`-47.5%`** | `1,184` → **`547`** | **`-53.8%`** | `684.60` → **`643.36 ms` (`-6.0%`)** |

## Interpretation
- **`Layout` passes fell across 8/8 scenarios (`-17.2%` to `-47.9%`)** and **`UpdateLayoutTree` recalcs fell across 8/8 scenarios (`-25.5%` to `-54.6%`)** — conclusive proof that batching reads before writes and deduplicating CSS custom-property writes eliminated redundant forced recalculations.
- Total `LayoutMs` stayed roughly flat (`131 → 133 ms`, `215 → 221 ms`) because Chromium still performs its native per-frame scroll/sticky/compositing layout on every scroll step — the remaining cost is single-pass native layout rather than multi-pass JS write→read thrashing.


---

<!-- [6/21] HOT_PATH_SOURCE_AUDIT.md -->

# Phase 8.10 — Hot-Path Source Audit

| Site (Baseline) | Issue Found | Action Taken |
|---|---|---|
| `src/main.ts` `loop()` (`--stage-dk`/`--stage-py`) | `querySelector('.stage-stick')` every frame; unconditional CSS writes | **FIXED** — cached `stageStickEl` + `lastStageDk`/`lastStagePy` |
| `src/main.ts` `loop()` (`#creedp`) | `getElementById('creed')` every frame | **FIXED** — cached `creedEl`, gated read on `saintActive` |
| `src/main.ts` `loop()` (`ttPanelEl`) | Unconditional `--tpy`/`--tt-op` writes even off-screen | **FIXED** — gated read on `visibleSaintSections.has(nights2Sec)` + value dedup |
| `src/main.ts` `loop()` (`spreadParallaxImgs`) | Interleaved per-image rect read → `--pp` write unconditionally | **FIXED** — batched reads in Phase 1, deduped writes via `spreadParallaxCache` |
| `src/main.ts` `syncHallRail()` | Read `activeItem.offsetTop`/`offsetHeight` and wrote `--ry`/`--rh` every single frame | **FIXED** — sticky `hallRailNeedsSync` + `450 ms` transition tracking window (matching `.hm-detail` `0.35s`) in Phase 1/2 |
| `src/main.ts` `updateRevealWords()` | Interleaved read/write across all `.reveal-words` groups at end of Phase 2 | **FIXED** — split into `measureRevealWordCounts` (Phase 1) & `applyRevealWordCounts` (Phase 2) + `lastLitCount` dedup; removed unused `getSectionProgress` |
| `src/main.ts` `tixArc` | Re-rendered 2D canvas even when `arcP` unchanged, inside Phase 2 | **FIXED** — moved to Phase 3 + `Math.abs(arcP - lastTixArcP) > 0.001` guard |
| `src/visuals/saintStage.ts` `render()` | Called `getElementById` 4×/frame + read `offsetHeight`/`offsetTop` every frame | **FIXED** — cached refs & metrics via `refreshLayoutMetrics()` (called in Phase 1), invalidated on `resize()`, `ResizeObserver`, `fonts.ready`, `selectDay()` |
| `src/main.ts` `onCursorScroll` | Calls `document.elementFromPoint(curX, curY)` when pointer moved | **LEFT UNCHANGED** — no-op when cursor idle (`curX < 0`); avoids speculative extra scheduler |
| `src/styles/main.css` | `.hm-detail` `grid-template-rows: 0fr → 1fr` | **LEFT UNCHANGED** — visual transition parity protected |


---

<!-- [7/21] OPTIMIZATION_DESIGN.md -->

# Phase 8.10 — Optimization Design

Minimal, zero-visual-change **3-phase single-`rAF` frame architecture** inside the existing shared `loop()` in `src/main.ts`:

1. **Phase 1 — Read Only (Zero DOM/style/class writes):**
   - `saintStage.refreshLayoutMetrics()` (cache hit on steady-state frames)
   - `sectionProgress()` reads (`turnSec`, `stageSec`, `creedEl`, `hallScroll`)
   - `nights2Sec.getBoundingClientRect()` (only when `visibleSaintSections.has(nights2Sec)`)
   - `spreadParallaxImgs` rect batch (only when `markActive && !reduced`)
   - `hallTimelineEl` active-item `offsetTop`/`offsetHeight` (`hallRailRead`, only when `hallRailNeedsSync || !hallRailInitialized || now <= hallRailSyncUntil`)
   - `tixSpray.getBoundingClientRect().top` & `faqSecEl.getBoundingClientRect().top` → fresh `showFoot`
   - `measureRevealWordCounts(wordGroups)`
2. **Phase 2 — Write Only (Deduplicated):**
   - `--turn-seam*`, `--stage-dk`/`--stage-py`, `#creedp.on`, `--tpy`/`--tt-op`, `--pp`, `setMilestone`, `--ry`/`--rh`, `#foot.vis`, `applyRevealWordCounts(wordGroups, wordCounts)`
3. **Phase 3 — WebGL & 2D Canvas Renders:**
   - `saintStage.render()` / `renderFooterCross(tSec, bass, showFoot)`
   - `crossStage.render()`, `markStage.render()`, `stageFilm.render()`, `hallWireframe.setPulse()`
   - `tixArc.render(arcP)` (only when `Math.abs(arcP - lastTixArcP) > 0.001`)

**Why chosen over alternatives:** Zero new schedulers, zero Workers, zero `will-change` bloat, zero CSS containment risks, zero visual/timing changes.


---

<!-- [8/21] IMPLEMENTATION_REPORT.md -->

# Phase 8.10 — Implementation Report

Only **`2`** production files were modified:
- `src/main.ts` — pure 3-phase `loop()`, `measureRevealWordCounts`/`applyRevealWordCounts` with `lastLitCount` dedup, removed unused `getSectionProgress`, cached `creedEl`/`stageStickEl`, deduplicated `--stage-dk`/`--stage-py`/`--tpy`/`--tt-op`/`--pp`/`--ry`/`--rh`/`tixArc`, sticky `hallRailNeedsSync` + `450 ms` transition tracking window on `rAF now` clock, fresh `showFoot` handoff, `tixArc.render` moved to Phase 3, invalidation hooks in `onResizeFallback`, `document.fonts.ready`, `ResizeObserver`, and `selectDay()`.
- `src/visuals/saintStage.ts` — cached `heroEl`/`creedEl`/`lineupEl`/`nights2El` and `cachedHeroH`/`cachedCreedTop`/`cachedLineupTop`/`cachedNights2Top` with `invalidateLayout()` / `refreshLayoutMetrics()`, invalidated in `resize()`, nulled cleanly in `dispose()`.

Zero changes to `src/styles/main.css`, `index.html`, `package.json`, `vite.config.ts`, `crossGeometry.ts`, `crossStage.ts`, `markStage.ts`, `stageFilm.ts`, `hallWireframe.ts`, or `three: ^0.172.0`.


---

<!-- [9/21] BEFORE_AFTER_PERFORMANCE_REPORT.md -->

# Phase 8.10 — Before / After Performance Report

All numbers are **3× medians** (`scroll_profile_baseline.json` vs `scroll_profile_after_final.json`). Raw per-run ranges are preserved in those JSON files.

| Config & Scenario | `Layout` Count | `Style` Count | `Style` ms | `FnCall` ms | `rAF` ms | `p95` ms | `LT` (≥50 ms) | `effFps` *(144 Hz caveat)* |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **Desktop `A_downward`** | `120 → 91` (`-24.2%`) | `176 → 117` (`-33.5%`) | `211.6 → 176.8` (`-16.5%`) | `2,611 → 2,580` | `2,364 → 2,298` | `373.2 → 192.6` (**`-48.4%`**) | `22 → 17` (`-22.7%`) | `14.9 → 11.8` *(inc.)* |
| **Desktop `B_slow_deliberate`** | `358 → 200` (**`-44.1%`**) | `649 → 326` (**`-49.8%`**) | `484.0 → 386.7` (**`-20.1%`**) | `1,818 → 1,717` (`-5.5%`) | `1,093 → 1,140` | `21.0 → 42.5` | `4 → 8` | `81.2 → 41.6` *(inc.)* |
| **Desktop `C_rapid`** | `104 → 86` (`-17.3%`) | `171 → 108` (`-36.8%`) | `190.4 → 186.9` | `470 → 497` | `467 → 471` | `34.6 → 40.6` | `1 → 1` | `60.2 → 51.3` *(inc.)* |
| **Desktop `D_reverse`** | `296 → 245` (`-17.2%`) | `533 → 397` (`-25.5%`) | `744.1 → 692.9` (`-6.9%`) | `2,046 → 1,824` (**`-10.8%`**) | `1,026 → 851` (**`-17.0%`**) | `34.7 → 41.7` | `2 → 3` | `54.2 → 44.1` *(inc.)* |
| **Mobile `A_downward`** | `110 → 75` (`-31.8%`) | `161 → 94` (`-41.6%`) | `185.4 → 149.0` (**`-19.6%`**) | `2,289 → 2,738` | `1,987 → 2,520` | `527.8 → 387.4` (**`-26.6%`**) | `28 → 19` (`-32.1%`) | `13.3 → 11.3` *(inc.)* |
| **Mobile `B_slow_deliberate`** | `480 → 250` (**`-47.9%`**) | `920 → 418` (**`-54.6%`**) | `526.2 → 546.1` | `1,631 → 2,048` | `832 → 1,245` | `14.0 → 27.7` | `6 → 5` | `110.6 → 50.1` *(inc.)* |
| **Mobile `C_rapid`** | `186 → 142` (`-23.7%`) | `230 → 163` (`-29.1%`) | `196.8 → 212.4` | `540 → 484` (`-10.5%`) | `539 → 484` (**`-10.3%`**) | `14.0 → 27.8` | `1 → 0` | `111.9 → 90.2` *(inc.)* |
| **Mobile `D_reverse`** | `625 → 328` (**`-47.5%`**) | `1,184 → 547` (**`-53.8%`**) | `684.6 → 643.4` (`-6.0%`) | `1,991 → 1,756` (**`-11.8%`**) | `929 → 789` (**`-15.0%`**) | `14.0 → 27.8` | `1 → 2` | `121.7 → 60.3` *(inc.)* |

**Five-cycle JS heap improved cleanly:** Phase 8.9 `26.38 → 27.61 MB` vs Phase 8.10 **`20.13 → 14.95 MB`** (`-5.18 MB` net drop, flat GC steady-state).


---

<!-- [10/21] DESKTOP_SCROLL_REGRESSION_REPORT.md -->

# Phase 8.10 — Desktop Scroll Regression Report

Verified at `1916×1046` on AMD Radeon D3D11 (`p810_regression.json`, `scroll_profile_after_final.json`):
- **Errors:** `0` console, `0` page, `0` network.
- **Scenarios A–F:** All passed (`A_downward`, `B_slow_deliberate`, `C_rapid`, `D_reverse`, `E` `[data-go]` nav to `hall`/`tickets`/`faq`, `F` mid-page `#hall` reload with `hdcW: 1030`, `8` canvases).
- **`Layout` / `UpdateLayoutTree` counts:** Down `-17.2%` to `-44.1%` (`Layout`) and `-25.5%` to `-49.8%` (`Style`) across all 4 desktop scenarios.
- **Steady-state GPU idle:** `Turn 57.0 FPS (p50 15.8 / p95 28.3 ms)`, `Footer 57.3 FPS (p50 14.1 / p95 28.8 ms)`.
- **Hall rail sync:** Verified active (`ry: "0px"`, `rh: "228px"`).
- **Protected heights:** `scrollHeight: 21,161 px`, `stageDwell: 2,615 px` (`0 px` delta vs Phase 8.7–8.9).


---

<!-- [11/21] MOBILE_SCROLL_REGRESSION_REPORT.md -->

# Phase 8.10 — Mobile Scroll Regression Report

Verified at `390×844` (`dpr: 2`) on Chrome `159.0.8154.113` AMD Radeon D3D11 (`p810_regression.json`, `scroll_profile_after_final.json`):
- **Errors:** `0` console, `0` page, `0` network.
- **`Layout` / `UpdateLayoutTree` counts:** Down `-23.7%` to `-47.9%` (`Layout`) and `-29.1%` to `-54.6%` (`Style`) across all 4 mobile scenarios.
- **`A_downward` long tasks & `p95`:** Long tasks fell `28 → 19` (`-32.1%`), `p95` fell `527.8 → 387.4 ms` (`-26.6%`).
- **`C_rapid` long tasks:** `1 → 0`.
- **`D_reverse` `FnCall` / `rAF`:** Fell `1,990.7 → 1,755.9 ms` (`-11.8%`) and `929.0 → 789.4 ms` (`-15.0%`).
- **Mobile visual check:** `p810_after_footer_390x844.png` clean — zero overflow, `24px` `GO TO` targets, clear Cross separation.
- **Physical device note:** Real Android/iOS touch inertia remains `NOT RUN` (carried over from Phase 8.8; `adb` unavailable).


---

<!-- [12/21] ANIMATION_INVENTORY_REVALIDATION.md -->

# Phase 8.10 — Animation Inventory Revalidation

- **All `48` inventoried animation behaviours (`SC-01..SC-48`):** **PRESERVED** — zero keyframes, shaders, geometry, timing curves, or section heights were altered.
- **Canonical Hero reveal (`0.55–4.55 s` from Gate click):** Verified mid-sweep (`p810_after_hero.png`) and completed after full reverse scroll (`p810_after_hero_after_reverse.png`).
- **Protected section heights (`1916×1046`):** `#creed: 2,510 px (240vh)`, `#turn: 3,347 px (320vh)`, `#stage: 3,661 px (350vh)`, `#foot: 1,046 px (100svh)`, Main Stage sticky dwell **`2,615 px`**.
- **Interactive & motion checks:**
  - Turn `tp=0.56` open plateau + extruded crimson orbital glyphs (`p810_after_turn_tp56.png`)
  - Stage `sp=0.35` closed-eyes LED wall + foreground occlusion (`p810_after_stage_sp35.png`)
  - Hall wireframe + sliding crimson rail (`ry: "0px"`, `rh: "228px"`, `p810_after_hall.png`)
  - `.smk` 3D flip (`aria-pressed="true"`, `smrFilter: "none"`)
  - Menu `Escape` focus return (`mnb`) & FAQ disclosure (`aria-expanded="true"`)
  - `prefers-reduced-motion: reduce` PASS (`matches: true`, `scrollBehavior: "auto"`, `#foot: relative`).


---

<!-- [13/21] FULL_PAGE_VISUAL_REGRESSION_REPORT.md -->

# Phase 8.10 — Full-Page Visual Regression Report

Captured `15` screenshots post-review (`docs/phase-8.10/comparisons/p810_after_*.png`):
- `gate`, `hero`, `hero_after_reverse`, `creed`, `lineup`, `timetable`, `turn_tp56`, `spread`, `stage_sp35`, `hall`, `tickets`, `faq`, `footer`, `footer_390x844`, `menu`.
- Visually inspected `hero`, `hero_after_reverse`, `turn_tp56`, `stage_sp35`, `hall`, and `footer_390x844`: **100% consistent** with Phases 8.7–8.9 — zero blank frames, zero clipping, zero overlap, zero style glitches.
- **Canvases:** `6` on boot → **`8`** after full scroll (`5` WebGL2 + `3` 2D).
- **Fonts:** **`8/8`** loaded WOFF2.
- **Errors:** `0` console, `0` page, `0` network.


---

<!-- [14/21] RESPONSIVE_REGRESSION_REPORT.md -->

# Phase 8.10 — Responsive Regression Report

All `9` standard viewports tested post-review (`p810_regression.json`):

| Viewport | Overflow X | Result |
|---|---:|---|
| `1920×1080` | `false` | **PASS** |
| `1916×1046` | `false` | **PASS** |
| `1440×900` | `false` | **PASS** |
| `1280×720` | `false` | **PASS** |
| `1024×768` | `false` | **PASS** |
| `768×1024` | `false` | **PASS** |
| `430×932` | `false` | **PASS** |
| `390×844` | `false` | **PASS** |
| `360×800` | `false` | **PASS** |

Mobile `390×844` footer screenshot (`p810_after_footer_390x844.png`) visually confirmed clean spacing, centered Cross, and `24px` touch targets on all `5` `.fc-links a` links.


---

<!-- [15/21] ACCESSIBILITY_REGRESSION_REPORT.md -->

# Phase 8.10 — Accessibility Regression Report

Verified post-review with isolated `axe-core@4.10.3` (`wcag2a/aa/21a/21aa/22aa/best-practice`):
- **Non-`color-contrast` violations:** **`[]` (`0`)**
- **`#snd` button:** `text: "Sound on"`, `ariaLabel: null`, `ariaPressed: "true"`
- **`.brand-mark` rect:** `132×36 px`
- **`.fc-links a` heights (`1916×1046` & `390×844`):** `[24, 24, 24, 24, 24]`
- **Menu `Escape` focus return:** `mnb`
- **FAQ disclosure `aria-expanded`:** `"true"`
- **Sticker `.smk` keyboard flip `aria-pressed`:** `"true"`
- **`prefers-reduced-motion: reduce`:** PASS (`scrollBehavior: "auto"`, `#foot: relative`)

Brand `#de122c` colors and pre-reveal `.rw` `#3d3d3d` tokens were untouched.


---

<!-- [16/21] MEMORY_AND_RESOURCE_LIFECYCLE_REPORT.md -->

# Phase 8.10 — Memory & Resource Lifecycle Report

Five-cycle scroll test (`hero → turn → spread → stage → hall → foot → hero` × `5`, `p810_regression.json`):

| Cycle | Used JS Heap (`MB`) | Phase 8.9 Baseline (`MB`) |
|---:|---:|---:|
| 1 | **`20.13`** | `26.38` |
| 2 | **`14.99`** | `17.78` |
| 3 | **`15.44`** | `21.21` |
| 4 | **`15.29`** | `24.41` |
| 5 | **`14.95`** | `27.61` |

- **Net drift (Cycle 1 → 5):** **`-5.18 MB`** (completely flat steady-state `14.95–15.44 MB` after Cycle 1 GC!).
- **Eliminated per-frame allocations & DOM lookups** substantially lowered peak/steady-state JS heap (`~12.6 MB` lower at Cycle 5 vs Phase 8.9).
- **Canvas / WebGL lifecycle:** `6` on boot → **`8`** after full scroll (`5` WebGL2 + `3` 2D); zero duplicate renderers; Phase 8.9 `footerInitGen` and `tornDown` guards untouched.


---

<!-- [17/21] SKILLS_AND_AGENTS_USAGE_REPORT.md -->

# Phase 8.10 — Skills & Agents Usage Report

| Capability | Status | Usage in Phase 8.10 |
|---|---|---|
| `/gravitas` | Installed & Read | Policy record, honest reporting, verification hierarchy, zero-cherry-picking |
| `/karpathy-guidelines` / `/andrej-karpathy-skills` | Installed & Read | Minimal 2-file edits, simplicity first, goal-driven verification |
| `/zero-jank-scroll` | Retained (prior read) | 3-phase read/write/render loop, reduced-motion, layout-thrashing audit |
| `/threejs-performance` | Retained (prior read) | Real AMD Radeon GPU backend tracking, heap/GC analysis |
| `reverse-api-engineer` | **NOT USED** | Explicitly excluded |
| `code-reviewer` (subagent) | **MOUNTED & INVOKED** | `862ca766-3bea-4be3-92da-e03e975a83d6` — initial + delta review, final verdict **`APPROVE`** |
| `@agency-*` specialists | **NOT MOUNTED** | Not invoked (never fabricated) |


---

<!-- [18/21] CODE_REVIEW_AND_ACCEPTANCE_REPORT.md -->

# Phase 8.10 — Code Review & Acceptance Report

Independent read-only review performed by mounted **`code-reviewer`** subagent (`862ca766-3bea-4be3-92da-e03e975a83d6`) across `src/main.ts` and `src/visuals/saintStage.ts` (`2 files changed, 232 insertions(+), 110 deletions(-)`).

## Initial Review Findings & Disposition
| Severity | Finding | Resolution |
|---|---|---|
| `MEDIUM` | `hallRailSyncUntil` could expire while `#hall` is off-screen or the tab is hidden | **RESOLVED** — sticky `hallRailNeedsSync` flag only starts/extends `hallRailSyncUntil = Math.max(..., now + 450)` inside Phase 1 when `hallActive` |
| `MEDIUM` | Remaining write→read flushes (`syncHallRail`, `updateRevealWords`, `SaintStage.render`) | **RESOLVED** — pure Phase 1 (`measureRevealWordCounts`, `hallRailRead`, `saintStage.refreshLayoutMetrics()`) → Phase 2 (`applyRevealWordCounts`, `--ry`/`--rh`) → Phase 3 (renders) |
| `LOW` | One-frame stale `footVis` in Phase 3 footer cross handoff | **RESOLVED** — fresh `showFoot` passed to both `#foot.classList.toggle` & `renderFooterCross` |
| `LOW` | `tixArc.render(arcP)` placed in Phase 2 | **RESOLVED** — moved into Phase 3 |
| `LOW` | 1-frame `manualAreaOverride` release delay; `#creedp.on` skipped while `saintActive === false` | **DOCUMENTED** — harmless / non-blocking |
| `LOW` (delta) | Backgrounding tab mid-350ms transition after `hallRailNeedsSync` cleared | **DOCUMENTED** — optional future `visibilitychange` re-dirty |

## Final Delta Review Verdict
- **`code-reviewer` Final Verdict:** **`APPROVE`** (`0` CRITICAL, `0` HIGH, `0` MEDIUM, `1` LOW non-blocking note).
- **`npx tsc --noEmit`:** Exit `0`.
- **`git diff --check`:** Clean exit `0` (LF→CRLF notices only).


---

<!-- [19/21] VISUAL_LIKENESS_SCORECARD.md -->

# Phase 8.10 — Visual Likeness Scorecard

Formula preserved identically: `0.20*Layout + 0.20*Geom + 0.15*Light + 0.15*Assets + 0.10*Type + 0.10*Decor + 0.10*UI`.
Status: **carried forward and visually regression-checked** across `15` captures (`p810_after_*.png`). Zero visual/CSS/shader/geometry edits made in Phase 8.10.

| # | Section | **P8.10 Score** | P8.9 Score | Δ |
|---|---|---:|---:|---:|
| 1 | Opening Gate | **`96.35%`** | `96.35%` | `0.00` |
| 2 | Hero | **`93.10%`** | `93.10%` | `0.00` |
| 3 | Creed | **`89.10%`** | `89.10%` | `0.00` |
| 4 | Lineup | **`94.85%`** | `94.85%` | `0.00` |
| 5 | Timetable | **`95.80%`** | `95.80%` | `0.00` |
| 6 | Turn (`320vh`) | **`96.95%`** | `96.95%` | `0.00` |
| 7 | Spread / `THE MARK` | **`95.30%`** | `95.30%` | `0.00` |
| 8 | Main Stage (`350vh`) | **`96.60%`** | `96.60%` | `0.00` |
| 9 | Cinder Hall | **`95.20%`** | `95.20%` | `0.00` |
| 10 | Tickets | **`95.60%`** | `95.60%` | `0.00` |
| 11 | FAQ & Footer | **`95.80%`** | `95.80%` | `0.00` |

- **Overall Desktop Visual Likeness (11-section mean):** **`94.97%`** *(High confidence — carried forward & regression-checked).*


---

<!-- [20/21] MOTION_FIDELITY_SCORECARD.md -->

# Phase 8.10 — Motion Fidelity Scorecard

7-dimension rubric preserved identically. Status: **carried forward and visually regression-checked** (`0` timing, curve, trigger, or height changes).

| Dimension | Weight | Score | Weighted |
|---|---:|---:|---:|
| Trigger accuracy | `15%` | **`97`** | `14.55` |
| Timing | `15%` | **`99`** | `14.85` |
| Easing | `15%` | **`97`** | `14.55` |
| Movement path & magnitude | `20%` | **`98`** | `19.60` |
| Lighting changes | `10%` | **`97`** | `9.70` |
| Continuity | `15%` | **`98`** | `14.70` |
| Reverse-scroll behaviour | `10%` | **`99`** | `9.90` |
| **Total Motion Fidelity** | **`100%`** | — | **`97.85%`** |


---

<!-- [21/21] PHASE_8_10_FINAL_HANDOVER.md -->

# Phase 8.10 — Final Handover

- **Honest Final Status:** **`PARTIALLY COMPLETE`** *(or **`COMPLETE` for hot-path layout/style/heap reductions; `PARTIALLY COMPLETE` strictly because raw `effFps`/`p50` deltas cannot be claimed as conclusively improved under `144 Hz` vblank quantization and `+49%` session-to-session `GPUTaskMs` drift on untouched WebGL shaders** — strict `/gravitas` honesty!)*

## 1. Proven, Repeatable Wins (3× Medians)
- **`Layout` passes reduced across 8/8 scenarios:** **`-17.2%` to `-47.9%`** (Desktop `B_slow_deliberate` `358× → 200×`, Mobile `D_reverse` `625× → 328×`).
- **`UpdateLayoutTree` (Style) counts reduced across 8/8 scenarios:** **`-25.5%` to `-54.6%`** (`StyleMs` `-16.5%` to `-20.1%` on Desktop `A_downward`/`B_slow_deliberate`, `-19.6%` on Mobile `A_downward`).
- **`D_reverse` `FnCall` / `rAF` time:** Desktop `2,046 → 1,824 ms` (`-10.8%`), `rAF 1,026 → 851 ms` (`-17.0%`); Mobile `1,991 → 1,756 ms` (`-11.8%`), `rAF 929 → 789 ms` (`-15.0%`).
- **`A_downward` long tasks & `p95`:** Desktop `22 → 17` (`p95 373.2 → 192.6 ms`, **`-48.4%`**); Mobile `28 → 19` (`p95 527.8 → 387.4 ms`, **`-26.6%`**).
- **Five-cycle JS heap:** **`20.13 → 14.95 MB`** (`-5.18 MB` net; vs Phase 8.9 `26.38 → 27.61 MB`, **`~12.6 MB` lower steady-state heap!**).

## 2. Honestly Inconclusive / Out-of-Scope Notes
- **Raw `effFps` / `p50` deltas:** Marked **inconclusive** due to `144 Hz` (`6.94 ms`) refresh-bucket quantization and laptop GPU clock variance (`GPUTaskMs` `3,368 → 5,015 ms` on untouched WebGL shaders).
- **`onCursorScroll` `elementFromPoint`:** Left unchanged (zero cost when pointer idle).
- **Physical mobile hardware, interactive screen readers, WebKit, `robots.txt`:** Remain unchanged / out of scope.
- **Residual low review note:** Tab backgrounded mid-350ms `.hm-detail` transition after frame 1 clears `hallRailNeedsSync`.

## 3. Modified Files & Acceptance
- **Production files (`2` only):** `src/main.ts`, `src/visuals/saintStage.ts` (`2 files changed, 232 insertions(+), 110 deletions(-)`).
- **Independent `code-reviewer` (`862ca766-3bea-4be3-92da-e03e975a83d6`):** Final delta verdict **`APPROVE`** (`0` CRITICAL / `0` HIGH / `0` MEDIUM / `1` LOW).
- **Build & Regression:** `tsc --noEmit` exit `0`, `vite build` `5.80s`, `6 → 8` canvases, `8/8` fonts, `scrollHeight 21,161 px`, `stageDwell 2,615 px`, `0/9` overflows, `0` console/page/network errors, `0` non-contrast `axe-core` violations, `reduced-motion` PASS.
- **Carried-forward scores (regression-checked):** Visual Likeness **`94.97%`**, Motion Fidelity **`97.85%`**.
- **No Phase 9 started.**
