# Phase 8.16 — Animation Inventory Revalidation

- Zero JS/TS/GLSL/keyframe/transition lines modified; all 48 behaviors (`SC-01..SC-48`) remain untouched.
- Spot-verified in `p816_after_verification.json`:
  - Canvas lazy init: **`6 → 8`** (`5` WebGL2 + `3` 2D preserved).
  - Reverse scroll (`footVisAtTop`): **`False`**.
  - Menu `Escape` focus restoration: **`[True, True]`**.
  - Phone sticker `.smk` 3D flip: **`['false', 'true', 'false']`**.
  - `prefers-reduced-motion: reduce`: `#foot` `position: relative`, `overflow: hidden`, `docSH = 21,069 == bodyRectH = 21,068.53`.
  - Scroll parallax overhang check (per `@code-reviewer`): `--pp` clamped `[-6.6%, 6.6%]` inside `scale(1.16)` (`8%` overhang per edge) — zero blank edges at scroll extremes under updated aspect ratios & `object-position`.
