# Screenshot Normalisation Report

## 1. Forensic Finding — Exact MP4 Browser Chrome Boundary

Measured pixel RGB row means across `f0300_10s.jpg` (`1916 × 1046`, DPR `1`):

- `y = 44..46`: Brave toolbar grey `(54, 56, 55)` / mean `[48.1..52.8]`
- `y = 47`: 1px anti-aliased bottom toolbar border `[48.6, 43.4, 47.0]`
- **`y = 48`: TRUE webpage content start** — corner `(2, 2, 2)`, row mean `[23.6, 5.7, 14.0]`

**Finding:** Prior comparison scripts assumed `crop((0, 68, 1916, 1046))`, which inadvertently clipped **`20px` of actual top webpage header/Hero content**. The verified content rectangle is **`(0, 48, 1916, 1046)` → `1916 × 998`** (no stretching; aspect-safe letterboxing preserves true proportions).

## 2. Historical vs Normalized Metrics (`comparisons/normalized_metrics.json`)

| Pair | MP4 Normalized (`y=48..1046`) `PixSim / SSIM / ColorHist` | Legacy (`y=68`) `PixSim / SSIM / ColorHist` | Live (aspect-safe) `PixSim / SSIM / ColorHist` | `imgdiff` Layout vs MP4 (`y=48`) |
|---|---|---|---|---:|
| `hero_settled_1916` | `87.6% / 44.6% / 93.6%` | `87.8% / 47.0% / 93.3%` | `86.3% / 40.7% / 93.9%` | **`50.7%`** |
| `hero_mid_write_1916` | `89.1% / 50.7% / 94.3%` | `89.4% / 54.4% / 94.0%` | `86.3% / 40.0% / 94.3%` | **`52.4%`** |
| `hero_1440` | `89.9% / 60.3% / 91.9%` | `90.2% / 63.1% / 91.6%` | `89.0% / 59.7% / 95.0%` | **`45.3%`** |
| `turn_mid_1916` | `90.0% / 10.7% / 86.2%` | `90.3% / 16.7% / 86.2%` | `91.1% / 26.9% / 85.3%` | **`30.0%`** |

*(Historical metrics in `docs/phase-7/` and `docs/animation-forensics/` are preserved untouched for auditability. `/replica-diff` `imgdiff.py --mode layout` ignores color and is reported strictly as supplementary layout evidence.)*
