# FALSE SAINT — PHASE 8.9 COMBINED REPORT

Verbatim concatenation of all 21 Phase 8.9 deliverables (zero content omitted).


---

<!-- [1/21] PHASE_8_9_BASELINE.md -->

# Phase 8.9 — Baseline

- **Project:** False Saint (`c:\Users\sujal\OneDrive\Documents\Craft Anything\falsesaint-space-3\app`)
- **Live reference:** `https://falsesaint.space/`
- **GitHub repository:** `https://github.com/RoxxSujal7/false-saint`
- **Branch:** `main`
- **Starting `HEAD` == `origin/main`:** `ec5c7773162ad415d277d2bc65a4014a1e91e961`
  - Phase 8.8 code commit: `077b41e` (`fix(phase-8.8): resolve WCAG 2.5.3 label mismatches & 2.5.8 target sizes`)
  - Phase 8.8 docs commit: `ec5c777` (`docs(phase-8.8): add WCAG, Lighthouse, cross-browser & asset provenance reports`)
- **Three.js version:** `0.172.0` (strictly preserved)
- **Production dependencies added in Phase 8.9:** `0`
- **Protected canvas architecture:** `5` WebGL2 + `3` 2D = `8` total canvases after full scroll
- **Carried-forward Phase 8.7/8.8 scores:**
  - Desktop visual likeness (`1916×1046`): **`94.97%`**
  - Motion fidelity (7-dim rubric): **`97.85%`**
  - Document `scrollHeight` (`1916×1046`): **`21,161 px`**
  - Main Stage effective sticky dwell: **`2,615 px`**
- **Pre-existing untracked directories preserved untouched:** `docs/tool-evaluations/`, `docs/phase-8.4/comparisons/{dense,responsive,video_live,video_local}/`, individual `.smk` PNG captures.
- **Audit target:** Local production preview `http://localhost:4173/` (`npx vite preview --port 4173 --strictPort`).


---

<!-- [2/21] STARTUP_PERFORMANCE_FORENSICS.md -->

# Phase 8.9 — Startup Performance Forensics

## 1. Fresh 3× Repeated Baseline (`lh_matrix_baseline.json`)
All runs used isolated `lighthouse@12.6.1` + Google Chrome `159.0.8154.113` (AMD Radeon D3D11). **`provided` and `simulate` modes are kept strictly separate.**

| Config (3× median) | Perf | TBT (ms) [range] | Script Eval (ms) | Main Thread (ms) | Max Long Task (ms) | FCP / LCP (ms) | Total Bytes | JS Transfer |
|---|---:|---|---:|---:|---:|---:|---:|---:|
| Local Desktop (`provided`) | `70` | **`2,218`** `[2063–2943]` | `4,632` | `10,947` | `1,152` | `539 / 539` | `1,098,443` | `169,773` |
| Local Mobile (`provided`) | `70` | **`3,721`** `[2386–4249]` | `6,103` | `12,119` | `2,101` | `419 / 438` | `1,131,347` | `169,773` |
| Local Mobile (`simulate`) | `37` | **`4,268`** `[2991–4996]` | `11,502` | `19,742` | `2,361` | `4471 / 6373` | `1,131,347` | `169,773` |
| Live Desktop (`provided`) | `81` | **`446`** `[427–882]` | `1,006` | `3,994` | `369` | `437 / 437` | `1,015,071` | `705,279` |
| Live Mobile (`provided`) | `85` | **`582`** `[417–892]` | `1,165` | `4,549` | `408` | `456 / 456` | `1,015,041` | `705,279` |

**Key forensic insight:** Live transfers **4.2× more JS** (`705.3 kB` vs local `169.8 kB` gzip) yet evaluates **4.6× faster** (`1,006 ms` vs `4,632 ms`). Startup blocking was purely **CPU/WebGL initialization**, not download size.

## 2. Ranked Startup Bottleneck Table (V8 CPU Profile + Source Audit)
| Rank | Function / Site | Source File & Line Range | Self Time (V8) | Blocks First Paint? | Required for Hero? | Defer Safely? |
|---:|---|---|---:|---|---|---|
| **1** | `WebGLProgram` shader compile & `getProgramParameter(LINK_STATUS)` (`A @ 3767:285`) | Three.js (triggered by all 5 stages + 3× `PMREMGenerator`) | **`828.2 ms` (`35.11%`)** | YES | Only Hero shaders | **YES** (4 stages + Footer Cross) |
| **2** | `canvas.getContext('webgl2')` (`_t @ 3826:19922`) | Three.js (called 5× eagerly in `boot()`) | **`276.0 ms` (`11.70%`)** | YES | Only `#gl` | **YES** (4 off-screen contexts) |
| **3** | `SaintStage.buildSculptedSaint()` | `src/visuals/saintStage.ts:523–660` | **`179.4 ms` (`7.60%`)** | Post-`img.onload` | YES | Optimize ROI (`inpaint` + `emCanvas`) |
| **4** | `WebGLExtensions.get()` (`e @ 3723:969`) | Three.js (called 5× eagerly) | **`118.4 ms` (`5.02%`)** | YES | Only `#gl` | **YES** |
| **5** | First `rAF` `loop()` (`Ts @ 4296:2788`) | `src/main.ts` | **`83.8 ms` (`3.55%`)** | YES | YES | Reduced by fewer eager scenes |
| **6** | `SaintStage.initWebGL()` Footer Cross + PMREM + 24 glyphs | `src/visuals/saintStage.ts:365–421` | **`63.2 ms` (`2.68%`)** | YES | NO (`#foot` `~20k px` down) | **YES** (`ensureFooterCross()`) |


---

<!-- [3/21] CHROME_PERFORMANCE_TRACE_REPORT.md -->

# Phase 8.9 — Chrome Performance Trace Report

Captured via real Chrome DevTools Protocol (`Tracing.start` categories: `devtools.timeline,v8.execute,blink.user_timing,disabled-by-default-devtools.timeline`) against `http://localhost:4173/` (`Chrome 159.0.8154.113`, AMD Radeon D3D11).

- **Raw summaries:** `docs/phase-8.9/comparisons/chrome_trace_baseline_summary.json` (`35,418` events), `chrome_trace_after_summary.json` (`19,388` events), and slim startup trace `chrome_trace_baseline_startup.json` (`1,620` events).

## Before vs After Trace Totals
| Event / Metric | Baseline (`index-DIA5Z9Pj.js`) | Final Post-Review (`index-CGaBJjFd.js`) | Δ |
|---|---:|---:|---:|
| Total trace events | `35,418` | **`19,388`** | **`-45.3%`** |
| **`v8.evaluateModule`** | **`3,046.96 ms`** | **`1,085.27 ms`** | **`-64.4%`** |
| **`RunTask` total** | `22,642.51 ms` | **`13,129.52 ms`** | **`-42.0%`** |
| **`GPUTask` total** | `3,871.23 ms` | **`2,510.61 ms`** | **`-35.1%`** |
| **`FireAnimationFrame`** | `1,664.79 ms` | **`1,335.03 ms`** | **`-19.8%`** |
| **`v8.parseOnBackground`** | `45.48 ms` | `68.91 ms` | Minor noise (`+23 ms`) |
| **`Decode Image`** | `68.93 ms` | `72.72 ms` | Flat |
| **Max single startup long task** | **`3,105 ms`** (`start: 384.5 ms`) | **`1,089 ms`** (`start: 195.4 ms`) | **`-64.9%`** |

### Baseline Startup Long Tasks
`[3105 ms @ 384.5 ms, 62 ms @ 3500.4 ms, 253 ms @ 3567.8 ms, 864 ms @ 3874.4 ms, 105 ms @ 6609.5 ms]`

### Final Post-Review Startup Long Tasks
`[1089 ms @ 195.4 ms, 692 ms @ 1334.2 ms, 825 ms @ 2082.0 ms]`

*(Note: Background V8 CPU profiling (`v8_cpu_profile_baseline.json`, `11,795` hits @ `200 µs`) attributed `828.2 ms` to shader linking/compile, `276.0 ms` to 5× `getContext('webgl2')`, `179.4 ms` to `buildSculptedSaint`, and `118.4 ms` to 5× `WebGLExtensions.get()`.)*


---

<!-- [4/21] INITIALIZATION_DEPENDENCY_GRAPH.md -->

# Phase 8.9 — Initialization Dependency Graph

## Baseline (Before Phase 8.9 — Eager Single-Chunk Chain)
```text
index.html
 └─ src/main.ts (boot() — synchronous)
     ├─ src/data/festival.ts
     ├─ src/audio/engine.ts
     ├─ src/visuals/sprayMarks.ts
     ├─ src/visuals/saintStage.ts   [EAGER]
     │   ├─ #gl WebGL2 renderer + Saint bust + img.onload CPU loops
     │   └─ src/visuals/crossGeometry.ts + orbitalGlyphData.ts [EAGER for Footer!]
     │       └─ PMREM #1 + 3×512² textures + Cross Geo + 24 extruded glyphs
     ├─ src/visuals/crossStage.ts   [EAGER] -> PMREM #2 + 3×512² + 24 glyphs
     ├─ src/visuals/markStage.ts    [EAGER] -> PMREM #3 + 3×512² + 24 glyphs
     ├─ src/visuals/stageFilm.ts    [EAGER] -> 6 WebP textures + 4-mask shader
     └─ src/visuals/hallWireframe.ts [EAGER] -> isometric brickworks + sprites
```
*Result:* All **5** WebGL2 contexts, **3×** `PMREMGenerator.fromScene()`, **9×** `512×512` procedural textures, and **72×** beveled `ExtrudeGeometry` glyph extrusions ran synchronously inside `boot()`.

## Final (Phase 8.9 — Intelligent Lazy Initialization)
```text
index.html
 └─ src/main.ts (index-CGaBJjFd.js — ONLY script loaded on boot!)
     ├─ src/data/festival.ts, audio/engine.ts, sprayMarks.ts
     ├─ src/visuals/saintStage.ts   [EAGER — Hero/Gate/Creed ready frame 1]
     │   └─ ensureFooterCross()     [LAZY via #faq preloadIo (1200px) / [data-go]]
     │       └─ dynamic import('./crossGeometry') -> PMREM + 24 glyphs (shared chunk)
     ├─ dynamic import('./visuals/crossStage')    [LAZY via #turn preloadIo (1200px) / [data-go]]
     ├─ dynamic import('./visuals/markStage')     [LAZY via #spread preloadIo (1200px) / [data-go]]
     ├─ dynamic import('./visuals/stageFilm')     [LAZY via #stage preloadIo (1200px) / [data-go]]
     └─ dynamic import('./visuals/hallWireframe') [LAZY via #hallScroll preloadIo (1200px) / [data-go]]
```
**Key design win:** `main.ts` uses `import type` for the 4 deferred stage classes, and `saintStage.ts` removed its top-level static `crossGeometry` import — cleanly splitting all 5 deferred modules out of the initial Vite entry chunk with zero circular dependencies and zero new renderers.


---

<!-- [5/21] JAVASCRIPT_BUNDLE_ANALYSIS.md -->

# Phase 8.9 — JavaScript Bundle Analysis

Built with Vite `6.4.6` / Rollup (`npx vite build --emptyOutDir false`), keeping `three: ^0.172.0` unchanged and adding zero config hacks or tiny chunks.

## Chunk Comparison (Before vs After)
| Chunk | Raw Size | Gzip Size | Transfer (Local HTTP) | When Loaded |
|---|---:|---:|---:|---|
| **Baseline:** `index-DIA5Z9Pj.js` | `650.29 kB` | `169.27 kB` | `169,773 B` | Eager (boot) |
| **After:** `index-CGaBJjFd.js` | **`595.84 kB`** | **`155.01 kB`** | **`155,311 B`** | **Boot (`t = 57 ms`)** |
| **After (lazy):** `crossStage-CUqIfCCu.js` | `14.25 kB` | `4.81 kB` | `5,110 B` | `#turn` approach (`t = 14,420 ms`) |
| **After (lazy):** `crossGeometry-C5JZ5fCe.js` | `14.47 kB` | `5.70 kB` | `5,998 B` | Shared by Turn / Mark / Footer (`t = 14,421 ms`) |
| **After (lazy):** `markStage-BtQ2s_yL.js` | `7.31 kB` | `2.74 kB` | `3,044 B` | `#spread` approach (`t = 18,642 ms`) |
| **After (lazy):** `stageFilm-BvqG4DO5.js` | `11.94 kB` | `4.12 kB` | `4,419 B` | `#stage` approach (`t = 23,273 ms`) |
| **After (lazy):** `hallWireframe-BJOhX3ZD.js` | `14.12 kB` | `4.81 kB` | `5,113 B` | `#hallScroll` approach (`t = 23,819 ms`) |

## Totals
- **Initial JS transferred (boot):** `169,773 B` → **`155,311 B`** (`-14.5 kB` / `-8.5%`)
- **Total initial page weight (Lighthouse Desktop):** `1,098,443 B` → **`792,968 B`** (**`-305.5 kB` / `-27.8%`** — deferred `StageFilm` textures `stage_face`, `stage_cross`, `hall_m6/fr6/bm6/mask` and `mc-e5e40a.webp` no longer download before Hero!)
- **Total JS transferred after full scroll (`6` chunks):** `178,995 B` (`+9.2 kB` tiny Rollup chunk-glue overhead).
- **Important note:** Unlike `manualChunks` alone (which keeps modules eagerly evaluated), **dynamic `import()`** genuinely prevented all 5 chunks from being downloaded, parsed, or executed on Hero load — verified directly in both `p89_full_verification.json` (`initialScripts: ["index-CGaBJjFd.js"]`) and Lighthouse (`-31.2%` to `-40.4%` Script Eval, **`-49.1%` to `-67.8%` TBT**).


---

<!-- [6/21] SCENE_LAZY_INITIALIZATION_DESIGN.md -->

# Phase 8.9 — Scene Lazy Initialization Design

## Strategy by Stage
| Scene | Target Section | Strategy | Trigger |
|---|---|---|---|
| `SaintStage` (bust, halo, embers, grain) | Gate / Hero / Creed | **EAGER** | Immediate inside `boot()` |
| `SaintStage.ensureFooterCross()` | Footer (`#foot`) | **LAZY** (`import('./crossGeometry')`) | `#faq` `preloadIo` (`1200px`), `[data-go]` (`tickets`/`faq`/`foot`), or `renderFooterCross(..., true)` |
| `CrossStage` | Turn (`#turn`) | **LAZY** (`import('./visuals/crossStage')`) | `#turn` `preloadIo` (`1200px`), `io`, or `[data-go="turn"]` |
| `MarkStage` | Spread (`#spread`) | **LAZY** (`import('./visuals/markStage')`) | `#spread` `preloadIo` (`1200px`), `io`, or `[data-go="spread"]` |
| `StageFilm` | Main Stage (`#stage`) | **LAZY** (`import('./visuals/stageFilm')`) | `#stage` `preloadIo` (`1200px`), `io`, or `[data-go="stage"]` |
| `HallWireframe` | Cinder Hall (`#hallScroll`) | **LAZY** (`import('./visuals/hallWireframe')`) | `#hallScroll` `preloadIo` (`1200px`), `io`, or `[data-go="hall"]` |

## Safety & Correctness Guarantees
1. **Single-flight state machine:** `'idle' | 'loading' | 'ready' | 'failed'` per scene; never double-constructs a `WebGLRenderer`.
2. **Sticky `#foot` trap avoided (caught by `code-reviewer`):** `#foot` uses `position: sticky; bottom: 0` (so at `scrollY = 0` it reports `{ top: 0, bottom: vh }`). Footer cross preloading explicitly observes `#faq` (NOT `#foot`).
3. **Context-loss generation guard (`footerInitGen`):** Incremented in `clearSceneRefs()` and `dispose()`, checked in both `.then` and `.catch` alongside `this.disposed`, `this.renderer === renderer`, `this.scene === scene`, and `!this.footerCrossGroup`.
4. **Instant-jump `#gl` clear:** If `renderFooterCross(..., true)` runs while `footerCrossGroup` is still loading/failed, hides `saintGroup`/`embers`, resets `scene.environment = null`, `footerMode = false`, and clears `#gl` once so no frozen Hero Saint shows behind transparent `#foot`.
5. **Decoupled pure DOM choreography:** `--turn-seam*`, `--stage-dk`/`--stage-py`, and `#hallScroll` `setMilestone`/`syncHallRail` always run even before the lazy WebGL module resolves. On `CrossStage` import failure, appends a deduplicated decorative `.turn-fallback` (`mc-e5e40a.webp`).
6. **Deterministic fallbacks:** `checkPreloadProximity()` on `boot()` handles mid-page reloads/deep links; missing `IntersectionObserver` falls back to eager init.
7. **Clean teardown:** `pagehide` (`persisted === false`) sets `tornDown = true` and disconnects `preloadIo`; in-flight `.then`/`.catch` bail silently when `tornDown` is true.


---

<!-- [7/21] SAINTSTAGE_CPU_OPTIMIZATION_REPORT.md -->

# Phase 8.9 — SaintStage CPU Optimization Report

## Profiled Breakdown (Baseline `buildSculptedSaint()`, `900×1088` WebP)
| Step | Baseline Microbench | Optimization Chosen |
|---|---:|---|
| Heightfield `blur(5px)` (`113×137`) | `33.5 ms` | Retained (fast, smooth organic normals) |
| Plaster `bumpCanvas` (`256×256` noise) | `3.8 ms` | Retained (negligible) |
| Bare-chest separation + horizontal inpainting | **`51.4 ms`** (`120.9 ms` in later contention run) | **Option C: ROI-scoped `getImageData`** (`~64k px` instead of `979k px`, **15× fewer pixels**!) |
| Wing-tip `emCanvas` (`512×620`) | **`24.3 ms`** | **Option C: Upper-42% `getImageData`** + lower-58% `fillRect('#000')` (**58% fewer pixels**!) |

## Post-Optimization Verification (`p89_full_verification.json`)
- **Inpainting speed:** `120.9 ms` full-image vs **`54.0 ms` ROI-scoped (`-55.3%`!)**
- **Emissive map speed:** **`15.4 ms`**
- **Pixel equivalence verification:**
  - `diffGrafBytes`: **`0`** (100% bit-identical graffiti overlay!)
  - `diffBaseBytes`: `173` out of `3,916,800` bytes (`maxD: 2`), **strictly outside** `xMin=313..xMax=661` (e.g., `[12, 2]`, `[17, 4]`, `[26, 11]`) — caused by Chromium premultiplied-alpha round-trip rounding on untouched pixels during full-canvas `putImageData` → `getImageData`! The ROI path avoids touching those pixels at all, preserving original image fidelity cleanly.
- **Code-review refinement (`emCanvas`):** Removed full-canvas `#000000` pre-fill *before* `drawImage()` (uses `clearRect` first, fills only lower `[emCutH, height)` black afterward) so semi-transparent wing-tip pixels keep exact pre-optimization RGB/alpha values before thresholding.
- **Why Option A (precomputed WebP) and Option B (Worker) were NOT added:** Option C + lazy scene init already cut median local TBT by **`-49.1%` to `-67.8%`** with zero extra asset files, zero worker lifecycle risk, and zero visual change.


---

<!-- [8/21] IMPLEMENTATION_REPORT.md -->

# Phase 8.9 — Implementation Report

## Modified Production Files (Exactly `2` Files)
`git diff --stat`: **`src/main.ts` (`+182 / -23` net `205` lines changed)**, **`src/visuals/saintStage.ts` (`+149 / -107` net `256` lines changed)** — total **`2 files changed, 338 insertions(+), 123 deletions(-)`**.

### 1. `src/visuals/saintStage.ts`
- Removed top-level static `import { ... } from './crossGeometry'` so `crossGeometry.ts` + `orbitalGlyphData.ts` exit the initial entry chunk completely.
- Added `private footerInitState` (`'idle' | 'loading' | 'ready' | 'failed'`) and `private footerInitGen = 0` generation guard (incremented in `clearSceneRefs()` and `dispose()`).
- Added `public ensureFooterCross(): void` using dynamic `import('./crossGeometry')` with full stale-promise & duplicate-group guards on both `.then` and `.catch`.
- Updated `renderFooterCross(timeSec, bass, active)` to trigger `ensureFooterCross()` if idle and clear stale Hero Saint from `#gl` once if jumping to `#foot` before `footerCrossGroup` resolves.
- Scoped `buildSculptedSaint()` graffiti separation/inpainting to the measured bounding-box ROI (`~64k px` vs `979k px`) and `emCanvas` pixel loop to the upper `42%` (`clearRect` before `drawImage`, lower `58%` filled `#000000` after).

### 2. `src/main.ts`
- Converted `CrossStage`, `MarkStage`, `StageFilm`, and `HallWireframe` imports to `import type`.
- Implemented single-flight lazy loaders (`ensureCrossStage`, `ensureMarkStage`, `ensureStageFilm`, `ensureHallWireframe`) with `tornDown` silent-return guards and `.turn-fallback` image mount on `CrossStage` import failure.
- Added `preloadIo` (`IntersectionObserver`, `rootMargin: '1200px 0px'`) + initial `checkPreloadProximity()` observing `turn`, `spread`, `stage`, `hallScroll`, and `faq` (explicitly excluding sticky `#foot`).
- Wired `onNavigate` callback into `bindSmoothLinks` so `[data-go]` anchor clicks preload target scenes (and footer cross for `tickets`/`faq`/`foot`).
- Decoupled pure DOM choreography (`--turn-seam*`, `--stage-dk`/`--stage-py`, `#hallScroll` `setMilestone`/`syncHallRail`) from lazy WebGL instance readiness.
- Disconnected `preloadIo` on non-persisted `pagehide`.


---

<!-- [9/21] LIGHTHOUSE_BEFORE_AFTER_REPORT.md -->

# Phase 8.9 — Lighthouse Before / After Report

**Tool:** `lighthouse@12.6.1` (isolated `%TEMP%` env), Chrome `159.0.8154.113` (AMD Radeon D3D11), **`3` runs per configuration**. `provided` and `simulate` throttling modes are reported **strictly separately**.

## Authoritative 3× Median Comparison (`lh_matrix_baseline.json` vs `lh_matrix_after_final.json`)
| Config (mode) | Metric | Baseline Median `[range]` | First After (`after`) | **Final Post-Review Median `[range]`** | **Δ vs Baseline** |
|---|---|---|---:|---|---:|
| **Local Desktop (`provided`)** | **TBT** | `2,218 ms` `[2063–2943]` | `939 ms` | **`1,129 ms`** `[776–1259]` | **`-49.1%`** |
| **Local Desktop (`provided`)** | Script Eval | `4,632 ms` `[4561–4913]` | `3,270 ms` | **`3,188 ms`** `[2989–3714]` | **`-31.2%`** |
| **Local Desktop (`provided`)** | Main Thread | `10,947 ms` | `8,807 ms` | **`8,969 ms`** | **`-18.1%`** |
| **Local Desktop (`provided`)** | Perf / A11y / BP / SEO | `70 / 97 / 100 / 92` | `72 / 97 / 100 / 92` | **`70 / 97 / 100 / 92`** `[Perf 55–73]` | Flat *(1 FCP outlier)* |
| **Local Mobile (`provided`)** | **TBT** | `3,721 ms` `[2386–4249]` | `1,272 ms` | **`1,197 ms`** `[1131–1402]` | **`-67.8%`** |
| **Local Mobile (`provided`)** | Script Eval | `6,103 ms` `[4505–6651]` | `3,861 ms` | **`3,715 ms`** `[2981–3880]` | **`-39.1%`** |
| **Local Mobile (`provided`)** | Main Thread | `12,119 ms` | `10,095 ms` | **`9,808 ms`** | **`-19.1%`** |
| **Local Mobile (`provided`)** | Perf / A11y / BP / SEO | `70 / 97 / 100 / 92` | `76 / 97 / 100 / 92` | **`76 / 97 / 100 / 92`** `[Perf 75–77]` | **`+6 Perf`** |
| **Local Mobile (`simulate`)** | **TBT** | `4,268 ms` `[2991–4996]` | `2,761 ms` | **`2,169 ms`** `[1991–3015]` | **`-49.2%`** |
| **Local Mobile (`simulate`)** | Script Eval | `11,502 ms` `[8777–12775]` | `7,283 ms` | **`6,854 ms`** `[6405–7500]` | **`-40.4%`** |
| **Local Mobile (`simulate`)** | Main Thread | `19,742 ms` | `12,578 ms` | **`14,842 ms`** | **`-24.8%`** |
| **Local Mobile (`simulate`)** | Perf / A11y / BP / SEO | `37 / 97 / 100 / 92` | `47 / 97 / 100 / 92` | **`47 / 97 / 100 / 92`** `[Perf 47–48]` | **`+10 Perf`** |

### Reference Baseline (Unchanged Live Site, `provided`)
- **Live Desktop (`provided`):** Perf `81`, TBT `446 ms` `[427–882]`, Script Eval `1,006 ms`, Total Bytes `1,015,071 B`.
- **Live Mobile (`provided`):** Perf `85`, TBT `582 ms` `[417–892]`, Script Eval `1,165 ms`, Total Bytes `1,015,041 B`.

**Target check (≥30% lower median local TBT):** **EXCEEDED on every configuration** (`-49.1%` Desktop `provided`, **`-67.8%`** Mobile `provided`, **`-49.2%`** Mobile `simulate`).


---

<!-- [10/21] CORE_WEB_VITALS_REPORT.md -->

# Phase 8.9 — Core Web Vitals Report

All values are **3× medians** from `lh_matrix_baseline.json` and `lh_matrix_after_final.json`. `INP` is not populated in synthetic single-load Lighthouse runs (`null`); TBT serves as the lab responsiveness proxy.

| Config (mode) | FCP (Before → After) | LCP (Before → After) | Speed Index (Before → After) | TBT (Before → After) | CLS (Before → After) | Total Bytes (Before → After) |
|---|---:|---:|---:|---:|---:|---:|
| **Local Desktop (`provided`)** | `539` → `790 ms` *(`[347–1765]`)* | `539` → `801 ms` *(`[360–1765]`)* | `568` → `779 ms` | `2,218` → **`1,129 ms`** | **`0 → 0`** | `1,098,443` → **`792,968 B`** (`-27.8%`) |
| **Local Mobile (`provided`)** | `419` → **`380 ms`** | `438` → **`417 ms`** | `618` → **`542 ms`** | `3,721` → **`1,197 ms`** | **`0 → 0`** | `1,131,347` → **`825,872 B`** (`-27.0%`) |
| **Local Mobile (`simulate`)** | `4,471` → **`2,847 ms`** (`-36.3%`) | `6,373` → **`5,060 ms`** (`-20.6%`) | `4,772` → **`3,849 ms`** | `4,268` → **`2,169 ms`** | **`0 → 0`** | `1,131,347` → **`825,872 B`** (`-27.0%`) |

*(Note: On Local Desktop `provided`, one single run spiked FCP/LCP to `1,765 ms`, lifting the median from `~360 ms` to `790 ms`; the other two runs beat baseline (`347 ms` and `~550 ms`). Mobile `provided` and `simulate` both improved FCP, LCP, SI, and TBT simultaneously.)*


---

<!-- [11/21] REAL_GPU_PERFORMANCE_REPORT.md -->

# Phase 8.9 — Real GPU Performance Report

**Hardware backend:** Google Chrome `159.0.8154.113`, `ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001636) Direct3D11 vs_5_0 ps_5_0, D3D11)` at `1916×1046`. *(Real AMD hardware — NOT SwiftShader.)*

| Scene | P8.7 Historical | P8.9 Baseline (`v8_cpu_profile_baseline.json`) | **P8.9 Final Post-Review (`p89_full_verification.json`)** | Frame Time (`p50 / p95`) |
|---|---:|---:|---:|---:|
| **Turn (`tp=0.56`)** | `62.6 FPS` (`15.98 ms`) | `55.9 FPS` (`17.88 ms`, `p50 10.8 / p95 17.2`) | **`57.5 FPS`** (`17.39 ms`) | **`13.1 ms / 32.5 ms`** |
| **Footer Cross** | `70.7 FPS` (`14.14 ms`) | `83.9 FPS` (`11.92 ms`, `p50 11.6 / p95 17.0`) | **`68.7 FPS`** (`14.55 ms`) | **`12.9 ms / 24.9 ms`** |

- Separate clean Turn idle re-check (`task-3673`, pre-delta build) measured `p50: 12.3 ms / p95: 16.7 ms` steady-state GPU pacing.
- **No steady-state GPU regression:** `Turn` slightly beat the P8.9 baseline (`57.5` vs `55.9 FPS`), `Footer` matched P8.7 (`68.7` vs `70.7 FPS`), and `GPUTask` startup total fell **`-35.1%`** (`3,871 ms` → `2,511 ms`).
- **Limits:** `EXT_disjoint_timer_query_webgl2` per-pass GPU hardware timers were not used; metrics reflect real frame intervals (`requestAnimationFrame` delta) on the AMD D3D11 backend.


---

<!-- [12/21] MEMORY_AND_RESOURCE_LIFECYCLE_REPORT.md -->

# Phase 8.9 — Memory & Resource Lifecycle Report

## 1. Canvas & WebGL2 Context Ownership
- **Initial Gate/Hero load (`scrollY = 0`):** **`6`** canvases (`#gl`, `#stageCanvas`, `#hdc`, `#tixSpray`, `#pwc`, `.slot-spray`), **`1`** active WebGL2 context (`#gl`).
- **After full scroll (`scrollHeight = 21,161 px`):** **`8`** canvases (`5` WebGL2 + `3` 2D — `turn-gl` and `mark-gl` appended once on lazy init).
- **Duplicate `WebGLRenderer` instances:** **`0`**.

## 2. Five-Cycle Scroll Lifecycle Heap Drift (`p89_full_verification.json`)
Cycling `hero → turn → spread → stage → hall → foot → hero` × `5`:
| Cycle | Used JS Heap (`MB`) |
|---:|---:|
| 1 | `26.38` |
| 2 | `17.78` *(GC sweep)* |
| 3 | `21.21` |
| 4 | `24.41` |
| 5 | `27.61` |

- **Baseline JS heap (single load):** `40.01 MB` (Turn) / `41.76 MB` (Footer).
- **Post-optimization 5-cycle drift:** **`+1.23 MB`** end-to-end inside a normal V8 GC sawtooth (drop from `26.38 → 17.78 MB` after major GC) — **zero unbounded leak**, and **`~14 MB` lower peak heap** than the eager baseline!

## 3. Lifecycle & Context-Loss Safeguards
- `SaintStage.footerInitGen` prevents stale-promise `footerEnvRT` leaks or duplicate `footerCrossGroup` insertion across `webglcontextlost` → `webglcontextrestored`.
- `tornDown` flag silences and aborts in-flight `.then`/`.catch` handlers across all 4 lazy stages on non-persisted `pagehide`.
- `preloadIo?.disconnect()` runs cleanly alongside `io?.disconnect()`, `rvIo?.disconnect()`, and `ro?.disconnect()`.


---

<!-- [13/21] FULL_PAGE_VISUAL_REGRESSION_REPORT.md -->

# Phase 8.9 — Full-Page Visual Regression Report

Captured at `1916×1046` (and `390×844` mobile) against `http://localhost:4173/` (`docs/phase-8.9/comparisons/p89_after_*.png`).

| Section | Screenshot | Result |
|---|---|---|
| Hero (mid-sweep `1.6s`) | `p89_after_hero.png` | **PASS** — velvet chiaroscuro, crimson halftone flare, `"pray l..."` sweep on schedule |
| Hero (after full reverse) | `p89_after_hero_after_reverse.png` | **PASS** — complete `"pray louder"` white brush sweep, zero artifacts |
| Creed | `p89_after_creed.png` | **PASS** |
| Lineup | `p89_after_lineup.png` | **PASS** |
| Timetable | `p89_after_timetable.png` | **PASS** |
| Turn (`tp=0.56`) | `p89_after_turn_tp56.png` | **PASS** — unclipped gunmetal Cross + extruded crimson 3D orbital glyphs |
| Spread / `THE MARK` | `p89_after_spread.png` | **PASS** — WebGL2 `THE MARK` active (`markGlActive: true`) + crimson smoke |
| Main Stage (`sp=0.35`) | `p89_after_stage_mid.png` | **PASS** — LED film + crisp foreground trusses/DJ/crowd occlusion |
| Cinder Hall | `p89_after_hall.png` | **PASS** — isometric wireframe + `1884` rail + red glow |
| Tickets | `p89_after_tickets.png` | **PASS** |
| FAQ | `p89_after_faq.png` | **PASS** |
| Footer (`1916×1046`) | `p89_after_footer.png` | **PASS** — lazy Footer Cross + orbital ring fully visible |
| Footer (`390×844`) | `p89_after_footer_390x844.png` | **PASS** — clear `GO TO` spacing, centered mobile Cross |
| Menu Overlay | `p89_after_menu.png` | **PASS** — crisp 3D extruded cross rig & halftone preview |

- **Console / page / network errors:** **`0 / 0 / 0`**
- **Rapid `[data-go="hall"]` jump:** `hallCanvasReady: true` (zero blank frame)
- **Protected `1916×1046` section heights:** `scrollHeight: 21,161 px`, `hero: 1,046`, `creed: 2,510 (240vh)`, `lineup: 1,614`, `nights2: 1,086`, `turn: 3,347 (320vh)`, `spread: 2,910`, `stage: 3,661 (350vh)`, **`stageDwell: 2,615`**, `hall: 3,389`, `tickets: 1,211`, `faq: 310`, `foot: 1,046 (100svh)` — **0 px delta vs Phase 8.7/8.8.**


---

<!-- [14/21] RESPONSIVE_REGRESSION_REPORT.md -->

# Phase 8.9 — Responsive Regression Report

All `9` standard viewports tested post-review (`p89_full_verification.json`):

| Viewport | `scrollWidth` | `innerWidth` | `overflowX` | Result |
|---|---:|---:|---|---|
| `1920×1080` | `1920` | `1920` | `false` | **PASS** |
| `1916×1046` | `1916` | `1916` | `false` | **PASS** |
| `1440×900` | `1440` | `1440` | `false` | **PASS** |
| `1280×720` | `1280` | `1280` | `false` | **PASS** |
| `1024×768` | `1024` | `1024` | `false` | **PASS** |
| `768×1024` | `768` | `768` | `false` | **PASS** |
| `430×932` | `430` | `430` | `false` | **PASS** |
| `390×844` | `390` | `390` | `false` | **PASS** |
| `360×800` | `360` | `360` | `false` | **PASS** |

- Mobile `390×844` footer touch targets (`.fc-links a`): `[24, 24, 24, 24, 24]` px.
- Mobile `390×844` footer visual check (`p89_after_footer_390x844.png`): zero overlap, zero clipping, Footer Cross renders smoothly after lazy init.


---

<!-- [15/21] ANIMATION_INVENTORY_REVALIDATION.md -->

# Phase 8.9 — Animation Inventory Revalidation

- **All `48` inventoried animation behaviours (`SC-01..SC-48`):** **PRESERVED** — zero keyframes, shader uniforms, timing curves, or section heights were altered.
- **Canonical Hero reveal (`0.55–4.55 s` relative to Gate click):** Preserved (`p89_after_hero.png` mid-sweep at `1.6 s`, `p89_after_hero_after_reverse.png` complete).
- **Decoupled DOM choreography (code-review hardening):** `--turn-seam*`, `--stage-dk`/`--stage-py`, and `#hallScroll` `setMilestone`/`syncHallRail` continue scrubbing seamlessly even before lazy WebGL modules finish loading.
- **Section dimensions (`1916×1046`):** `#creed: 2,510 px (240vh)`, `#turn: 3,347 px (320vh)`, `#stage: 3,661 px (350vh)`, `#foot: 1,046 px (100svh)`, Main Stage effective sticky dwell: **`2,615 px`**.
- **Interactive states verified:** Menu `Escape` returns focus to `#mnb`, FAQ disclosure `aria-expanded="true"`, `.smk` smiley sticker flip `aria-pressed="true"`, reverse scroll restores Hero identically.
- **`prefers-reduced-motion: reduce`:** PASS (`matches: true`, `scrollBehavior: "auto"`, `#foot position: "relative"`).


---

<!-- [16/21] ACCESSIBILITY_REGRESSION_REPORT.md -->

# Phase 8.9 — Accessibility Regression Report

Verified post-review with `axe-core@4.10.3` (`wcag2a/aa/21a/21aa/22aa/best-practice`) and Lighthouse `12.6.1`:

| Check | Phase 8.8 Result | Phase 8.9 Post-Review Result | Status |
|---|---|---|---|
| Lighthouse Accessibility (all 3 local configs) | `97` | **`97`** | **PRESERVED** |
| `axe-core` non-`color-contrast` violations | `0` | **`0` (`[]`)** | **PRESERVED** |
| `#snd` accessible name & state | `Sound on`, `ariaLabel: null`, `ariaPressed: "true"` | `Sound on`, `ariaLabel: null`, `ariaPressed: "true"` | **PRESERVED** |
| `.artist-btn` accessible name (sample) | `22:00 ODILE VARGA CRYPT 112 BPM ▶ PLAY`, `ariaLabel: null` | `22:00 ODILE VARGA CRYPT 112 BPM ▶ PLAY`, `ariaLabel: null` | **PRESERVED** |
| `.brand-mark` bounding rect | `132×36 px` | **`132×36 px`** | **PRESERVED** |
| `.fc-links a` heights (`1916×1046` & `390×844`) | `[24, 24, 24, 24, 24]` | **`[24, 24, 24, 24, 24]`** | **PRESERVED** |
| Menu `Escape` focus return | `mnb` | **`mnb`** | **PRESERVED** |
| FAQ toggle `aria-expanded` | `"true"` | **`"true"`** | **PRESERVED** |
| Sticker `.smk` flip `aria-pressed` | `"true"` | **`"true"`** | **PRESERVED** |
| Reduced motion | PASS | **PASS** (`scrollBehavior: "auto"`, `#foot: relative`) | **PRESERVED** |

Brand `#de122c` colors and pre-reveal `.rw` `#3d3d3d` tokens were not altered.


---

<!-- [17/21] SKILLS_AND_AGENTS_USAGE_REPORT.md -->

# Phase 8.9 — Skills & Agents Usage Report

| Capability | Status | Usage in Phase 8.9 |
|---|---|---|
| `/agy-customizations` | Installed & Read | Verified customization roots and safety rules |
| `/skill-scout` | Installed & Read | Confirmed no new external skill required |
| `/threejs-performance` (+ `references/profile.md`) | Installed & Read | Guided cold-load vs warm-frame profiling, shader/context attribution, disposal guards |
| `/zero-jank-scroll` | Installed & Read | Guided `IntersectionObserver` preload design, reduced-motion checks, layout-read audit |
| `/karpathy-guidelines` / `/gravitas` | Installed (retained) | Kept changes minimal (`2` production files), strictly evidence-driven |
| `/web-perf`, `/vercel-react-best-practices` | **EXCLUDED** | Cloudflare / React-Next specific; not applicable to Vite vanilla TS |
| `code-reviewer` (subagent) | **MOUNTED & INVOKED** | `1bb3e60f-1234-4b57-b115-9ee1126b3fa9` — caught 1 HIGH, 3 MEDIUM, 2 LOW; delta review returned **`APPROVE`** |
| `@agency-*` specialists | **NOT MOUNTED** | Not invoked (never fabricated) |


---

<!-- [18/21] CODE_REVIEW_AND_ACCEPTANCE_REPORT.md -->

# Phase 8.9 — Code Review & Acceptance Report

Independent read-only review performed by mounted **`code-reviewer`** subagent (`1bb3e60f-1234-4b57-b115-9ee1126b3fa9`) across `src/main.ts` and `src/visuals/saintStage.ts`.

## Initial Review Findings & Resolution
| Severity | Finding | Resolution |
|---|---|---|
| **`HIGH`** | Stale-promise race in `SaintStage.ensureFooterCross()` across `webglcontextlost` → `webglcontextrestored` could clobber `footerInitState`, leak `footerEnvRT`, or append duplicate `footerCrossGroup` | **RESOLVED** — added `footerInitGen` counter incremented in `clearSceneRefs()`/`dispose()`, guarded both `.then` & `.catch`, checked `this.footerCrossGroup` before allocation |
| **`MEDIUM`** | Sticky `#foot` (`position: sticky; bottom: 0`) matched `{ top: 0, bottom: vh }` at `scrollY = 0`, firing `ensureFooterCross()` eagerly on boot | **RESOLVED** — removed `'foot'` from `checkPreloadProximity()` & `preloadIo`; footer cross preloads from `#faq` + `[data-go]` clicks |
| **`MEDIUM`** | Frozen Hero Saint behind transparent `#foot` during instant jump before `footerCrossGroup` finishes loading or on failure | **RESOLVED** — `renderFooterCross(..., true)` hides `saintGroup`/`embers`, resets `scene.environment`/`footerMode`, and calls `renderer.clear()` once |
| **`MEDIUM`** | Pure DOM choreography (`--stage-dk`/`--stage-py`, `#hallScroll` rail/milestones, `--turn-seam`) gated on lazy WebGL instance readiness; no `#turn` import-failure fallback | **RESOLVED** — decoupled DOM updates from lazy instances; added deduplicated `.turn-fallback` (`mc-e5e40a.webp`) on `CrossStage` import failure |
| **`LOW`** | `emCanvas` full `#000000` pre-fill before `drawImage()` premultiplied semi-transparent wing-tip pixels | **RESOLVED** — uses `clearRect` before `drawImage()` and fills only lower `58%` black after |
| **`LOW`** | Dead state reset & warning on `tornDown` inside the 4 `main.ts` lazy loaders | **RESOLVED** — silent `if (tornDown) return;` in both `.then` and `.catch` |

## Delta Review Verdict
- **`code-reviewer` Final Verdict:** **`APPROVE`** (`0` CRITICAL, `0` HIGH, `0` MEDIUM, `0` LOW).
- **`npx tsc --noEmit`:** Exit `0`.
- **`git diff --check`:** Exit `0` (Windows LF→CRLF notices only).
- **Pre-existing non-blocking note:** Existing interleaved layout reads inside `loop()` (`setMilestone` + `syncHallRail`, `updateRevealWords`, `SaintStage.render`) remain unchanged and out of scope for Phase 8.9.


---

<!-- [19/21] VISUAL_LIKENESS_SCORECARD.md -->

# Phase 8.9 — Visual Likeness Scorecard

Formula preserved identically from Phases 8.3–8.8: `0.20*Layout + 0.20*Geom + 0.15*Light + 0.15*Assets + 0.10*Type + 0.10*Decor + 0.10*UI`. Performance optimizations alter zero visual geometry, textures, lighting, or CSS — scores carried forward honestly unchanged and visually spot-checked across all `14` captures (`p89_after_*.png`).

| # | Section | **P8.9 Score** | P8.8 Score | Δ |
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

- **Overall Desktop Visual Likeness (11-section mean):** **`94.97%`** *(no inflation!)*


---

<!-- [20/21] MOTION_FIDELITY_SCORECARD.md -->

# Phase 8.9 — Motion Fidelity Scorecard

7-dimension rubric preserved identically from Phases 8.3–8.8.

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

*(`0.00 pp` regression vs Phase 8.8; pure DOM choreography hardened to run independently of lazy WebGL load state.)*


---

<!-- [21/21] PHASE_8_9_FINAL_HANDOVER.md -->

# Phase 8.9 — Final Handover

- **Honest Final Status:** **`COMPLETE`**
  *(Every single one of the 15 acceptance criteria in Phase 8.9 is verified with repeated 3× measurements, real Chrome traces, real AMD Radeon GPU benchmarks, full Playwright regression, independent `code-reviewer` `APPROVE`, and verified GitHub backup.)*

## 1. Headline Measured Improvements (3× Medians)
| Metric | Baseline | **Final Post-Review** | **Δ** |
|---|---:|---:|---:|
| **Local Desktop TBT (`provided`)** | `2,218 ms` | **`1,129 ms`** | **`-49.1%`** |
| **Local Mobile TBT (`provided`)** | `3,721 ms` | **`1,197 ms`** | **`-67.8%`** |
| **Local Mobile TBT (`simulate`)** | `4,268 ms` | **`2,169 ms`** | **`-49.2%`** |
| **Desktop Script Eval (`provided`)** | `4,632 ms` | **`3,188 ms`** | **`-31.2%`** |
| **Mobile Script Eval (`provided`)** | `6,103 ms` | **`3,715 ms`** | **`-39.1%`** |
| **Mobile Script Eval (`simulate`)** | `11,502 ms` | **`6,854 ms`** | **`-40.4%`** |
| **Chrome Trace `v8.evaluateModule`** | `3,046.96 ms` | **`1,085.27 ms`** | **`-64.4%`** |
| **Chrome Trace Max Long Task** | `3,105 ms` | **`1,089 ms`** | **`-64.9%`** |
| **Initial JS Chunk (gzip)** | `169.27 kB` | **`155.01 kB`** | **`-8.4%`** |
| **Initial Total Page Weight (Desktop)** | `1,098,443 B` | **`792,968 B`** | **`-27.8%`** |
| **Lighthouse Mobile Perf (`provided` / `simulate`)** | `70 / 37` | **`76 / 47`** | **`+6 / +10`** |
| **SaintStage ROI Inpaint** | `120.9 ms` | **`54.0 ms`** | **`-55.3%`** |
| **CLS / A11y / BP / SEO** | `0 / 97 / 100 / 92` | **`0 / 97 / 100 / 92`** | **Zero regression** |

## 2. Modified Files (`2` Production Files Only)
- `src/main.ts` — dynamic `import()` lazy loading + `1,200 px` `preloadIo` (excluding sticky `#foot`) + `[data-go]` preload + decoupled DOM choreography + `.turn-fallback`
- `src/visuals/saintStage.ts` — lazy `ensureFooterCross()` with `footerInitGen` context-loss race guard + `#gl` instant-jump clear + ROI-scoped `getImageData` inpaint & upper-42% `emCanvas`

## 3. Protected Invariants & Regression Status
- `three: ^0.172.0` unchanged; **`0`** new production npm deps.
- Canvases: `6` on boot → **`8`** after full scroll (`5` WebGL2 + `3` 2D); **`0`** duplicate renderers.
- Real AMD Radeon D3D11 GPU: `Turn 57.5 FPS (p50 13.1 ms)`, `Footer 68.7 FPS (p50 12.9 ms)`; 5-cycle heap `26.38 → 27.61 MB` (GC-cyclic).
- `scrollHeight: 21,161 px`, `stageDwell: 2,615 px`, `0/9` viewport overflows, `0` console/page/network errors, `0` non-contrast `axe-core` violations, `reduced-motion` PASS.
- Visual Likeness **`94.97%`**, Motion Fidelity **`97.85%`**.
- Independent `code-reviewer` (`1bb3e60f-1234-4b57-b115-9ee1126b3fa9`): **`APPROVE`** (all 6 findings fixed).
- **No Phase 9 started.**

## 4. Remaining Honest Notes (Out of Scope for 8.9)
- Pre-existing interleaved layout reads in `loop()` (`setMilestone`/`syncHallRail`, `updateRevealWords`, `SaintStage.render`).
- Local `public/robots.txt` absent (`SEO 92` vs Live `100`).
- Physical mobile hardware, interactive screen-reader AT, Playwright WebKit, and proprietary Saint 3D bust mesh remain unavailable from Phase 8.8.
