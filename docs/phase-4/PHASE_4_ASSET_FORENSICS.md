# Phase 4 — Cross Asset Forensics Report

## 1. Public Asset Verification (`https://falsesaint.space/assets/img/`)

| Asset | HTTP Status | Format / Dimensions | Size | Action Taken |
|---|---:|---|---:|---|
| `stage_cross-b5ca59.webp` | `200 OK` | `image/webp`, `2560 × 896`, RGB | `83,308` bytes | Legitimately downloaded and stored locally at `public/assets/img/stage_cross-b5ca59.webp` (commit `cb954fb`). Zero runtime hotlinks. |
| `mc-e5e40a.webp` | `200 OK` | `image/webp` | `21,884` bytes | Already present locally at `public/assets/img/mc-e5e40a.webp`. Retained as WebGL context-loss/fallback image for both `#turn` and `#markStage`. |

## 2. Visual Forensics of `stage_cross-b5ca59.webp`
- Confirmed to be an **`8 × 2` (`16-frame`) spritesheet** (`320 × 448` px per frame) of the real dark-gunmetal beveled gothic cross rotating from approximately `-28°` to `+18°` while a cool silver-white specular key sweeps across its diamond-faceted blades with crimson back-bevel rim bounce.
- Used directly as our ground-truth reference for geometry topology, chamfer proportions, blade ridge height, dark brushed steel albedo, and crimson rim lighting angle.

## 3. Out-of-Scope Asset Status
- `stage_face-085e9b.webp` (Main Stage closed-eyes face, Phase 3 `FS-001`) remains outside Phase 4 scope and unchanged.
