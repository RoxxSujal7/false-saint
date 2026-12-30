# Phase 8.5 — Turn SC-46 Orbital Letter Forensics

Direct comparison of native-resolution crops: `p85-live-turn-ring-crop.png` vs `p85-local-turn-ring-crop.png`.

| Property | Live Reference (`p85-live-turn-ring-crop.png`) | Local P8.4 (`p85-local-turn-ring-crop.png`) |
|---|---|---|
| Letter style | **Solid, chunky, 3D-extruded bold uppercase** (`S A I N T  ✦  F A L S E  ✦`) | Thin hollow outlined text (`FALSE SAINT FALSE SAINT`) |
| Spacers | Signature **4-point cross-star glyph `✦`** between words | Plain whitespace |
| Depth / Extrusion | Visible glossy radial/thick side walls catching dark ruby & bright specular streaks | Single flat zero-thickness cylinder sheet |
| Material | High-metalness **crimson-chrome** reflecting white/red studio strips | Unlit `MeshBasicMaterial` (`opacity: 0.86`) |

## Chosen Implementation (Compatible with Three.js `0.172.0` & Local Fonts)
- No `FontLoader` / WOFF2-to-JSON conversion hacks and zero downloaded fonts or generic Three.js fonts.
- Painted crisp **`800 156px "D", "I", sans-serif`** solid glyphs + hand-drawn 4-point cross-star polygon `✦` onto a `2048×256` alpha cutout texture (`document.fonts.ready` safe redraw).
- Built **10 tightly-stacked concentric `CylinderGeometry` shells** (`r = 1.375 → 1.448`, `height = 0.34`, `96` radial segments) with **`MeshPhysicalMaterial` (`alphaTest: 0.42`, `metalness: 0.88–0.94`, `roughness: 0.30→0.14`, `clearcoat: 0.35→0.78`, `envMapIntensity: 1.35→2.45`)** shaded by the scene's existing `createCrossEnvironment()` studio PMREM.
- Shared cleanly between **`CrossStage` (`#turn`)** and **`SaintStage` (`#foot` `SC-45`)** via exported `setOrbitalRingOpacity()` / `setOrbitalRingClipping()` helpers.
