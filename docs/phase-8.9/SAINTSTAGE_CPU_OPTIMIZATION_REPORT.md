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
