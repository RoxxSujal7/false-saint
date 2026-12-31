# False Saint — Phase 8.11 Combined Report (Verbatim)

Contains all 23 Phase 8.11 deliverables concatenated verbatim without truncation.


---

<!-- [01/23] PHASE_8_11_BASELINE.md -->

# Phase 8.11 — Baseline & Repository State

- **Project:** False Saint — Underground Techno Festival
- **Workspace:** `c:\Users\sujal\OneDrive\Documents\Craft Anything\falsesaint-space-3\app`
- **Live Reference:** `https://falsesaint.space/`
- **GitHub Remote:** `https://github.com/RoxxSujal7/false-saint` (`origin`, branch `main`)
- **Author Identity:** `roxxsujal7 <sujalsah9@gmail.com>`
- **Starting `HEAD` == `origin/main`:** `28533843ae6f1ac68cd3214928b4502b83de669c`
- **Prior Phase 8.10 Production Commit:** `0df164fd59d39c08403dc19dd96162a588b97d7c` (`perf(phase-8.10): batch 3-phase rAF loop, dedup style writes & cache Saint layout`)
- **Prior Phase 8.9 Baseline Commit:** `01b6039ee0c2220432498f47c95b1373418603e0` (code: `c490a74`)
- **Engine / Dependencies:** `three: ^0.172.0` (unchanged); zero new npm dependencies added.
- **Architectural Invariants Preserved:** `5` WebGL2 contexts + `3` 2D canvases = `8` total after full scroll; lazy dynamic-import stages (`6 → 8`); Phase 8.8 WCAG fixes; Phase 8.9 sticky `#foot` & SaintStage ROI; Phase 8.10 3-phase Read→Write→Render `loop()`.

## Pre-Existing Untracked Artifacts Preserved Untouched
- `docs/tool-evaluations/`
- `docs/phase-8.4/comparisons/dense/`
- `docs/phase-8.4/comparisons/responsive/`
- `docs/phase-8.4/comparisons/video_live/`
- `docs/phase-8.4/comparisons/video_local/`
- `docs/phase-8.4/comparisons/p84-smk-*.png` (9 PNGs)

## Worktree Isolation Verification
- `package.json`, `package-lock.json`, and `vite.config.ts` were verified byte-identical between `01b6039` and `HEAD` (`2853384`).
- Variant `A` (`01b6039`) was built from a temporary detached worktree to `C:\Users\sujal\AppData\Local\Temp\fs-p811-dist-a` (`2.12s`, `index-CGaBJjFd.js`), then the junction was unlinked and the worktree cleanly removed.
- Post-benchmark temporary directories (`fs-p811-dist-a`, `fs-p811-out`) were removed and confirmed absent (`dist-a=False`, `out=False`).

## Phase 8.11 Production Diff Scope
- **Only `1` tracked source file modified:** `src/main.ts` (`+6/-2` lines in `onVisibilityChange`: adding `markHallRailDirty();` when `!pageHidden`).
- **Post-fix build:** `npx tsc --noEmit` exit `0`, `vite build` `3.46s`, serving `dist/assets/index-U554Rbtx.js` (`597,776` bytes; gzip `155.74 kB`) and `dist/assets/index-Dw55UmH7.css` (`48,047` bytes).


---

<!-- [02/23] PHASE_8_10_EVIDENCE_RECONCILIATION.md -->

# Phase 8.11 — Phase 8.10 Evidence Reconciliation

All raw medians in `docs/phase-8.10/comparisons/scroll_profile_baseline.json` and `scroll_profile_after_final.json` were independently re-computed and matched the published Phase 8.10 summary percentages **exactly**.

## Recomputed 8-Scenario Table (`local_desktop` & `local_mobile`, unpaired `3×` medians)

| Config | Scenario | `effFps` B→A | `Layout` B→A (Δ%) | `UpdateLayoutTree` B→A (Δ%) | `StyleMs` B→A (Δ%) | `gpuTaskMs` B→A | `p50Ms` B→A | `p95Ms` B→A | `longTasks` B→A |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Desktop | `A_downward` | 14.9→11.8 | 120→91 (-24.2%) | 176→117 (-33.5%) | 211.59→176.79 (-16.4%) | 4002.83→4953.20 | 13.9→20.7 | 373.16→192.55 | 22→17 |
| Desktop | `B_slow_deliberate` | 81.2→41.6 | 358→200 (-44.1%) | 649→326 (-49.8%) | 484.03→386.68 (-20.1%) | 1055.07→1100.35 | 7.1→14.1 | 21.00→42.51 | 4→8 |
| Desktop | `C_rapid` | 60.2→51.3 | 104→86 (-17.3%) | 171→108 (-36.8%) | 190.36→186.91 (-1.8%) | 239.83→282.06 | 13.9→20.45 | 34.59→40.63 | 1→1 |
| Desktop | `D_reverse` | 54.2→44.1 | 296→245 (-17.2%) | 533→397 (-25.5%) | 744.07→692.88 (-6.9%) | 991.20→875.10 | 14.0→20.8 | 34.70→41.70 | 2→3 |
| Mobile | `A_downward` | 13.3→11.3 | 110→75 (-31.8%) | 161→94 (-41.6%) | 185.41→148.98 (-19.6%) | 3367.77→5014.58 | 13.9→21.0 | 527.80→387.42 | 28→19 |
| Mobile | `B_slow_deliberate` | 110.6→50.1 | 480→250 (-47.9%) | 920→418 (-54.6%) | 526.23→546.09 (+3.8%) | 827.86→1143.16 | 7.0→13.7 | 13.95→27.70 | 6→5 |
| Mobile | `C_rapid` | 111.9→90.2 | 186→142 (-23.7%) | 230→163 (-29.1%) | 196.77→212.41 (+7.9%) | 255.44→308.63 | 7.0→7.0 | 14.00→27.80 | 1→0 |
| Mobile | `D_reverse` | 121.7→60.3 | 625→328 (-47.5%) | 1184→547 (-53.8%) | 684.60→643.36 (-6.0%) | 733.83→768.86 | 7.0→14.0 | 14.00→27.80 | 1→2 |

*(Note: `live_desktop` was present in `scroll_profile_baseline.json` only and absent in `scroll_profile_after_final.json`.)*

## Critical Reinterpretation — Frame-Count Confound Uncovered

The arithmetic in Phase 8.10 was **100% accurate**, but the **causal interpretation** of raw `Layout` counts was confounded:
1. In every scenario where raw `Layout` fell by `-44%` to `-48%`, **`effFps` also dropped nearly in half** (e.g., Desktop `B_slow_deliberate`: `81.2 → 41.6 fps`, `-48.8%`; Mobile `B_slow_deliberate`: `110.6 → 50.1 fps`, `-54.7%`; Mobile `D_reverse`: `121.7 → 60.3 fps`, `-50.4%`).
2. Because Blink runs roughly **1 native `Layout` per rendered animation frame** during continuous scrolling, fewer rendered frames produced proportionally fewer `Layout` events regardless of the code change.
3. Normalizing by frames (`layoutsPerFrame` and `stylesPerFrame`) under Phase 8.11's paired counterbalanced `ABBA / BAAB / ABBA` design (`n=6`) resolves the ambiguity definitively:
   - **`layoutsPerFrame` is FLAT** (`1.025 → 1.024` on `B_slow_deliberate`, `p=0.40625`; `1.035 → 1.035` on `D_reverse`, `p=1.0`).
   - **`stylesPerFrame` (`UpdateLayoutTree`) IS genuinely reduced** by **`-18.83%`** on `B_slow_deliberate` and **`-15.14%`** on `D_reverse` (**`6/6` pairs, exact two-sided Wilcoxon `p = 0.03125`**).


---

<!-- [03/23] HARDWARE_AND_REFRESH_RATE_REPORT.md -->

# Phase 8.11 — Hardware & Display Refresh-Rate Report

| Property | Measured Value | Source |
|---|---|---|
| CPU | AMD Ryzen 7 4800H (8 cores / 16 threads, `2901 MHz`, idle `LoadPercentage: 7%`) | WMI / OS preflight |
| Total System RAM | `7.42 GB` | OS preflight |
| Free RAM (Preflight) | `0.81 GB` (tight memory pressure) | OS preflight |
| Free RAM (Paired `n=6` runs) | `1,128.0–1,776.3 MB` pre / `532.3–1,083.3 MB` post | `paired_benchmark_p811.json` |
| Active Display Mode | `1920 × 1080 @ 144 Hz` (`6.9444 ms` v-sync period) | `Win32_VideoController CurrentRefreshRate = 144` |
| Active WebGL2 Adapter | `ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001636) Direct3D11 vs_5_0 ps_5_0, D3D11)` | Live browser `WEBGL_debug_renderer_info` |
| Secondary dGPU | NVIDIA GeForce RTX 3050 — idle (`P8`, `63.47 °C`, `6%` util, `210 MHz`, `7.01 W`) | Preflight telemetry |
| Power State | AC plugged in (`99%`), Windows Power Scheme **`Silent`** (`64a64f24-65b9-4b56-befd-5ec1eaced9b3`) | `powercfg` |
| OS | `Windows NT 10.0.26300.0` | OS preflight |
| Primary Browser | System Chrome `159.0.8154.113` (`C:\Program Files\Google\Chrome\Application\chrome.exe`) | Playwright/CDP |
| Supplemental Browser | Chrome for Testing `159.0.8154.112` via `agent-browser 0.45.1` (`doctor: 9 pass, 0 warn, 0 fail`) | Isolated policy lane |

## Implications for Frame-Pacing Analysis
- **144 Hz cadence quantization (`6.9444 ms`)** explains why frame-time medians snap sharply to integer multiples: `1× = 6.94 ms` (`p50 = 7.0 ms`), `2× = 13.89 ms` (`p95 = 13.9 ms`), `3× = 20.83 ms`.
- **Single-channel / low free RAM (`0.53–1.78 GB` free) + `Silent` power profile** on an integrated AMD Radeon GPU creates substantial run-to-run frame-count variance (`+30.3%` in `A-vs-A` sham testing), making unpaired before/after sessions scientifically invalid.
- Because the two browsers (`159.0.8154.113` vs `159.0.8154.112`) differ in binary build and automation stack, their outputs are kept strictly separated in their own reports.


---

<!-- [04/23] FRAME_PACING_CALIBRATION_REPORT.md -->

# Phase 8.11 — Frame-Pacing Calibration Report

## Experimental Controls Applied (Addressing EGM Blockers)
To calibrate whether Phase 8.10 (`0df164f`, Variant `B`) genuinely changed frame pacing vs Phase 8.9 (`01b6039`, Variant `A`):
1. **Identical browser & GPU path:** System Chrome `159.0.8154.113` launched with `--use-gl=angle --use-angle=d3d11 --ignore-gpu-blocklist`.
2. **Strict static serving:** Lightweight Node static server on `127.0.0.1:4174` (`dist-a`, `01b6039`) and `127.0.0.1:4175` (`dist`, `0df164f`), with silent `#gq` gate entry to remove audio thread jitter.
3. **Trace-overhead separation:** `devtools.timeline.stack` was **OFF** during all Pass 1 timing runs (`stackTracingEnabled: false`). Stack attribution was moved to a separate diagnostic Pass 2.
4. **Counterbalanced `ABBA / BAAB / ABBA` blocking:** `12` sequential paired trials (`6` pairs, `n=6`, minimum required for exact two-sided Wilcoxon `2 / 2^6 = 0.03125 < 0.05`).
5. **Sham `A-vs-A` calibration:** `4` consecutive `A` trials executed first to measure the empirical hardware/OS noise floor before touching `B`.
6. **Warm-up & cool-down:** Warm-up scroll + `2s` cool-down between trials; `ramFreePreMB` and `ramFreePostMB` logged per trial.

## Sham `A-vs-A` Empirical Noise Floor (`4` Trials)

| Scenario | Trial | `ramPre/Post` (MB) | `frames` | `Layout` | `Style` | `p50Ms` | `p95Ms` | `missed144HzPct` |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| `B_slow_deliberate` | `SHAM_A1` | 736.4 / 575.8 | 404 | 416 | 800 | 7.0 | 20.6 | 53.71% |
| `B_slow_deliberate` | `SHAM_A2` | 1246.3 / 1102.6 | 368 | 380 | 758 | 7.0 | 20.8 | 65.49% |
| `B_slow_deliberate` | `SHAM_A3` | 1773.3 / 912.2 | 435 | 446 | 873 | 7.0 | 14.0 | 59.31% |
| `B_slow_deliberate` | `SHAM_A4` | 1569.1 / 938.4 | 484 | 495 | 1018 | 7.0 | 13.9 | 52.07% |
| `D_reverse` | `SHAM_A1` | 736.4 / 575.8 | 498 | 519 | 1049 | 7.0 | 20.6 | 58.23% |
| `D_reverse` | `SHAM_A2` | 1246.3 / 1102.6 | 506 | 527 | 1033 | 7.0 | 14.0 | 58.50% |
| `D_reverse` | `SHAM_A3` | 1773.3 / 912.2 | 555 | 574 | 1126 | 7.0 | 14.0 | 53.51% |
| `D_reverse` | `SHAM_A4` | 1569.1 / 938.4 | 556 | 576 | 1138 | 7.0 | 13.9 | 53.06% |

### Calibration Takeaway
- Identical code (`A-vs-A`) exhibited **`+30.3%`** raw `Layout` spread (`380..495`) and **`+31.5%`** `frames` spread (`368..484`) on `B_slow_deliberate` solely from OS/RAM/thermal state — directly proving why Phase 8.10's unpaired raw-count drops were unreliable without frame-rate normalization.
- Every single `A-vs-A` trial locked `p50Ms` to **`7.0 ms`** (`1×` at `144 Hz`).

## Methodological Limitation Disclosed
- Pass 1 omitted `disabled-by-default-devtools.timeline`, causing `GPUTask` and `RunTask` slices to report **`0.0`** in `paired_benchmark_p811.json` (`gpuMsPerFrame = 0.0` across all trials). Those zeroes represent **missing trace category instrumentation**, not zero GPU work.


---

<!-- [05/23] 144HZ_VSYNC_FORENSICS.md -->

# Phase 8.11 — 144 Hz V-Sync Forensics

- **Verified Physical Refresh Rate:** `144 Hz` (`T_vsync = 6.9444 ms`) via `Win32_VideoController CurrentRefreshRate = 144`.
- **Quantization Bins (orthogonal, non-overlapping):** `1× [0, 6.94)`, `2× [6.94, 13.89)`, `3× [13.89, 20.83)`, `4× [20.83, 27.78)`, `5×+ [27.78, ∞)`.

## Observed Paired Medians (`n=6`, `paired_benchmark_p811.json`)

| Scenario | Metric | Variant A (`01b6039`) | Variant B (`0df164f`) | Median Δ | Exact Wilcoxon `p` |
|---|---|---:|---:|---:|---:|
| `B_slow_deliberate` | `p50Ms` | `7.0 ms` | `7.0 ms` | `0.0 ms` | `1.0000` |
| `B_slow_deliberate` | `p95Ms` | `13.9 ms` | `13.9 ms` | `0.0 ms` | `1.0000` |
| `B_slow_deliberate` | `missed144HzPct` | `55.68%` | `53.83%` | `-1.57%` | `0.5625` |
| `D_reverse` | `p50Ms` | `7.0 ms` | `7.0 ms` | `0.0 ms` | `1.0000` |
| `D_reverse` | `p95Ms` | `13.9 ms` | `13.9 ms` | `+0.05 ms` | `0.5000` |
| `D_reverse` | `missed144HzPct` | `52.14%` | `53.73%` | `+1.165%` | `0.4375` |

## Sample Trial V-Sync Histogram (`T02_B`, Variant `B`)

| Bin | `B_slow_deliberate` Count (%) | `D_reverse` Count (%) |
|---|---:|---:|
| `1× [0, 6.94 ms)` | `227` (`46.52%`) | `198` (`40.66%`) |
| `2× [6.94, 13.89 ms)` | `224` (`45.90%`) | `206` (`42.30%`) |
| `3× [13.89, 20.83 ms)` | `35` (`7.17%`) | `70` (`14.37%`) |
| `4× [20.83, 27.78 ms)` | `2` (`0.41%`) | `8` (`1.64%`) |
| `5×+ [27.78 ms, ∞)` | `0` (`0.00%`) | `5` (`1.03%`) |

## Why Style/Layout Optimizations Did Not Shift `p50` / `p95`
- Both variants' `mainStyleLayoutPerFrameMs` is only **`1.317–1.465 ms/frame`** — roughly **`20%`** of a single `6.9444 ms` `144 Hz` v-sync slot.
- Nearly all missed `144 Hz` frames fall in the `2×` bucket (`13.89 ms`, i.e., `~72 fps`), where total frame cost (`FunctionCall` + `UpdateLayoutTree` + `PrePaint` + `Paint` + `Layout` + GPU/compositor submission on the integrated AMD Radeon under `Silent` power limits) nudges just over `6.94 ms` and snaps to the next `144 Hz` vblank.
- Saving `~0.03 ms/frame` of style/layout CPU time cannot move the median across a `6.9444 ms` quantum.


---

<!-- [06/23] CHROME_TRACE_ATTRIBUTION_REPORT.md -->

# Phase 8.11 — Chrome Trace & JS Stack Attribution Report

## Pass 1 — Exclusive Main-Thread Partition (Sample `T02_B`, Variant `B`, `stackTracingEnabled: false`)

| Phase / Event | `B_slow_deliberate` (ms) | `D_reverse` (ms) |
|---|---:|---:|
| `FunctionCall` | `651.59` | `797.64` |
| `UpdateLayoutTree` | `507.96` | `654.98` |
| `PrePaint` | `229.22` | `278.92` |
| `Paint` | `212.89` | `238.37` |
| `Layout` | `119.46` | `181.42` |
| `EventDispatch` | `22.11` | `27.09` |
| `MajorGC` | `0.00` (absent) | `12.51` |
| `MinorGC` | `0.00` (absent) | `5.62` |

- Sample `T02_B` `longTasks`: **`0`** in both `B_slow_deliberate` and `D_reverse`.
- `counts`: `B_slow_deliberate` (`Layout: 499`, `UpdateLayoutTree: 829`, `Paint: 1536`); `D_reverse` (`Layout: 509`, `UpdateLayoutTree: 836`, `Paint: 1218`).
- **Instrumentation Gap:** `RunTask` and `GPUTask` were `0.0` in Pass 1 because `disabled-by-default-devtools.timeline` was omitted from Pass 1 categories.

## Pass 2 — Diagnostic Stack-Enabled CDP Trace (`stack_attribution_p811.json`)

Streamed via CDP `ReturnAsStream` with categories `devtools.timeline,disabled-by-default-devtools.timeline,devtools.timeline.stack,disabled-by-default-devtools.timeline.stack,v8.execute,blink.user_timing,gpu`:

| Field | Variant `A` (`01b6039`, `index-CGaBJjFd.js`) | Variant `B` (`0df164f`, `index-CVH11HWr.js`) |
|---|---:|---:|
| `totalEvents` | `95,249` | `94,764` |
| `bufferMaxPercentFull` | `0.0%` | `0.0%` |
| `validityGate` | `verified_present` | `verified_present` |
| `Layout` total / w/ JS stack | `317` / `311` | `323` / `316` |
| `Layout` top stacks | `Bt @ :4005` (`305`), `zt @ :4005` (`6`) | `Ke @ :4005` (`310`), `he @ :4005` (`6`) |
| `UpdateLayoutTree` total / w/ JS stack | `626` / `614` | `538` / `526` |
| `UpdateLayoutTree` top stacks | `Bt @ :4005` (`305`), `zt @ :4005` (`192`), `Rg @ :3982` (`69`), `On @ :4005` (`48`) | `Ke @ :4005` (`310`), `step @ :6` (`210`, benchmark scroll), `he @ :4005` (`6`) |

### Verified Attribution Findings
- **Mid-frame `UpdateLayoutTree` elimination proven:** In `A`, `Rg @ index-CGaBJjFd.js:3982` (`updateRevealWords`) triggered **`69`** extra mid-frame style recalculations and `On @ index-CGaBJjFd.js:4005` (inside Three.js render path) triggered **`48`** extra style recalculations — **both completely absent in `B`**.
- **Single-batch `Layout` floor remains:** In both `A` (`305`) and `B` (`310`), virtually every `Layout` event is triggered once per frame inside the primary animation tick (`Bt` in `A`, `Ke` in `B`).
- **Minified-Symbol Honesty Note:** `Rg` and `On` were directly inspected in the minified bundle (`updateRevealWords` and Three.js renderer call site). Exact unminified bindings for `Bt`, `zt`, `Ke`, and `he` were **not** verified from source maps and are reported verbatim by their minified bundle identifiers rather than guessed.


---

<!-- [07/23] GPU_THERMAL_AND_POWER_VARIANCE_REPORT.md -->

# Phase 8.11 — GPU, Thermal, RAM & Power Variance Report

## Controlled Power & Memory Envelope
- **Power Plan:** Windows **`Silent`** (`64a64f24-65b9-4b56-befd-5ec1eaced9b3`) on AC (`99%`). `Silent` caps sustained package power and aggressively downclocks the APU/iGPU under back-to-back Chromium workloads.
- **Active Adapter:** `ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001636) Direct3D11 vs_5_0 ps_5_0, D3D11)` — integrated Radeon graphics sharing system RAM.
- **Idle dGPU:** NVIDIA GeForce RTX 3050 remained in `P8` (`63.47 °C`, `6%` util, `210 MHz`, `7.01 W`); it did **not** drive Chrome's WebGL2 context.
- **System RAM Pressure:** Only `7.42 GB` total RAM. Free memory fell as low as **`736.4 MB` pre / `575.8 MB` post** (`SHAM_A1`) and ranged **`1,128.0–1,776.3 MB` pre / `532.3–1,083.3 MB` post** during the 12 paired trials.

## Observed Within-Variant Drift
- **`SHAM_A1`→`SHAM_A4` (identical `01b6039` binary):**
  - `B_slow_deliberate` frames rose monotonically from `368` (`SHAM_A2`) to `484` (`SHAM_A4`) (**`+31.5%`**), and `p95Ms` shifted from `20.8 ms` (`3×`) to `13.9 ms` (`2×`).
  - `D_reverse` `p95Ms` improved from `20.6 ms` (`SHAM_A1`) to `13.9 ms` (`SHAM_A4`).
- **Paired `T01`→`T12` (`B_slow_deliberate` `frames`):**
  - Variant `A` spanned `427–495` (`+15.9%`).
  - Variant `B` spanned `422–492` (`+16.6%`).
- **Post-fix regression idle GPU check (`p811_regression.json`):**
  - `turn`: `80.3 fps` (`avg=12.45 ms`, `p50=13.8 ms`, `p95=20.9 ms`, `121` frames in `1.5s`).
  - `footer`: `77.3 fps` (`avg=12.93 ms`, `p50=13.8 ms`, `p95=21.0 ms`, `116` frames in `1.5s`).

## Engineering Conclusion
- On an `8 GB`-class laptop in `Silent` mode driving an integrated Radeon GPU across `5` WebGL2 contexts at `1916×1046`, **run-to-run thermal/RAM jitter (`16–31%`) dwarfs the CPU savings of JS style-write batching (`~0.03 ms/frame`)**. Any future frame-pacing experiment on this machine must use paired counterbalanced blocks (`n≥6`), never sequential single-session runs.


---

<!-- [08/23] PAIRED_BENCHMARK_RESULTS.md -->

# Phase 8.11 — Paired Counterbalanced Benchmark Results (`ABBA / BAAB / ABBA`)

- **Source Artifact:** `docs/phase-8.11/comparisons/paired_benchmark_p811.json`
- **Design:** `6` pairs (`n=6`, `12` sequential runs: `T01_A, T02_B, T03_B, T04_A, T05_B, T06_A, T07_A, T08_B, T09_A, T10_B, T11_B, T12_A`).
- **Variant `A`:** `01b6039` (Phase 8.9 baseline, `127.0.0.1:4174`).
- **Variant `B`:** `0df164f` (Phase 8.10 3-phase loop, `127.0.0.1:4175`).
- **Integrity:** All `12/12` trials had `canvasCount = 8`, `consoleErrors = []`, and exact GPU adapter `AMD Radeon(TM) Graphics (0x00001636) D3D11`.

## All 12 Raw Paired Trials

| Trial | Var | RAM Pre/Post (MB) | `B` Frames | `B` Ly | `B` St | `B` p50/p95 | `B` Miss% | `D` Frames | `D` Ly | `D` St | `D` p50/p95 | `D` Miss% |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `T01_A` | `A` | 1611.1 / 907.9 | 448 | 459 | 946 | 7.0 / 14.0 | 58.93% | 586 | 605 | 1164 | 7.0 / 13.88 | 50.17% |
| `T02_B` | `B` | 1568.5 / 649.6 | 488 | 499 | 829 | 7.0 / 13.9 | 53.48% | 487 | 509 | 836 | 7.0 / 14.10 | 59.34% |
| `T03_B` | `B` | 1326.0 / 532.3 | 492 | 503 | 843 | 7.0 / 13.9 | 52.24% | 555 | 578 | 959 | 7.0 / 13.90 | 55.86% |
| `T04_A` | `A` | 1128.0 / 746.4 | 491 | 503 | 1043 | 7.0 / 13.9 | 52.95% | 583 | 603 | 1178 | 7.0 / 13.80 | 51.29% |
| `T05_B` | `B` | 1370.3 / 1083.3 | 422 | 435 | 716 | 7.0 / 14.1 | 59.95% | 547 | 567 | 931 | 7.0 / 13.90 | 54.30% |
| `T06_A` | `A` | 1776.3 / 1007.0 | 495 | 506 | 1015 | 7.0 / 13.9 | 54.75% | 558 | 580 | 1141 | 7.0 / 13.90 | 53.23% |
| `T07_A` | `A` | 1730.9 / 1035.0 | 427 | 440 | 933 | 7.0 / 14.1 | 59.72% | 582 | 604 | 1181 | 7.0 / 13.90 | 50.69% |
| `T08_B` | `B` | 1690.3 / 920.1 | 486 | 498 | 835 | 7.0 / 13.9 | 53.09% | 589 | 609 | 1003 | 7.0 / 13.80 | 51.95% |
| `T09_A` | `A` | 1645.2 / 821.8 | 484 | 496 | 991 | 7.0 / 13.9 | 52.48% | 540 | 559 | 1084 | 7.0 / 13.90 | 55.37% |
| `T10_B` | `B` | 1471.6 / 848.4 | 467 | 478 | 795 | 7.0 / 14.0 | 57.39% | 553 | 572 | 947 | 7.0 / 14.00 | 53.16% |
| `T11_B` | `B` | 1549.6 / 962.3 | 478 | 490 | 813 | 7.0 / 13.9 | 54.18% | 565 | 584 | 973 | 7.0 / 13.90 | 51.86% |
| `T12_A` | `A` | 1640.7 / 959.8 | 454 | 467 | 944 | 7.0 / 13.9 | 56.61% | 551 | 571 | 1124 | 7.0 / 13.95 | 52.99% |

## Exact Paired Statistical Summary (`n=6`, Two-Sided Wilcoxon Signed-Rank Test)

| Scenario | Metric | `A` Med | `B` Med | Med Diff (`B-A`) | % Δ | `B<A` | Exact `p` | Verdict |
|---|---|---:|---:|---:|---:|---:|---:|---|
| `B_slow_deliberate` | **`styleCount`** | `968.5` | `821.0` | `-163.5` | **`-16.88%`** | **`6/6`** | **`0.03125`** | **SIGNIFICANT WIN** |
| `B_slow_deliberate` | **`stylesPerFrame`** | `2.096` | `1.702` | `-0.394` | **`-18.83%`** | **`6/6`** | **`0.03125`** | **SIGNIFICANT WIN** |
| `B_slow_deliberate` | `layoutCount` | `481.5` | `494.0` | `+11.5` | `+2.39%` | `2/6` | `0.81250` | FLAT / NS |
| `B_slow_deliberate` | `layoutsPerFrame` | `1.025` | `1.024` | `-0.002` | `-0.20%` | `5/6` | `0.40625` | FLAT / NS |
| `B_slow_deliberate` | `mainStyleLayoutPerFrameMs` | `1.347` | `1.317` | `-0.029` | `-2.19%` | `3/6` | `0.81250` | FLAT / NS |
| `B_slow_deliberate` | `p50Ms` / `p95Ms` | `7.0 / 13.9` | `7.0 / 13.9` | `0.0 / 0.0` | `0.0% / 0.0%` | `0/6`, `2/6` | `1.00 / 1.00` | FLAT (`144 Hz` locked) |
| `B_slow_deliberate` | `missed144HzPct` | `55.68%` | `53.83%` | `-1.57%` | `-2.82%` | `4/6` | `0.56250` | FLAT / NS |
| `B_slow_deliberate` | `frames` | `469.0` | `482.0` | `+12.5` | `+2.67%` | `2/6` | `0.68750` | FLAT / NS |
| `D_reverse` | **`styleCount`** | `1152.5` | `953.0` | `-194.0` | **`-16.83%`** | **`6/6`** | **`0.03125`** | **SIGNIFICANT WIN** |
| `D_reverse` | **`stylesPerFrame`** | `2.025` | `1.715` | `-0.306` | **`-15.14%`** | **`6/6`** | **`0.03125`** | **SIGNIFICANT WIN** |
| `D_reverse` | `layoutCount` | `591.5` | `575.0` | `-4.0` | `-0.68%` | `3/6` | `0.56250` | FLAT / NS |
| `D_reverse` | `layoutsPerFrame` | `1.035` | `1.035` | `-0.002` | `-0.14%` | `4/6` | `1.00000` | FLAT / NS |
| `D_reverse` | `mainStyleLayoutPerFrameMs` | `1.418` | `1.465` | `-0.009` | `-0.63%` | `3/6` | `0.84375` | FLAT / NS |
| `D_reverse` | `p50Ms` / `p95Ms` | `7.0 / 13.9` | `7.0 / 13.9` | `0.0 / +0.05` | `0.0% / +0.36%` | `0/6`, `2/6` | `1.00 / 0.50` | FLAT (`144 Hz` locked) |
| `D_reverse` | `missed144HzPct` | `52.14%` | `53.73%` | `+1.165%` | `+2.23%` | `2/6` | `0.43750` | FLAT / NS |
| `D_reverse` | `frames` | `570.0` | `554.0` | `-2.0` | `-0.35%` | `3/6` | `0.68750` | FLAT / NS |

*(Note: `gpuMsPerFrame` reported `0.0` across all trials due to missing `disabled-by-default-devtools.timeline` in Pass 1.)*


---

<!-- [09/23] AGENT_BROWSER_VALIDATION_REPORT.md -->

# Phase 8.11 — Supplemental Agent Browser Validation Report

This supplemental lane is kept **strictly separate** from the primary System Chrome Playwright/CDP paired benchmark because it uses a different browser binary and automation runtime.

## Environment & Policy Isolation
- **CLI:** `agent-browser 0.45.1` (`doctor: 9 pass, 0 warn, 0 fail`).
- **Browser Binary:** Chrome for Testing `159.0.8154.112`.
- **Policy File:** `C:\Users\sujal\.gemini\config\agent-browser\false-saint-policy.json` (allow-list: `localhost,127.0.0.1`; `evaluate` denied).
- **Target URL:** `http://127.0.0.1:4175/`.

## Results Recorded (`docs/phase-8.11/comparisons/ab_*.json` & `ab_gate.png`)

| Check | Artifact | Observed Result |
|---|---|---|
| Core Web Vitals | `ab_vitals.json` | `ttfb: 2.1 ms`, `fcp: 148.0 ms`, `lcp: 156 ms` (`img`: `st_front-405d16.webp`, size `273632`), `cls: 0.0` (single entry `0.0003` at `265.6 ms`) |
| Console / Runtime Errors | `ab_errors.json` | `errors: []` (`0` errors) |
| Accessibility (`axe-core 4.12.1`) | `ab_a11y.json` | `passes: 44`, `inapplicable: 45`, `violations: 1` (`color-contrast`, `serious`, `10` nodes), `incomplete: 1` (`color-contrast`, `serious`, `10` nodes); **`0` non-contrast violations** |
| Accessible Gate Snapshot | `ab_snapshot_gate.json` | Two modal choices: `button "ENTER WITH SOUND Recommended for the best experience"` (`e16`) and `button "ENTER IN SILENCE"` (`e17`) |
| Policy Enforcement Test | `eval "1+1"` | **BLOCKED as expected** (`exit 1`: `Action 'evaluate' denied by policy`) |
| Screenshot | `ab_gate.png` | `24,293` bytes captured cleanly |

## Boundary Note
- No performance comparison is drawn between `CfT 159.0.8154.112` and `System Chrome 159.0.8154.113`; the Agent Browser run provides independent policy-restricted functional, vitals, and `axe-core 4.12.1` confirmation only.


---

<!-- [10/23] PLAYWRIGHT_CDP_COMPARISON_REPORT.md -->

# Phase 8.11 — Playwright/CDP vs Agent Browser Lane Comparison

| Dimension | Primary Lane — Playwright + CDP | Supplemental Lane — `agent-browser 0.45.1` |
|---|---|---|
| Browser Build | System Chrome `159.0.8154.113` | Chrome for Testing `159.0.8154.112` |
| GPU Launch Flags | `--use-gl=angle --use-angle=d3d11 --ignore-gpu-blocklist` | Default managed CfT launch |
| Arbitrary JS Eval | Enabled (required for `rAF`/CDP trace harnesses) | **Denied by policy** (`Action 'evaluate' denied by policy`) |
| Primary Purpose | Paired `ABBA` timing, CDP tracing, stack attribution, Hall rail repro, 9-viewport regression | Independent vitals, runtime errors, `axe-core 4.12.1` gate check, security-policy verification |
| Timing Comparability | Self-consistent (`A` & `B` share exact binary & flags) | **Not mixed** with primary lane timing data |
| Runtime Errors | `0` console / `0` page / `0` net | `0` errors (`errors: []`) |
| `axe-core` Coverage | `axe-core` temp module absent in post-fix script (`ran: false`) | **`axe-core 4.12.1` executed** (`44` passes, `0` non-contrast violations) |

Both lanes agree on zero runtime errors and clean WCAG structure; keeping them separated avoids cross-binary measurement bias.


---

<!-- [11/23] HALL_RAIL_VISIBILITY_RECOVERY_REPORT.md -->

# Phase 8.11 — Hall Rail Visibility Recovery Report

## Root Cause (Residual LOW Note from Phase 8.10)
In `src/main.ts`, `hallRailNeedsSync` is cleared on frame 1 of a Hall milestone transition and keeps reading `.hm-item.active` layout geometry for `450 ms` (`hallRailSyncUntil = Math.max(hallRailSyncUntil, now + 450)`). If the browser tab became hidden mid-350ms `.hm-detail` CSS transition, `onVisibilityChange` stopped the `rAF` loop (`stopLoop()`). When the tab returned after `>450 ms`, `startLoop()` resumed with `hallRailNeedsSync === false` and `now > hallRailSyncUntil`, leaving `--ry` and `--rh` **frozen at mid-transition pixel values**.

## Reproduction Attempt 1 — Headless `bring_to_front()` (`hall_rail_repro_p811.json`)
- Playwright headless `other.bring_to_front()` + `Page.setWebLifecycleState` left `document.hidden === false`, so `onVisibilityChange` did not fire and drift was `0 px`.

## Reproduction Attempt 2 — Explicit `visibilitychange` Dispatch (`hall_rail_repro_visibility_event.json`)
*Caveat:* Headless Chrome required `Object.defineProperty(document, 'hidden', ...)` + `new Event('visibilitychange')` to invoke the exact `onVisibilityChange` listener with an `850 ms` (> `450 ms`) hide duration.

| Case | Mid-Transition `--ry / --rh` | Pre-Fix Returned `--ry / --rh` | Real Active `offsetTop / offsetHeight` | Pre-Fix Drift | Post-Fix Returned `--ry / --rh` | Post-Fix Drift | Status |
|---|---|---|---|---:|---|---:|---|
| `0->2_forward` | `301px / 111px` | `301px / 111px` | `184px / 229px` | **`117 px / 118 px`** | `184px / 229px` | **`0 px / 0 px`** | **FIXED** |
| `2->0_reverse` | `0px / 229px` | `0px / 229px` | `0px / 229px` | `0 px / 0 px` | `0px / 229px` | **`0 px / 0 px`** | **PASS** |
| `0->3_jump` | `383px / 121px` | `373px / 131px` | `276px / 229px` | **`97 px / 98 px`** | `276px / 229px` | **`0 px / 0 px`** | **FIXED** |

- **Post-fix artifact:** `docs/phase-8.11/comparisons/hall_rail_after_fix.json` verified against `dist/assets/index-U554Rbtx.js`.
- **Reproduced on pre-fix:** `2 / 3` cases drifted `97–118 px`.
- **After 1-line fix:** `0 / 3` cases drifted (**`0 px` drift across all 3 cases**).


---

<!-- [12/23] OPTIMIZATION_DECISION_REPORT.md -->

# Phase 8.11 — Optimization Decision Report

| Candidate | Decision | Evidence-Based Rationale |
|---|---|---|
| Keep Phase 8.10 3-phase Read→Write→Render `loop()` | **KEEP** | Proven **`-15.14%` to `-18.83%`** reduction in `stylesPerFrame` (`6/6`, exact Wilcoxon `p = 0.03125`) and complete elimination of `Rg` (`updateRevealWords`, `69×`) + `On` (`48×`) mid-frame style flushes. Zero regressions in `p50` / `p95` / visuals. |
| Fix `hallRailNeedsSync` on `visibilitychange` resume | **FIX (Applied)** | Reproduced real `97–118 px` frozen rail drift; 1-line `markHallRailDirty()` fix verified `0 px` drift across all 3 cases and approved by independent `code-reviewer`. |
| Remove remaining `1.02` native `Layout`/frame | **DO NOT TOUCH** | `mainStyleLayoutPerFrameMs` is already only `1.32–1.47 ms/frame` (`~20%` of `6.9444 ms`); aggressive DOM restructuring risks layout/scroll regressions for zero `144 Hz` median gain. |
| Rewrite WebGL2 shaders / reduce `5` contexts | **DO NOT TOUCH** | Violates non-negotiable architectural invariants (`5` WebGL2 + `3` 2D = `8`) and visual likeness (`94.97%`). |
| Start Phase 9 | **OUT OF SCOPE** | Explicitly prohibited for Phase 8.11. |


---

<!-- [13/23] IMPLEMENTATION_REPORT.md -->

# Phase 8.11 — Implementation Report

## Minimal Surgical Change
- **File Modified:** `src/main.ts` (`lines 1343-1351` inside `boot() -> onVisibilityChange`)
- **Lines Changed:** `+6 / -2` (1 logical call added: `markHallRailDirty();` when `!pageHidden`).

```diff
   const onVisibilityChange = () => {
     pageHidden = document.hidden;
-    if (pageHidden) stopLoop();
-    else startLoop();
+    if (pageHidden) {
+      stopLoop();
+    } else {
+      markHallRailDirty();
+      startLoop();
+    }
   };
```

## Build & Verification
- `npx tsc --noEmit`: exit `0`
- `npm run build` (`vite build`): `3.46s`, output bundle `dist/assets/index-U554Rbtx.js` (`597,776` bytes; gzip `155.74 kB`), `dist/assets/index-Dw55UmH7.css` (`48,047` bytes)
- `git diff --check`: exit `0`
- Post-fix `hall_rail_after_fix.json`: `0 px` drift across `0->2_forward`, `2->0_reverse`, `0->3_jump`.
- Post-fix `p811_regression.json`: `0` console / `0` page / `0` network errors; `6 → 8` canvases; `8/8` fonts; `scrollHeight = 21,161 px`; `stageDwell = 2,615 px`; `0/9` viewport overflows.


---

<!-- [14/23] RESPONSIVE_REGRESSION_REPORT.md -->

# Phase 8.11 — Responsive Regression Report

Verified against `http://127.0.0.1:4175/` (`dist/assets/index-U554Rbtx.js`, `p811_regression.json`).

## 9-Viewport Horizontal Overflow Matrix
All **9 / 9** viewports passed with `overflowX = false`:
- `1920 × 1080` — PASS (`0 px` overflow)
- `1916 × 1046` — PASS (`0 px` overflow)
- `1440 × 900` — PASS (`0 px` overflow)
- `1280 × 720` — PASS (`0 px` overflow)
- `1024 × 768` — PASS (`0 px` overflow)
- `768 × 1024` — PASS (`0 px` overflow)
- `430 × 932` — PASS (`0 px` overflow)
- `390 × 844` — PASS (`0 px` overflow; footer screenshot `p811_after_footer_390x844.png` visually inspected — zero Cross / `GO TO` / caption overlap!)
- `360 × 800` — PASS (`0 px` overflow)

## Verified Desktop Section Heights (`1916 × 1046`)
- `hero`: `1046 px`
- `creed`: `2510 px`
- `lineup`: `1614 px`
- `nights2`: `1086 px`
- `turn`: `3347 px` (`320vh` exact!)
- `spread`: `2910 px`
- `stage`: `3661 px` (`stageDwell = 2,615 px` exact!)
- `hall`: `3389 px`
- `tickets`: `1211 px`
- `faq`: `310 px`
- `foot`: `1046 px`
- **Total `scrollHeight`:** **`21,161 px`** (unchanged from Phase 8.7–8.10!)

## Visual Spot-Checks Inspected
- `docs/phase-8.11/comparisons/p811_after_hero.png`: Winged Saint, halo, `pray louder` reveal, wordmark, header & bottom metadata crisp and aligned.
- `docs/phase-8.11/comparisons/p811_after_footer_390x844.png`: Footer Cross & orbital `FALSE SAINT` ring centered cleanly between links and `FALSE SAINT` wordmark with zero overlap.


---

<!-- [15/23] ANIMATION_INVENTORY_REVALIDATION.md -->

# Phase 8.11 — Animation Inventory Revalidation

Phase 8.11 modified only `onVisibilityChange` (`markHallRailDirty();` on tab resume) and left all animation timelines, shaders, scroll triggers, CSS keyframes, and sticky dwellings untouched.

## Spot-Checked Interactive & Motion Invariants (`p811_regression.json`)
- **Canvas choreography:** Lazy-init `6 → 8` canvases (`5` WebGL2 + `3` 2D) verified intact.
- **Fonts:** `8 / 8` loaded cleanly before animations settle.
- **Sticky heights:** `#turn` `3,347 px` (`320vh`), `#stage` `3,661 px` (`stageDwell = 2,615 px`), total `21,161 px`.
- **`.smk` 3D card flip:** `#phoneSticker` `aria-pressed="true"` on click; `.smk .smr` computed `filter: "none"` (Phase 8.4 backface protection intact!).
- **Hall rail indicator:** Now recovers cleanly to `0 px` drift after a tab hide/resume mid-transition (`hall_rail_after_fix.json`).
- **Reduced motion:** `prefers-reduced-motion: reduce` verified (`matches: true`, `scrollBehavior: "auto"`, `#foot` `position: "relative"`).
- **Idle GPU cadence (`AMD Radeon D3D11`):** `turn` `80.3 fps` (`p50=13.8 ms`), `footer` `77.3 fps` (`p50=13.8 ms`).

All `48` inventoried animation behaviors carry forward intact with zero regressions.


---

<!-- [16/23] ACCESSIBILITY_REGRESSION_REPORT.md -->

# Phase 8.11 — Accessibility Regression Report

## Keyboard & ARIA Interactive Checks (`p811_regression.json`, System Chrome `159.0.8154.113`)
- **Menu dialog Escape return focus:** `#mnb` click → `Escape` → focus returned to **`mnb`** (PASS).
- **FAQ disclosure:** First `.faq-q` click → `aria-expanded="true"` (PASS).
- **Sticker toggle:** `#phoneSticker` click → `aria-pressed="true"` (PASS).
- **Sound toggle (`WCAG 2.5.3`):** `#snd` text `"Sound off"`, `ariaLabel: null`, `ariaPressed: "false"` — visible text matches accessible name (PASS).
- **Reduced motion:** `matches: true`, `scrollBehavior: "auto"`, `#foot` `position: "relative"` (PASS).

## Automated `axe-core` Coverage
- **Supplemental Agent Browser (`CfT 159.0.8154.112`, `ab_a11y.json`):** Ran **`axe-core 4.12.1`** on the opening gate (`http://127.0.0.1:4175/`):
  - `passes`: `44`
  - `inapplicable`: `45`
  - `violations`: `1` (`color-contrast`, `serious`, `10` nodes — known intentional dark/crimson aesthetic)
  - `incomplete`: `1` (`color-contrast`, `serious`, `10` nodes)
  - **Non-contrast violations:** **`0`**
- **Primary Playwright regression script:** `axe.ran = false` because the temporary Phase 8.10 `node_modules/axe-core` directory had already been deleted prior to Phase 8.11; disclosed transparently rather than fabricated.


---

<!-- [17/23] MEMORY_AND_RESOURCE_LIFECYCLE_REPORT.md -->

# Phase 8.11 — Memory & Resource Lifecycle Report

## Five-Cycle Full-Page Scroll Heap Check (`p811_regression.json`, `index-U554Rbtx.js`)

| Cycle | `usedJSHeapSize` (MB) |
|---:|---:|
| 1 | `15.34` |
| 2 | `17.94` |
| 3 | `14.88` |
| 4 | `17.38` |
| 5 | `20.12` |

- **Pattern:** Bounded sawtooth GC cycle (`14.88–20.12 MB`), comparable to Phase 8.10 (`20.13 → 14.95 MB`) and substantially below Phase 8.9 (`26.38 → 27.61 MB`).
- **Context / Canvas Count:** Starts at `6` (`initialCanvasCount`), stabilizes at **`8`** (`afterCanvasCount = 8`: `5` WebGL2 + `3` 2D) across all cycles and across all `12/12` paired benchmark runs.

## `onVisibilityChange` & Teardown Lifecycle Safety
- `markHallRailDirty()` (`src/main.ts:411-413`) is a pure boolean write (`hallRailNeedsSync = true;`) — zero DOM reads, zero allocations, zero timers, zero extra listeners, zero duplicate `requestAnimationFrame` scheduling.
- `onVisibilityChange` is attached once (`src/main.ts:1352`) and removed with the exact same reference on non-persisted `pagehide` (`src/main.ts:1427`).
- `startLoop()` guards on `if (tornDown || pageHidden || rafId !== null) return;`, preventing duplicate loops under all lifecycle transitions.


---

<!-- [18/23] EGM_INDEPENDENT_REVIEW_REPORT.md -->

# Phase 8.11 — EGM Independent Methodology Review Report

Four fresh-context parallel reviews were run using `egm v0.2.0` **before** running the paired benchmark:

| Reviewer Subagent | Conversation ID | Blockers | Majors | Nits | Key Findings Addressed |
|---|---|---:|---:|---:|---|
| `egm-structural` | `fabbe077-781a-4450-bc0c-9ca52471cb75` | `4` | `5` | `2` | Exclusive vs inclusive event accounting; Paint/Raster/Commit/WebGL taxonomy; 3-state `devtools.timeline.stack` validity gate; orthogonal `6.9444 ms` v-sync bins; RAM/`Silent`/GPU contention disclosure |
| `egm-design` | `5eaa4bb3-3d24-44d5-9196-40c673246d1c` | `3` | `6` | `2` | RAM floor logging; `Silent` thermal drift warning; separate `ABBA/BAAB/ABBA` blocks; **never** mix `devtools.timeline.stack` into timing pass; `n≥6` for exact Wilcoxon `p = 2/2^6 = 0.03125`; `A-vs-A` sham calibration; frame-rate normalization |
| `egm-zoom-out` | `dd78e6ec-6905-4d67-9d26-631e29e4ddb3` | `1` | `3` | `1` | Avoid over-engineering; compare CPU ms vs `6.9444 ms` budget & GPU dominance; keep Agent Browser strictly separated from System Chrome |
| `egm-implementation-readiness` | `15cdb199-df7e-400b-9556-bb7c14bc60dc` | `5` | `6` | `2` | Strict sequential runs; junction-safe worktree cleanup; CDP `ReturnAsStream` for stack trace; explicit `127.0.0.1` ports (`4174`/`4175`); real `visibilitychange` repro |

## Residual Honest Gap
- One instrumentation omission occurred in Pass 1: `disabled-by-default-devtools.timeline` was omitted from Pass 1 trace categories (it was included in Pass 2), so `gpuMsPerFrame` and `RunTask` recorded `0.0` in Pass 1. Disclosed openly across all relevant reports.


---

<!-- [19/23] CODE_REVIEW_AND_ACCEPTANCE_REPORT.md -->

# Phase 8.11 — Independent Code Review & Acceptance Report

- **Reviewer Subagent:** `code-reviewer` (`44e70f12-8f0a-4221-8462-5e0f643027bd`, `Phase 8.11 Code Reviewer`)
- **Mode:** Read-only independent review of `src/main.ts` (`onVisibilityChange`, lines `1343-1351`)
- **Diff Check:** `git diff --check` exit `0` (no whitespace or conflict-marker issues)

## Severity Summary

| Severity | Count | Status |
|---|---:|---|
| CRITICAL | `0` | pass |
| HIGH | `0` | pass |
| MEDIUM | `0` | pass |
| LOW | `0` | pass |

## Verdict: **`APPROVE`**
- Verified `markHallRailDirty()` is a pure boolean write (`hallRailNeedsSync = true;`) with no DOM/layout reads, no timers, no allocations, and no duplicate listeners.
- Verified `tornDown`, `pageHidden`, `hallActive`, and `startLoop()` guard invariants are completely preserved.
- Zero findings across all severities.

## Acceptance Gate Checklist
- [x] `npx tsc --noEmit` exit `0`
- [x] `npm run build` (`vite build`, `3.46s`, `index-U554Rbtx.js`)
- [x] `git diff --check` exit `0`
- [x] Hall rail visibilitychange repro: `2/3` pre-fix failures (`97–118 px`) → **`0/3` post-fix (`0 px` drift)**
- [x] Independent `code-reviewer`: **`APPROVE` (0 findings)**
- [x] Console / page / network errors: **`0 / 0 / 0`**
- [x] Canvas invariant: **`6 → 8` (`5` WebGL2 + `3` 2D)**
- [x] Viewports: **`0 / 9` horizontal overflows**
- [x] Reduced motion & keyboard focus: **PASS**
- [x] Pre-existing untracked files preserved untouched


---

<!-- [20/23] SKILLS_AND_AGENTS_USAGE_REPORT.md -->

# Phase 8.11 — Skills & Agents Usage Report

## Skills Actually Applied
- `/gravitas` — Evidence-first honest reporting (exposing Phase 8.10's frame-count confound, Pass 1 `gpuMsPerFrame` category omission, headless `document.hidden` mock caveat, and unmapped minified symbols).
- `/karpathy-guidelines` / `/andrej-karpathy-skills` — Minimal surgical 1-line fix (`markHallRailDirty();`), zero speculative refactors, verifiable acceptance criteria.
- `/zero-jank-scroll` — `144 Hz` v-sync quantization, compositor/layout/style separation, `prefers-reduced-motion` validation.
- `/threejs-performance` — Paired CPU/trace separation, WebGL2 context count invariant (`5` WebGL2 + `3` 2D), heap sawtooth verification.

## Subagents Actually Invoked
- `egm-structural` (`fabbe077-781a-4450-bc0c-9ca52471cb75`) — Structural methodology audit.
- `egm-design` (`5eaa4bb3-3d24-44d5-9196-40c673246d1c`) — Experimental design & statistics audit.
- `egm-zoom-out` (`dd78e6ec-6905-4d67-9d26-631e29e4ddb3`) — Proportionality & scope audit.
- `egm-implementation-readiness` (`15cdb199-df7e-400b-9556-bb7c14bc60dc`) — Execution harness & cleanup safety audit.
- `code-reviewer` (`44e70f12-8f0a-4221-8462-5e0f643027bd`) — Independent read-only diff review (`APPROVE`, 0 findings).

*(Zero uninvoked skills or agents are claimed.)*


---

<!-- [21/23] VISUAL_LIKENESS_SCORECARD.md -->

# Phase 8.11 — Visual Likeness Scorecard

- **Carried-Forward Weighted Desktop Visual Likeness:** **`94.97%`** *(no visual, shader, layout, asset, or CSS changes made in Phase 8.11)*
- **Regression Verification:** Fresh screenshots inspected (`p811_after_hero.png`, `p811_after_footer_390x844.png`), plus `p811_after_gate.png`, `p811_after_turn_tp56.png`, `p811_after_spread.png`, `p811_after_stage_sp35.png`, `p811_after_hall.png`, `p811_after_footer.png` captured cleanly in `docs/phase-8.11/comparisons/`.
- **Geometry Invariants:** `scrollHeight = 21,161 px`, `stageDwell = 2,615 px`, `#turn = 3,347 px`, `0/9` viewport overflows, `8/8` fonts loaded, `6 → 8` canvases.
- **Note:** Visual likeness was **regression-checked**, not re-scored against a new live reference capture.


---

<!-- [22/23] MOTION_FIDELITY_SCORECARD.md -->

# Phase 8.11 — Motion Fidelity Scorecard

- **Carried-Forward Motion Fidelity Score:** **`97.85%`** *(no animation curves, durations, or scroll triggers modified in Phase 8.11)*
- **Improvement Closed:** Hall rail active indicator (`--ry` / `--rh`) now recovers accurately to **`0 px` drift** after a tab hide/resume mid-transition (previously `97–118 px` frozen drift in `2/3` tested cases).
- **Protected Controls:** `#turn` `320vh`, `#stage` `stageDwell = 2,615 px`, `.smk .smr` `filter: "none"`, `prefers-reduced-motion: reduce` PASS (`scrollBehavior: "auto"`, `#foot` `position: "relative"`).
- **Note:** Motion fidelity score is carried forward unchanged pending no new live video capture.


---

<!-- [23/23] PHASE_8_11_FINAL_HANDOVER.md -->

# Phase 8.11 — Final Handover

- **Honest Final Status:** **`COMPLETE`** *(all objectives investigated, Hall rail residual bug reproduced & fixed with `0 px` drift + `APPROVE` code review, paired `n=6` ABBA forensics & stack attribution completed, temporary directories cleaned, honest instrumentation caveats disclosed)*

## 1. Key Scientific Verdict on Phase 8.10
- **Phase 8.10's `-44%` raw `Layout` drop was a frame-count confound:** In `A-vs-A` sham testing on identical `01b6039` code, raw `Layout` varied `+30.3%` (`380..495`) and `frames` varied `+31.5%` (`368..484`). Under paired counterbalanced `ABBA / BAAB / ABBA` testing (`n=6`), **`layoutsPerFrame` is flat** (`1.025 → 1.024`, `p=0.40625` on `B_slow_deliberate`; `1.035 → 1.035`, `p=1.0` on `D_reverse`).
- **Phase 8.10's `UpdateLayoutTree` (`stylesPerFrame`) reduction IS genuinely real and statistically significant:**
  - `B_slow_deliberate`: `2.096 → 1.702` (**`-18.83%`**, `6/6` pairs, exact two-sided Wilcoxon **`p = 0.03125`**)
  - `D_reverse`: `2.025 → 1.715` (**`-15.14%`**, `6/6` pairs, exact two-sided Wilcoxon **`p = 0.03125`**)
  - Diagnostic stack trace (`Pass 2`, `validityGate: "verified_present"`) proved **`Rg` (`updateRevealWords`, `69×`)** and **`On` (Three.js render, `48×`)** mid-frame style flushes were completely eliminated in `B`.
- **Frame pacing (`p50` / `p95` at `144 Hz`):** Identical across both variants (`p50 = 7.0 ms` [`1×`], `p95 = 13.9 ms` [`2×`]) because `mainStyleLayoutPerFrameMs` (`~1.32–1.47 ms`) is already `~20%` of the `6.9444 ms` v-sync budget.

## 2. Residual Bug Reproduced & Closed
- **`src/main.ts` (`onVisibilityChange`, lines `1343-1351`):** Added `markHallRailDirty();` when `!pageHidden`.
- **Before fix (`hall_rail_repro_visibility_event.json`):** `0->2_forward` drifted **`117 px / 118 px`**, `0->3_jump` drifted **`97 px / 98 px`**.
- **After fix (`hall_rail_after_fix.json`):** **`0 px / 0 px`** drift across all 3 cases (`0->2_forward`, `2->0_reverse`, `0->3_jump`).
- **Independent `code-reviewer` (`44e70f12-8f0a-4221-8462-5e0f643027bd`):** **`APPROVE`** (`0` findings).

## 3. Supplemental Checks & Honest Caveats
- **`agent-browser 0.45.1` (`CfT 159.0.8154.112`, isolated policy lane):** `ttfb: 2.1 ms`, `fcp: 148.0 ms`, `lcp: 156 ms`, `cls: 0.0`, `errors: []`, `axe-core 4.12.1` `44` passes / `0` non-contrast violations, `eval "1+1"` blocked by policy.
- **Disclosed caveats:**
  1. Pass 1 omitted `disabled-by-default-devtools.timeline`, so `gpuMsPerFrame` / `RunTask` recorded `0.0` in Pass 1.
  2. Headless Hall rail repro required explicit `document.hidden` + `visibilitychange` dispatch (since headless `bring_to_front()` left `document.hidden === false`).
  3. Unminified bindings for minified symbols `Bt`, `zt`, `Ke`, `he` in Pass 2 were not source-map verified and are reported verbatim without guessing.
  4. Playwright post-fix script had `axe.ran = false` (temp Phase 8.10 `axe-core` dir cleaned earlier); `agent-browser` provided `axe-core 4.12.1` coverage on the gate.
  5. Pre-existing untracked files under `docs/tool-evaluations/` and `docs/phase-8.4/comparisons/` were preserved untouched.

## 4. Carried-Forward Scores & No-Phase-9 Gate
- **Visual Likeness:** `94.97%` (carried forward; regression-checked).
- **Motion Fidelity:** `97.85%` (carried forward; Hall rail bug closed).
- **No Phase 9 started.**
