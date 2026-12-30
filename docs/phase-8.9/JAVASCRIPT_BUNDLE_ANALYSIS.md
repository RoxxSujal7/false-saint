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
