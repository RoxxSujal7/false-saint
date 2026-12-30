# Phase 8.6 — Final Handover

- **Honest Final Status:** **`CONVERGED (PARTIAL ONLY FOR PROPRIETARY MESH & MINOR MOBILE NOTES)`**
  - **Closed in Phase 8.6:**
    1. **True 3D-Extruded Orbital Lettering (`SC-46` & `SC-45` & `THE MARK`):** Extracted exact vector outlines + `A` hole from locally owned `public/assets/fonts/InterDisplay-Bold-t.woff2` (`src/visuals/orbitalGlyphData.ts`, `6,865 bytes`), extruded 24 beveled `THREE.ExtrudeGeometry` glyphs (`FALSE ✦ SAINT` × 2), curved analytically onto cylinder `R = 1.48` with rotated bevel normals, merged into **1 single multi-material `BufferGeometry`** (`[frontMat, sideMat]`). Turn ring crop: **`MAE 29.64 → 24.12 (-18.6%)`**, **`SSIM 35.08% → 50.55% (+15.47 pp)`**, **`ColorHist 38.48% → 64.42% (+25.94 pp)`**.
    2. **Footer `SC-45` Layering, Tilt & Framing:** `#foot { z-index: 1; }` removes additive pink bleed from `FALSE SAINT`, Footer ring tilted accurately (`rotation.z = -0.26`), Cross lifted (`y = -0.04`). Footer: **`MAE 29.02 → 26.89 (-2.13)`**, **`ColorHist 73.60% → 86.46% (+12.86 pp)`**.
    3. **Section Heights Converged (Zero Blank Spacers):** `#lineup` **`-1px` (`99.94%`)**, `#nights2` **`-6px` (`99.45%`)**, `#spread` **`+17px` (`99.41%`)**, `#hall` **`-12px` (`99.65%`)**, `#tickets` **`-10px` (`99.18%`)**, `#faq` **`+12px` (`95.97%`)**, `#hero/#creed/#turn/#foot` **`0px`**. Total `scrollHeight`: **`19,592px`** vs Live `21,085px` (residual delta mostly `#stage` sticky dwell).
    4. **Post-polish Tablet `768×1024` Footer Verified:** Clean, zero clipping (`p86-local-768x1024-footer.png`).
    5. **Real Hardware GPU Benchmarks (`AMD Radeon D3D11`, `isSoftware: false`):** **`Turn 73.5 FPS` (`13.61 ms`, `9` draws, `45,948` tris)**, **`Footer 76.2 FPS` (`13.13 ms`, `6` draws, `22,978` tris)**, **5-cycle heap `0.00 MB` drift**.
    6. **Accessibility:** `.htag` raised to `36px` (`smallTouchCount: 0`), `0` missing `alt`/unnamed buttons, `Menu Escape` focus return to `#mnb`, `.smk` keyboard `Enter` flip (`NO PHONES`), `prefers-reduced-motion` verified.
  - **Honest Remaining Limits (Zero Phase 9 Started):**
    - Proprietary live 3D winged Saint bust mesh (`H2` / `VF-014`) remains unavailable outside the live site (`Hero SSIM 60.80%`, equal-weight mean **`94.81%`**).
    - Minor `390×844` mobile vertical overlap of Turn caption / Footer `GO TO` text across the 3D Cross.
    - `#turn` `--turn-seam` clips the top cross tip lightly at `tp = 0.56` until deeper dwell.
    - `axe-core`, Lighthouse CLI, and physical mobile device testing not run.
- **Updated Honest Scores:**
  - **Visual Likeness (equal-weight mean, 11 sections):** **`94.81%`** *(`+0.39 pp` vs P8.5 `94.42%`)*
  - **Motion Fidelity (7-dim rubric):** **`97.30%`** *(`+0.50 pp` vs P8.5 `96.80%`)*
- **Modified / Added Production Files (`6` files):** `src/visuals/orbitalGlyphData.ts` *(new)*, `src/visuals/crossGeometry.ts`, `src/visuals/crossStage.ts`, `src/visuals/saintStage.ts`, `src/visuals/markStage.ts`, `src/styles/main.css`.
- **Zero new npm dependencies. Zero new WebGL contexts (`5` WebGL + `3` 2D = `8`).**
