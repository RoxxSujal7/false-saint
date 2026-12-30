# Phase 8.6 — Turn `SC-46` True 3D-Extruded Orbital Ring Implementation

Replaced Phase 8.5's 10 concentric `CylinderGeometry` alpha-cutout shells in `src/visuals/crossGeometry.ts` with **genuine 3D-extruded beveled vector glyph geometry**, shared across `CrossStage` (`#turn`), `SaintStage` (`#foot` `SC-45`), and `MarkStage` (`#spread`).

## Technical Architecture
- **Sequence (`360°`):** `FALSE ✦ SAINT ✦ FALSE ✦ SAINT ✦` (`20` letters + `4` stars = `24` independent `THREE.ExtrudeGeometry` glyphs).
- **Dimensions:** `radius = 1.48`, `capH = 0.28`, `depth = 0.048`, `bevelEnabled: true`, `bevelThickness: 0.007`, `bevelSize: 0.005`, `bevelSegments: 2`, `curveSegments: 8`, polygon subdivision `maxStep = 0.085` so straight bars (`E`, `F`, `T`, `L`, `N`, `A`) curve smoothly around the cylinder arc.
- **Cylindrical Warp & Analytical Normals:** `bendGlyphOntoCylinder()` maps `(lx, ly, lz)` onto `(r*sin(theta), ly, r*cos(theta))` and analytically rotates normals via `(cosT, 0, -sinT)` / `(0, 1, 0)` / `(sinT, 0, cosT)` — preserving razor-sharp bevel reflections without `computeVertexNormals()` smoothing loss.
- **Single-Mesh Merge (`threejs-geometry` / `threejs-performance`):** Merged all 24 extruded glyphs into **ONE `BufferGeometry`** with 2 material groups (`[frontMat, sideMat]`), eliminating runtime `CanvasTexture`, `document.fonts.ready` races, and `alphaTest` fringe artifacts while cutting per-frame draw calls from `10` shells to **`2` material groups**.
- **Materials:**
  - `frontMat` (group `0`): `MeshPhysicalMaterial`, `color: 0xe61c3a`, `emissive: 0x3b040e`, `emissiveIntensity: 0.48`, `metalness: 0.96`, `roughness: 0.18`, `clearcoat: 0.92`, `clearcoatRoughness: 0.08`, `envMapIntensity: 3.1`.
  - `sideMat` (group `1`): `MeshPhysicalMaterial`, `color: 0x9c0a20`, `emissive: 0x240208`, `emissiveIntensity: 0.40`, `metalness: 0.94`, `roughness: 0.24`, `clearcoat: 0.65`, `clearcoatRoughness: 0.14`, `envMapIntensity: 2.45`.
  - Front studio PMREM softbox wrap brightened (`0x3b404c → 0x9aa2b4`) in `createCrossEnvironment()`.
- **Exact Crossbar Hub Alignment (Fixes P8.5 Vertical Offset):**
  - Cross `HUB_Y = 18.6 * 0.042 = +0.781` after `geo.center()`.
  - `CrossStage` (`#turn`): `ringGroup.position.y = 0.80`, `scale: 1.06`, `rotation: (0.14, 0, -0.05)`.
  - `MarkStage` (`#spread`): `ringGroup.position.y = 0.62`, `scale: 0.92`, `rotation: (0.16, 0, -0.10)`.
- **Exported APIs Preserved:** `createOrbitalRing()`, `setOrbitalRingOpacity()` (switches `transparent` off when `opacity >= 0.995` for clean depth sorting), `setOrbitalRingClipping()` (updates both `[frontMat, sideMat]`).

## Objective Comparison (`1916×1046`, Turn `sectionProgress = 0.56` vs Live `live_turn_62.png`)
| Metric | P8.5 Shells (Crop) | **P8.6 Extruded (Crop)** | **Δ** | Full `#turn` Frame |
|---|---:|---:|---:|---:|
| **`MAE`** | `29.64` | **`24.12`** | **`-5.52 (-18.6%)`** | `22.22` |
| **`PixSim`** | `88.38%` | **`90.54%`** | **`+2.16 pp`** | `91.29%` |
| **`SSIM`** | `35.08%` | **`50.55%`** | **`+15.47 pp`** | `51.70%` |
| **`ColorHist`** | `38.48%` | **`64.42%`** | **`+25.94 pp`** | `85.74%` |

Evidence: `docs/phase-8.6/comparisons/p86_turn_ring_compare.jpg`, `p86-local-turn-settled-tp56.png`, `p86-local-turn-oblique-tp56.png`, `p86-local-mark-crop.png`.
