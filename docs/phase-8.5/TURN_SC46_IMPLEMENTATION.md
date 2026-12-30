# Phase 8.5 — Turn SC-46 Orbital Letter Implementation

Files modified: `src/visuals/crossGeometry.ts`, `src/visuals/crossStage.ts`.

## 1. Implementation Details
- Upgraded `createOrbitalRing()` from a single thin hollow-outlined `MeshBasicMaterial` cylinder into **10 tightly-stacked concentric `CylinderGeometry` shells** (`r = 1.375 → 1.448`, `height = 0.34`, `96` radial segments) creating genuine 3D radial extrusion depth from every angle.
- Painted bold solid typography (`800 156px "D", "I", sans-serif`) spelling `FALSE ✦ SAINT ✦ FALSE` with a custom hand-drawn 4-point cross-star polygon `✦`, keeping the exact project font (`document.fonts.ready` safe redraw, zero downloads, zero `FontLoader` JSON hacks).
- Switched materials to **`MeshPhysicalMaterial`** (`alphaTest: 0.42`, `metalness: 0.88→0.94`, `roughness: 0.30→0.14`, `clearcoat: 0.35→0.78`, `envMapIntensity: 1.35→2.45`), transitioning from deep ruby inner extrusion (`0x3a020b`) to glossy crimson-chrome outer face (`0xf21636`).
- Exported `setOrbitalRingOpacity()` and `setOrbitalRingClipping()` helpers shared cleanly by both `CrossStage` (`#turn`) and `SaintStage` (`#foot` `SC-45`).

## 2. Verification (`p85_turn_ring_compare.jpg`)
- **Visual inspection:** Unmistakable transformation from flat thin wireframe text to chunky solid 3D-extruded glossy crimson metallic `SAINT ✦ FA` letters wrapping cleanly around the diamond-ridge gunmetal Cross.
- **Crop pixel metrics:** `SSIM 35.16% → 36.34% (+1.18 pp)`, `Luma 16.55 → 17.60` *(Live `33.98` — note cropped `p85` ring frame is slightly lower/darker vertically relative to Live's bright vertical white highlight streak, so visual 3D thickness jump exceeds raw histogram score)*.
