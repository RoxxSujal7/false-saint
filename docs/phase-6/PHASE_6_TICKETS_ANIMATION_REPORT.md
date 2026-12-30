# Phase 6 — Tickets Clockwise Chalk Arc Report

- **Commit:** `adb8952` (`feat(tickets): add deterministic clockwise scroll-driven chalk spray arc`)
- **Files Modified:** `src/visuals/sprayMarks.ts`, `src/main.ts`
- **Status:** **FIXED**

## Root Cause Caught & Fixed
- During implementation, `drawSprayOval(buffer, seed, false)` was called on an offscreen `<canvas>` not attached to the DOM, so `getBoundingClientRect()` returned `0×0` and fell back to `320×120`, squeezing the arc around only `SECOND`. Passing `explicitSize: { w, h, dpr }` ensured the buffer renders at the exact `446×206` DPR canvas dimensions encircling all of `SECOND RELEASE`.
- Mapped scroll progress directly against `tixSpray.getBoundingClientRect().top` (`vh * 0.88 → vh * 0.26` → `arcP ∈ [0, 1]`) so the sweeping top arc matches `33_tickets_mid_76s_f2285.jpg` right as the card enters view.

## Performance & Accessibility
- Offscreen spray texture is generated **once** (and on resize only), with `q = Math.round(p * 200) / 200` caching to avoid redundant draws.
- Under `prefers-reduced-motion: reduce`, renders statically at `arcP = 1.0`.

## Intermediate State & Reversal Verification
- Partial top arc (`arcP = 0.42`): `screenshots/p6-tix-fixed-01.png`
- Complete closed oval (`arcP = 1.06`): `screenshots/p6-tix-fixed-02-full.png` (`PixSim 91.2%`, `SSIM 55.7%`, `ColorHist 93.4%`, `Layout 50.2%`)
- Reverse scroll (`1.06 → 0.42`): `screenshots/p6-tix-fixed-03-rev.png` (pixel-identical to `p6-tix-fixed-01.png`)
