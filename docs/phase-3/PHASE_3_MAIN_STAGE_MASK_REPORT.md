# Phase 3 — Main-Stage Mask Pipeline Report (`FS-001`)

- **Issue:** `FS-001` — Main-stage mask pipeline and closed-eye stone face projection
- **Commit:** `5df66622edcdc23cdf9be8315d9d1e9efe3205a9`
- **Primary File Modified:** `src/visuals/stageFilm.ts`
- **Final Status:** **`PARTIAL`** (Mask pipeline, occlusion, beam compositing, LED seams, and domain-warped smoke are completely fixed; exact closed-eyes source texture `stage_face-085e9b.webp` is absent from the local repository and cannot be fetched externally or synthesized under Phase 3 rules.)

## 1. Asset Forensics & Channel Mapping

All assets under `public/assets/img/` were physically inspected before modifying `src/visuals/stageFilm.ts`:

| Asset File | Dimensions | Format / Channels | Aspect | Role in Pipeline |
|---|---|---|---|---|
| `hall_base4-fc3708.webp` | `2400 × 1339` | RGB | `1.7924` | Base Nave hall photograph behind `#stageCanvas` |
| `hall_base4-7e7593.webp` | `1400 × 781` | RGB | `1.7926` | Responsive smaller variant (not loaded in shader) |
| `hall_base4-08b3e4.webp` | `520 × 290` | RGB | `1.7931` | Menu hover preview thumbnail |
| `hall_m6-2d3192.webp` | `760 × 455` | RGBA (`alpha=[0,254]`, `mean=204.9`) | `1.6703` | LED screen interior alpha mask (`uM6`) |
| `hall_mask-51fe19.webp` | `547 × 327` | RGBA (`rgb=[255,255]`, `alpha=[0,255]`, `mean=237.9`) | `1.6728` | Bottom crowd / DJ occlusion alpha mask (`uMask`) |
| `hall_bm6-d95538.webp` | `760 × 455` | RGB | `1.6703` | Additive white moving-head laser beams on black (`uBm6`) |
| `hall_fr6-4d4f87.webp` | `1134 × 680` | RGBA (`alpha=[0,255]`, `mean=9.6`) | `1.6676` | Foreground cutout: 4 hanging fixtures, cables, DJ silhouette, crowd hands (`uFr6`) |
| `ph_wall3-935094.webp` | `896 × 1200` | RGB | `0.7467` | Local sculpted marble face fallback (`uWall`) |
| `st_front-405d16.webp` | `900 × 1088` | RGBA | `0.8272` | Secondary late-scroll cross-blend winged Saint bust (`uSaint`) |

### Missing Live-Reference Assets (Documented Honestly)
- `stage_face-085e9b.webp` (cracked-stone closed-eyes face on live `https://falsesaint.space/`) — **NOT present on disk** in this workspace.
- `stage_cross-b5ca59.webp` — **NOT present on disk** in this workspace.
- Per Phase 3 rules, no external downloads or image generation tools were used.

## 2. Sub-Pixel Mask Alignment

Linear least-squares alignment of the 4 hanging moving-head fixtures and DJ head in `hall_fr6-4d4f87.webp` against `hall_base4-fc3708.webp` produced:
- `boxMin = vec2(0.2955, 0.2854)` (bottom-up WebGL UV)
- `boxMax = vec2(0.7069, 0.7261)`
- Fixture/DJ registration residual: **`<= 0.8 px`** across the 2400×1339 base photograph.

## 3. Shader Pipeline Changes (`src/visuals/stageFilm.ts`)

1. **Exact compositing order (premultiplied alpha):**
   - `screenMask = clamp(m6 * mk, 0.0, 1.0)` isolates the LED wall behind crowd/DJ occlusion.
   - 2-stage domain-warped crimson smoke drifts smoothly in deep shadow regions (`uTime * 0.055 + uProgress * 0.30`).
   - Physical LED cabinet seams (`12 × 7` grid, `mix(0.84, 1.0, seamX * seamY)`) and fine pixel pitch (`sin(sUv.x * 420.0) * sin(sUv.y * 252.0)`).
   - Additive cool-white laser beams (`uBm6`, `beamLum * 1.15`).
   - Un-tinted foreground fixtures, cables, DJ silhouette, and raised crowd hands (`uFr6`) composited cleanly on top.
2. **Marble face UV crop (`ph_wall3-935094.webp`):**
   - Measured sculpted face bounds: `x=[0.34..0.68]`, `gl_v=[0.37..0.61]`.
   - Centered at `(0.505, 0.488)` with aspect-matched span `(0.44, 0.215)`, clamped to `[0.24..0.78] × [0.355..0.605]` to eliminate the top dark bar and lower DJ booth contamination.
   - Tonal curve softened (`pow(clamp(baseLum, 0.0, 1.0), 1.08)`) after correcting the harsh early crop/blue-channel subtraction seen in `p3-m1-stage-early.png`.
3. **WebGL Lifecycle:**
   - All 6 owned textures (`wallTex`, `saintTex`, `m6Tex`, `fr6Tex`, `bm6Tex`, `maskTex`) tracked in `ownedTextures` and disposed in `disposeSceneResources()`.
   - Added `webglcontextrestored` handler to cleanly re-initialize after context loss.

## 4. Visual Evidence
- Reference: [ref-06-stage.png](../phase-1/screenshots/ref/ref-06-stage.png)
- Local before (Phase 1): [local-08-stage.png](../phase-1/screenshots/local/local-08-stage.png)
- Early iteration (narrow crop fixed): [p3-m1-stage-early.png](screenshots/p3-m1-stage-early.png)
- Mid iteration: [p3-m1-stage-mid.png](screenshots/p3-m1-stage-mid.png)
- Final desktop capture: [p3-m1-stage-v3.png](screenshots/p3-m1-stage-v3.png)
- Settled responsive captures: [p3-resp-1440-stage.png](screenshots/p3-resp-1440-stage.png), [p3-resp-768-stage.png](screenshots/p3-resp-768-stage.png), [p3-resp-390-stage.png](screenshots/p3-resp-390-stage.png)

## 5. Remaining Limitation
Once the original `stage_face-085e9b.webp` asset is legitimately supplied into `public/assets/img/`, swapping `wallTex` in `src/visuals/stageFilm.ts` and adjusting its UV crop completes full closed-eye parity (`FS-001` → `FIXED`).
