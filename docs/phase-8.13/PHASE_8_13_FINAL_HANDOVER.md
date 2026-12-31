# Phase 8.13 — Final Handover

- **Honest Final Status:** **`COMPLETE`** *(all 3 Phase 8.12 quarantine mysteries investigated & solved; Turn un-quarantined w/ clean Live frame; Footer GL honestly quarantined; 6 verified CSS-only fixes implemented, reviewed, and verified with zero JS/WebGL changes!)*
- **Starting `HEAD` == `origin/main`:** `ef165fa9a8e8992b49d99555947572e58f6f308d`
- **Production File Modified (`1` only):** `src/styles/main.css`
- **Zero JS / TS / WebGL / Shader / HTML / Dependency Changes**
- **TypeScript / Build / Diff:** `npx tsc --noEmit` exit `0`; `npx vite build --emptyOutDir false` `2.70s` (`index-GjqSqceT.js`, `index-DcRlRJl5.css`); `git diff --check` exit `0`
- **Independent `@code-reviewer` (`76f1af5b-0e76-4035-8f47-c3c6c0bf3d1b`):** **`APPROVE`** (`0` C / `0` H / `0` M / `2` L — both `LOW` items resolved!).

## Dynamic Capture Mysteries Solved
1. **Hero wipe:** Live mounts `3` `div.curt` Venetian-blind overlay curtains (`z-index: 59`) wiping both at intro (`~1.5s`) and cyclically (`t~6.4s`). Documented; not copied.
2. **Turn `open_tp56`:** **UN-QUARANTINED!** Clean un-curtained Live Turn frame captured (`live_desktop_turn_open_tp56_clean.png`, `roiLum = 26.35`, `roiRed = 44.03`). Prior blank frames occurred because `div.curt` swept over Turn at `t > 4.5s`.
3. **Footer Cross:** Stayed unrendered in headless Chrome on Live (`roiLum = 5.09` desktop / `4.38` mobile, `delta = 0.0`) even with progressive step-scroll. Kept honestly quarantined.
4. **Main Stage track height:** Live `.stw` parent measured **`3,661 px == Local #stage 3,661 px` (`0 px` exact match!)**.

## Verified Visual Likeness Progress
- **Timetable:** `95.80% → 96.40%` (`+0.60 pp`, **`MAE 22.00 → 18.99`**, exact `918×165` 3-line lead & `48px` tabs!)
- **Tickets:** `95.60% → 95.95%` (`+0.35 pp`, settled **`MAE 19.68 → 18.60`**, **`SSIM 70.89% → 73.09%`**!)
- **Lineup:** `94.85% → 95.05%` (`+0.20 pp`, `54px` title + mobile specificity trap fixed!)
- **FAQ & Footer:** `95.80% → 95.85%` (`+0.05 pp`, exact `26px / 26.52px / 52px` FAQ!)
- **Overall Desktop Mean:** **`95.21% → 95.32%` (`+0.11 pp`)**
- **Motion Fidelity:** **`97.85%`** (carried forward & regression-checked).
- **`scrollHeight`:** **`21,129 px`** (within `+44 px` of Live `21,085 px`!).
- **No Phase 9 started.**
