# Phase 6 — Turn Transition Report (`VF-015`)

- **Commit:** `46f0f7b` (`fix(turn): add deterministic scroll-driven Saint-to-Cross morph handoff (VF-015)`)
- **File Modified:** `src/visuals/crossStage.ts` (`+127 / -17` lines, zero new WebGL contexts or dependencies)
- **Status:** **FIXED**

## Implementation Summary
- Enabled `renderer.localClippingEnabled = true` on the existing `CrossStage` renderer with one horizontal world-space clipping plane (`normal (0, 1, 0), constant = -seamY`) attached to `crossMat` and `ringMat`.
- Mounted existing local `./assets/img/st_front-405d16.webp` on a `ShaderMaterial` plane (`saintPlane`) rendered strictly below `uSeamY` (`+2.55 → -2.55` across `tp ∈ [0.16, 0.50]`) in deep chiaroscuro crimson with deterministic row-indexed horizontal slice displacement near the cut seam.
- Synced `glitchPlane` directly to `seamY` so the additive pink-white/crimson horizontal slice wave rides down the morph boundary and dissolves at `tp ≥ 0.50`.
- Preserved `FALSE SAINT` orbital ring (`y = 0.24`), pointer drag, `touch-action: pan-y`, and full disposal in `disposeSceneResources()`.
- Under `prefers-reduced-motion: reduce`, `uSliceAmp = 0` and `uBurst = 0`, producing a calm scroll-driven wipe.

## Intermediate State & Reversal Verification
| State | Scroll `tp` | Local Screenshot | Ref Keyframe | `PixSim` | `ColorHist` |
|---|---:|---|---|---:|---:|
| Saint in aperture | `0.22` | `screenshots/p6-turn-02-aperture.png` | `15_turn_saint_47s_f1410.jpg` | `91.4%` | `97.0%` |
| Mid slice-glitch morph | `0.34` | `screenshots/p6-turn-03-mid.png` | `16_turn_morph_slice_48s_f1440.jpg` | `88.0%` | `93.1%` |
| Cross emerging + Saint base | `0.43` | `screenshots/p6-turn-04-emerging.png` | `17_turn_cross_form_49s_f1470.jpg` | `89.0%` | `93.3%` |
| Settled Cross + orbital ring | `0.58` | `screenshots/p6-turn-05-settled.png` | `18_turn_cross_sharp_50s_f1500.jpg` | `89.8%` | `93.7%` |
| Reverse scroll (`0.58 → 0.34`) | `0.34` | `screenshots/p6-turn-06-reverse.png` | — | Matches `p6-turn-03-mid.png` identically | — |
