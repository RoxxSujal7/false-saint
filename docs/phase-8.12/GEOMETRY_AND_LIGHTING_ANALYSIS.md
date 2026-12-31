# Phase 8.12 — Geometry & Lighting Analysis

## Safe `onBeforeCompile` Rim Shader (`src/visuals/saintStage.ts`)
- Built directly on existing `MeshStandardMaterial` (`frontMat`, Three.js `0.172.0`) — **never** replaced with raw `ShaderMaterial`, preserving `alphaMap: dissolveTex`, `bumpMap`, `emissiveMap`, `alphaTest: 0.08`, PBR lights, `FogExp2`, `ACESFilmicToneMapping`.
- Sampled **`vMapUv`** (guaranteed under `USE_MAP`), **not** `vUv`.
- Explicit `customProgramCacheKey = () => 'saint-front-rim-v1'`.
- Closure captures only instance-owned `creedMixUniform = { value: 0 }` (reset in `clearSceneRefs()` and `renderFooterCross()`).
- `@code-reviewer` caught and we fixed:
  - `rawTex = texture2D(map, vMapUv).rgb` inside `#ifdef USE_MAP` (prevents `frontMat.color` tint-premultiplication collapse of `detailMod`).
  - `pow(max(1.0 - ndv, 1e-4), 4.6)` (prevents GLSL `pow(0, y)` `NaN` on camera-facing normals).
  - `(1 - lineupEnter)` gating on `creedLift` and `coolFillLight`.

## Complete Isolation Verified
- **Hero (`easedShift = 0`):** `creedMixUniform = 0`, full Hero chiaroscuro, clean `streakMat` (`uReduced`-gated).
- **Creed (`easedShift = 1`):** `ambientLight` & `coolFillLight` dimmed, `rimLight` tucked behind (`z = -1.15`), `frontMat.color → 0x460712`, crimson Fresnel edge rim active (attenuated `0.15×` on mobile).
- **Lineup (`lineupEnter = 1`):** `creedLift` returns to `0`, `coolFillLight` recovers, `frontMat.color` blends toward `0x7c1428` (`desktop_lineup_full` improved `SSIM 76.39% → 83.44%`).
- **Footer Cross (`renderFooterCross()`):** Resets `ambientLight = 0.14`, `coolFillLight = 0.14`, `rimLight.position = (2.5, 1.4, 1.8)`, `creedMixUniform = 0` — zero bleed verified visually in `after_desktop_footer.png`.
