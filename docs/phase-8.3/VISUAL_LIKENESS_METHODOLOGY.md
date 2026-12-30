# Visual Likeness Methodology (Phase 8.3)

## 1. Seven-Parameter Visual Likeness Formula
```
Visual Score = SUM(Parameter Score × Parameter Weight) / 100
```
| Parameter | Weight |
|---|---:|
| Layout and composition | `20%` |
| Element geometry, size and positioning | `20%` |
| Lighting, colours, contrast and shadows | `15%` |
| Assets, 3D silhouette and textures | `15%` |
| Typography and text placement | `10%` |
| Decorative details and visual effects | `10%` |
| Content and UI state accuracy | `10%` |
| **Total** | **`100%`** |

Overall website visual likeness = **arithmetic mean of all 11 main section scores** (equal weight per section regardless of screenshot count).

## 2. Historical Score Provenance (Non-Conflated)
- **Phase 8 weighted desktop visual likeness (`95.22%`):** Historical weighted rubric from Phases 1–8 (unrecoverable formula re-run across all older sections; **preserved as historical reference only**, NOT mixed with the new equal-weight 7-parameter Phase 8.3 scorecard).
- **Phase 8.2 motion fidelity (`95.35%`):** Mean across 13 groups on the unchanged 7-dimension motion rubric.
- **Phase 8.1 Hero metrics (`SSIM 42.63%`, `PixSim 87.30%`):** Reproduced directly in `make_p83_metrics.py` (`42.41%` / `87.28%` before edits → **`53.32%` / `89.32%`** after edits).

## 3. 2D Metric Limitations on 3D Scenes
`SSIM`, `MAE`, and `ColorHist` measure pixel-level alignment across 2D projections — a small rotation or mesh-wing angle delta on a high-contrast white/black border can swing global `SSIM` heavily even when perceptual fidelity is high. Therefore, raw metrics (`p83_metrics.json`) are reported separately from the 7-parameter visual score.
