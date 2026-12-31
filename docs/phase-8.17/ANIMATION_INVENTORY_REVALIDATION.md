# Phase 8.17 — Animation Inventory Revalidation

- Zero JS/TS/GLSL edits; all 48 behaviors (`SC-01..SC-48`) remain intact.
- `ndg` and `prefers-reduced-motion` selectors updated from `>.sp-wall, >.sp-mark` to descendant `.sp-wall, .sp-mark` so desktop nudge works AND reduced-motion disables `.sp-wall` cleanly.
- Mobile horizontal swipe reveals offscreen cards instantly with matching `scale(1.16)` (no zoom pop) while keeping `phone3-313b81.webp` at `transform: none`.
- `.smk` 3D sticker flip verified cleanly unclipped inside mobile `.spread-strip` (`after_local_390_07_rule_flipped.png`).
