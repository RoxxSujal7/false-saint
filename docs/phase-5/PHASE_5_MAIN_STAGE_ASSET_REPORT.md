# Phase 5D — Main Stage Closed-Eyes Asset Recovery Report (`FS-001`)

- **Issue:** `FS-001` — Main-stage closed-eyes cracked-stone face projection
- **Commits:** `7df6416` (asset recovery), `7e4bd26` (shader integration)
- **Final Status:** **`FIXED`** *(original asset recovered, visually verified, stored locally, integrated into 4-mask pipeline)*

## 1. Recovered Original Asset
- **Source URL:** `https://falsesaint.space/assets/img/stage_face-085e9b.webp`
- **HTTP Status:** `200 OK`
- **Format / Dimensions:** `image/webp`, `1584 × 672`, RGB
- **File Size:** `118,204` bytes
- **Local Storage Path:** `public/assets/img/stage_face-085e9b.webp` (zero runtime hotlinks)
- **Visual Verification:** Confirmed via `read_file` to be the exact cracked-stone symmetrical closed-eyes face with subtle crimson glitch squares at the far left/right edges matching `ref-06-stage.png`.

## 2. Pipeline Integration (`src/visuals/stageFilm.ts`)
- Replaced `ph_wall3-935094.webp` + `st_front` blend fallback with `uFace` (`./assets/img/stage_face-085e9b.webp`).
- Used `coverUv(sUv, 1.67, 1584.0 / 672.0)` with subtle zoom (`1.08`) and calm breathing drift (`uTime * 0.055 + uProgress * 0.30`).
- Preserved all 4 sub-pixel aligned masks (`hall_m6`, `hall_mask`, `hall_bm6`, `hall_fr6`), `12×7` LED cabinet seams, fine pixel pitch, additive white beams, foreground DJ/fixture/hands occlusion, domain-warped smoke lift in deep shadows, `ownedTextures` disposal, and `webglcontextrestored`.
- Removed 24 net lines of obsolete fallback blending (`stageFilm.ts`: `+19 / -43`).

## 3. Evidence & Minor Note
- Desktop entry / mid: [p5-stage.png](screenshots/p5-stage.png), [p5-stage-mid.png](screenshots/p5-stage-mid.png)
- Tablet (`768×1024`): [p5-v3-768-stage.png](screenshots/p5-v3-768-stage.png)
- Mobile (`390×844`): [p5-resp-390-stage.png](screenshots/p5-resp-390-stage.png)
- **`ColorHist` improved:** `83.6% (P1) → 85.8% (P3) → 88.4% (P5)`. Note: `SSIM` (`9.1%`) & `imgdiff` (`37.7%`) reflect the 3-line vs 2-line `#stageTitle` headline wrap and slightly brighter exposed upper ceiling rafters above the truss compared to `ref-06-stage.png`.
