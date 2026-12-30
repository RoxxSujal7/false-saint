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
