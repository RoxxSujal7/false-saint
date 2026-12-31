# Phase 8.16 — Spread Crop Comparison Report (`Live | Before | After`)

All four decoded figures measured directly against genuine headed System Chrome Live captures (resized cleanly for exact pixel comparison):

| Frame | Before MAE | After MAE | Δ MAE | Before SSIM | After SSIM | Δ SSIM | Triptych Evidence |
|---|---:|---:|---:|---:|---:|---:|---|
| **`sp-wall`** | `18.98` | **`17.88`** | **`-1.10`** | `63.14%` | **`66.96%`** | **`+3.82 pp`** | `triptych_sp-wall.png` |
| **`sp-booth`** | `33.34` | **`31.48`** | **`-1.86`** | `44.55%` | **`47.97%`** | **`+3.42 pp`** | `triptych_sp-booth.png` |
| **`sp-floor`** | `23.35` | **`21.93`** | **`-1.42`** | `66.20%` | **`69.71%`** | **`+3.51 pp`** | `triptych_sp-floor.png` |
| **`sp-hands`** | `50.70` | **`29.96`** | **`-20.74`** | `35.25%` | **`64.86%`** | **`+29.61 pp`** | `triptych_sp-hands.png` |

## Visual Inspection Summary (Answering `@egm-structural` Framing Check)
- **`sp-hands`:** Shifting `1.7/1 → 16/9` and `50% 50% → 50% 60%` desktop (`50% 42%` mobile) eliminated the huge empty top laser band and locked the white spotlight dot and raised hands onto Live's exact silhouette (**`+29.61 pp` SSIM**!). Mobile `after_local_mob_sp-hands.png` confirmed zero subject clipping.
- **`sp-floor`:** Tighter `4/5` + `50% 30%` lifted the 4 faces & raised cross wristband cleanly into Live's framing (`+3.51 pp` SSIM).
- **`sp-booth`:** Tighter `4/5` removed excess lower deck edge (`+3.42 pp` SSIM).
- **`sp-wall`:** Tighter `1.52/1` trimmed excess ceiling truss above the marble head (`+3.82 pp` SSIM); full face, DJ, and crowd hands preserved cleanly.
- **Note on Live mobile layout difference:** Live mobile uses a horizontal scroll strip (`grid = 343 × 516.64`, `1 / 1.3` cards), whereas Local intentionally retains a clean 1-column vertical stack (`margin-top: 0; gap: 36px;`).
