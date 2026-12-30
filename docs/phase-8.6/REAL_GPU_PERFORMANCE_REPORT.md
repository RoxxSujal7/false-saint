# Phase 8.6 — Real Hardware GPU Performance Report

Unlike earlier phases that ran solely under headless SwiftShader CPU rasterization, Phase 8.6 probed **real installed Google Chrome (`C:\Program Files\Google\Chrome\Application\chrome.exe`) with D3D11 hardware acceleration (`isSoftware: false`)**.

## Detected WebGL2 Backends (`5/5` Contexts)
- **Hardware Probe (Chrome D3D11):** `ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001636) Direct3D11 vs_5_0 ps_5_0, D3D11)` (`Google Inc. (AMD)`), `isSoftware: false`.
- **Headless Playwright Regression (SwiftShader CPU):** `ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)` — logged strictly for regression context, NOT real GPU FPS.

## Measured Frame Timing & Draw Calls (`1916×1046`, 65-frame window)
| Backend | Scene | Avg Frame Time | **FPS** | `p95` Frame | Avg Draws / Frame | Avg Triangles / Frame |
|---|---|---:|---:|---:|---:|---:|
| **Real AMD Radeon D3D11** | **`#turn` (`CrossStage` + 24-glyph extruded ring)** | **`13.61 ms`** | **`73.5 FPS`** | `34.6 ms` | **`9`** | **`45,948`** |
| **Real AMD Radeon D3D11** | **`#foot` (`SaintStage` + 24-glyph extruded ring)** | **`13.13 ms`** | **`76.2 FPS`** | `21.1 ms` | **`6`** | **`22,978`** |
| SwiftShader CPU *(reference)* | `#turn` | `251.9 ms` | `4.0 FPS` | `350.0 ms` | `5` | `22,974` |
| SwiftShader CPU *(reference)* | `#foot` | `250.4 ms` | `4.0 FPS` | `350.0 ms` | `6` | `22,978` |

*Note on `#turn` draw count:* `9` draws/frame on real GPU captures both `#turn` + overlapping `#gl` / `#stage` edge frames during measurement; SwiftShader captured `5` draws/frame strictly for `#turn` (`22,974` tris).
- **Single-mesh merge savings:** Merging all 24 beveled extruded glyphs into 1 multi-material `BufferGeometry` (`[frontMat, sideMat]`) kept total scene draw calls at **`6–9` per frame** (even better than 24 separate glyph meshes or 10 alpha-tested shells!).
- **Memory stability (5 full Hero ↔ Turn ↔ Footer scroll cycles):** JS heap `[16.31, 16.31, 16.31, 16.31, 16.31] MB` — **`0.00 MB` drift**.
- **Not run:** Physical mobile GPU profiling & Lighthouse CLI score.
