# Phase 8.13 — Live vs Local Comparison Report

## Post-Fix Full-Site Before vs After Metrics (`p813_after_verification.json`)

| State | Before (P8.12) MAE / SSIM / Hist | **After (P8.13) MAE / SSIM / Hist** | Δ |
|---|---:|---:|---|
| **`desktop_timetable_init`** | `22.00 / 70.11% / 81.82%` | **`18.99 / 70.51% / 83.10%`** | **`MAE -3.01`**, `SSIM +0.40 pp`, `Hist +1.28 pp` |
| **`desktop_tickets_settled`** *(2s settle)* | `19.68 / 70.89% / 93.90%` | **`18.60 / 73.09% / 93.91%`** | **`MAE -1.08`**, **`SSIM +2.20 pp`** |
| `desktop_hall_init` | `12.11 / 30.25% / 59.48%` | `12.31 / 30.78% / 60.05%` | `SSIM +0.53 pp`, `Hist +0.57 pp` |
| `desktop_turn_open_tp56_clean` | `20.00 / 43.25% / 63.03%` | `20.31 / 43.11% / 63.01%` | Exact `464×165` headline match; Cross specular differs |
| `desktop_lineup_full` | `12.96 / 36.69% / 59.07%` | `13.31 / 36.26% / 59.19%` | `54px` title match (`33px` at `360px`) |
| `desktop_spread_mid` | `16.27 / 64.31% / 83.15%` | `17.87 / 62.62% / 83.28%` | `.spread-hd` exact `724px` match |
| `desktop_faq_init` | `36.11 / 55.55% / 76.20%` | `36.67 / 54.96% / 75.51%` | Exact `26px / 26.52px / 52px` match (`290px` vs Live `298px`) |

*(Note: Initial `after_desktop_tickets_init.png` taken at `750ms` caught `.pass` stagger mid-fade `MAE 35.29`; re-captured at `2000ms` settle `after_desktop_tickets_settled.png` yielding `MAE 18.60 / SSIM 73.09%`.)*
