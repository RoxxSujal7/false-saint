# Phase 8.4 — Hero Residual Forensics (H1–H5)

Measured on native `1916×1046` settled Hero screenshots (`p83-live-hero-settled.png` vs `p83-local-after-hero.png`, saved in `docs/phase-8.4/comparisons/p84_hero_residual_forensics.json`).

## 1. Regional RGB & Luminance Residuals (Before P8.4 Edits)
| Region | Box (`x1,y1,x2,y2`) | Live RGB (Luma) | P8.3 Local RGB (Luma) | Δ RGB | Δ Luma | Root Cause |
|---|---|---:|---:|---:|---:|---|
| `top_right_bg` | `1400,80,1916,360` | `[63.6, 18.6, 36.0]` (`34.04`) | `[34.2, 6.0, 16.7]` (`15.69`) | `[-29.4, -12.6, -19.3]` | **`-18.35`** | Missing diagonal rose-magenta ambient glow |
| `lower_right_bg` | `1350,680,1916,920` | `[35.6, 13.3, 23.2]` (`21.10`) | `[17.2, 2.1, 8.6]` (`7.37`) | `[-18.4, -11.2, -14.6]` | **`-13.73`** | Missing lower-right ambient spill |
| `crown_forehead` | `880,230,1220,460` | `[115.9, 25.0, 39.2]` (`53.82`) | `[103.4, 5.4, 17.1]` (`36.04`) | `[-12.5, -19.6, -22.1]` | **`-17.78`** | Insufficient cool rose-white crown specular |
| `face_shadow_left` | `830,440,1040,680` | `[13.6, 2.1, 2.6]` (`5.64`) | `[33.7, 0.6, 5.3]` (`11.01`) | `[+20.1, -1.5, +2.7]` | **`+5.37`** | Left shadow cheek 2.5× too bright red |
| `face_lit_right` | `1040,440,1220,680` | `[53.4, 10.2, 16.4]` (`23.80`) | `[133.9, 2.2, 15.9]` (`43.09`) | `[+80.5, -8.0, -0.5]` | **`+19.29`** | Right key light over-saturating right cheek |
| `left_shoulder` | `520,720,820,930` | `[57.2, 18.8, 24.8]` (`30.94`) | `[17.2, 1.6, 7.5]` (`6.93`) | `[-40.0, -17.2, -17.3]` | **`-24.01`** | Missing rose-white rim highlight on viewer-left collarbone |
| `right_shoulder` | `1050,720,1260,960` | `[87.6, 26.3, 43.3]` (`46.61`) | `[145.9, 17.1, 32.1]` (`57.30`) | `[+58.3, -9.2, -11.2]` | **`+10.69`** | Right shoulder over-lit red |
| `pray_louder_box` | `760,720,1120,920` | `[73.1, 36.0, 41.7]` (`47.72`) | `[55.0, 11.5, 15.2]` (`24.93`) | `[-18.1, -24.5, -26.5]` | **`-22.79`** | Chest glow slightly low & dim |

## 2. Geometry, Silhouette & Wordmark Bounding Boxes
- **`False` white-pixel bbox:** Live `x: 59..661, y: 384..651 (w=603, h=268)` vs Local P8.3 `x: 39..646, y: 355..638 (w=608, h=284)` — Local sat `~20px` too left and `~21px` too high.
- **Saint crimson centroid:** Live `cy: 372.4` vs Local P8.3 `cy: 517.6` (`+145px` lower locally; Live left wing sweeps higher past `y=0`).
- **Halftone (`H4`):** Verified strictly **behind `S` and `a` of `Saint`** on Live (finer & tighter than P8.3's wider grid).
- **Overall baseline (P8.3 vs P8.3-captured Live):** `MAE 30.44`, `PixSim 88.06%`, `SSIM 52.28%`, `ColorHist 86.47%`, `Edge IoU exact 4.83%`, `Edge F1 ±2px 32.16%`.
- **Proprietary Mesh Limit (`H2`):** Live uses a real 3D winged bust rotated ~30° (left wing occludes tip of `e` in `False`); local remains an honest procedural 2.5D heightfield approximation using `st_front-405d16.webp`.
