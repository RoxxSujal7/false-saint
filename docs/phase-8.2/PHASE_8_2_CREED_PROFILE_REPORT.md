# Phase 8.2 — AM-32 Creed Side-Profile Rotation Report

## Honest Asset Limitation
The live reference (`https://falsesaint.space/`) embeds its Saint 3D side-profile geometry inline inside proprietary compiled script `app-c98d89.js`. No public standalone `.glb`/`.gltf`/side-profile texture asset exists (verified across prior phases; `st_side-1.webp` and `st_back.webp` return HTTP 404). Phase 8.2 does **not** claim access to the proprietary mesh.

## Procedural Motion Improvement Applied (`src/visuals/saintStage.ts`)
- Deepened Creed `targetRotY` sweep slightly from `-0.84` → **`-0.94`** (and `targetRotX` from `+0.06` → **`+0.08`**), compensating proportionally on Lineup entry (`+0.24` vs `+0.16`) so Lineup's two crimson wings remain identically framed inside the right edge.
- Label: **Procedural approximation** — improves rotational separation into the dark-crimson Creed profile without disturbing Hero or Lineup baselines.

## Verification
- Captured in `comparisons/p82-creed-profile.png` (`1916×1046`).
- TypeScript & Vite build clean; `0` console errors; `5` WebGL contexts unchanged.
