# Phase 4 — Metallic Cross Geometry Report (`FS-002`)

- **Shared Module:** `src/visuals/crossGeometry.ts` (`buildFacetedCrossGeometry()`)
- **Consumers:** `src/visuals/crossStage.ts` (`#turn`) and `src/visuals/markStage.ts` (`THE MARK`) — single source of truth, zero duplicate geometry code.

## 1. Root Causes Fixed
1. **Coarse 16-point polygon → Exact 106-point `CROSS_PATH` contour:** Parsed directly from `src/data/festival.ts` (signed area `-1279.22` CW reversed during triangle emission to outward CCW winding).
2. **Self-intersecting `ExtrudeGeometry` bevels eliminated:** Previous `bevelSize = 0.095` exceeded half-waist width `0.0576`. Replaced with custom non-indexed `BufferGeometry` where every contour vertex maps cleanly to its own blade ridge (`hub = (0, 18.6)`):
   - Top arm (`idx >= 94 || idx <= 12`): vertical spine ridge `(0, y, 0.56 → 0.14)`
   - Right arm (`idx ∈ [12..36]`): horizontal spine ridge `(x, 18.6, 0.56 → 0.14)`
   - Bottom dagger (`idx ∈ [36..70]`): vertical spine ridge `(0, y, 0.56 → 0.12)`
   - Left arm (`idx ∈ [70..94]`): horizontal spine ridge `(x, 18.6, 0.56 → 0.14)`
3. **Planar `[0..1] × [0..1]` UVs:** Completely eliminates the red-to-black checkerboard UV tiling seam observed in Phase 1 (`local-06-turn.png`).
4. **Sharp machined chamfer bevels + smooth blade normals:**
   - Outer vertical steel rim wall (`rimZ = 0.085`) catches blazing crimson side/back rim light.
   - Outer chamfer band (`bevelInset = 0.86`, steepness `1.38`) catches razor-sharp silver-white specular edge glints.
   - Inner blade facets use analytical per-`(arm, side)` normals (steepness `0.56`), completely eliminating the diagonal zebra-striped triangulation observed in v1 (`p4-turn-mid.png` → fixed in `p4-v2-turn-mid.png` & `p4-v2-mark-closeup.png`).
   - Inner waist notch closure caps use neutral front/back normals `[0, 0, ±1]`.

## 2. Bundle Impact
Removing `ExtrudeGeometry` path triangulation overhead reduced the minified JS chunk from `592.69 kB` (Phase 3) to **`580.30 kB`** (`-12.39 kB`).

## 3. Observed Minor Detail
- At `390 × 844` (`p4-resp-390-turn-v2.png`), a narrow specular mirror-angle reflection line appears crisply along the left-lower concave gothic bevel edge (`(-1.1, 17.3) → (-9.8, 4.0)`) under the directional key/sweep light. It stops cleanly at the blade corner and represents real chamfer geometry catching the key strip.
