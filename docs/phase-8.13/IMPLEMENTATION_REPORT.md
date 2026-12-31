# Phase 8.13 — Implementation Report

## Exactly `1` Tracked Source File Modified: `src/styles/main.css`
Zero JavaScript, TypeScript, shader, WebGL, HTML, or dependency edits!

1. **`.sec-hd-wide` / `#nights2 .sec-hd-wide` / `.spread-hd` / `.lead-copy`:** Matched exact Live `918px` width (`723.6px` on `.spread-hd`), `54px / 700 / 1.02 / -0.045em / var(--g2)` (`#8f8f8f`, `6.49:1` contrast); loosened `letter-spacing: -0.03em` on `<=1023px`/`<=760px`. Eliminated Timetable 4-line orphan `"night."`!
2. **`#lineup .sec-title`:** Desktop `clamp(36px, 4.4vw, 54px) / 1.02 / -0.045em`; added explicit `#lineup .sec-title` rules inside `<=1023px` (`39px`) & `<=760px` (`33px`) fixing the prior specificity trap!
3. **`.day-tab`:** Desktop `19px / 1.36 / -0.03em / 11px 20px` (`48px` height exact!); mobile `<=760px` `16px / 11px 16px / min-height: 44px` (fits `360px` at `270px` total width!).
4. **`.slot-spray`:** Removed contradictory `max-width: 100%` and set `width: calc(100% + 36px)` for symmetric `-18px/+18px` overhang (`slotSprayW: 892px` vs `slotLiW: 856px`).
5. **`.turn-left` / `.turn-head`:** Exact Live `464.4px` / `54px / 1.02 / -0.045em`; tablet/mobile loosened to `-0.035em`.
6. **`.faq-q` / `.faq-q i`:** Verified Live's inner `<span>` & `<i>+</i>` are **`26px / 26.52px (1.02)`** (avoiding a `17px` regression!); updated to `clamp(20px, 1.45vw, 26px) / 1.02 / 9px 0 / min-height: 52px` with `i: 26px / 1.02`.

*(Zero changes to `src/main.ts`, `src/visuals/saintStage.ts`, `index.html`, or `package.json`.)*
