# Phase 8.14 — Turn Cross Material Fidelity Report

## Isolated Turn-Only Scalar Obsidian-Gloss Tuning (`src/visuals/crossStage.ts`)
Because `createGunmetalCrossMaterial()` is shared by **3** stages (`crossStage.ts`, `markStage.ts`, `saintStage.ts` Footer Cross), we kept `crossGeometry.ts`, `markStage.ts`, and `saintStage.ts` **100% untouched** and applied scalar overrides strictly inside `CrossStage`:
- `crossMat.color.setHex(0x8c929c)` *(was `0xd2d6de`)*
- `crossMat.roughness = crossMat.roughnessMap ? 0.68 : 0.22` *(was `0.92`; defensive guard per `@code-reviewer` LOW!)*
- `crossMat.clearcoat = 0.72` *(was `0.34`)*
- `crossMat.clearcoatRoughness = 0.10` *(was `0.22`)*
- `crossMat.envMapIntensity = 2.4` *(was `2.15`)*

## Measured Crop Comparison (`660,120 → 1260,760`, `crop_turn_live.png` vs `crop_turn_p813.png` vs `crop_turn_p814.png`)
- **MAE:** `30.96 → 30.56` (**`-0.40`**)
- **SSIM:** `46.26% → 46.81%` (**`+0.55 pp`**)
- **Visual inspection:** Upper blades shift from lighter brushed grey toward Live's darker obsidian-black glossy sheen while keeping bevel specular edges and extruded crimson glyphs crisp.
- **Zero blast radius:** `after_desktop_mark_card.png` (`THE MARK`) and `after_desktop_footer_settled.png` (`#foot` Cross) visually confirmed untouched!
