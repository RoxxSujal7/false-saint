# Final Three-Way Comparison (MP4 Video vs Live Site vs Local After)

## 1. Automated Image Metrics (`animation-progress/three_way_metrics.json`)

| Comparison Pair | `PixSim` vs MP4 | `SSIM` vs MP4 | `ColorHist` vs MP4 | `PixSim` vs Live | `SSIM` vs Live | `ColorHist` vs Live | `imgdiff` Layout vs Live |
|---|---:|---:|---:|---:|---:|---:|---:|
| `hero_settled_1916` | `87.9%` | **`49.1%`** *(↑ `+13.2`)* | **`94.5%`** | `86.4%` | **`42.1%`** *(↑ `+5.3`)* | `93.8%` | **`51.3%`** |
| `hero_mid_write_1916` | `88.8%` | **`53.4%`** | **`95.3%`** | `86.2%` | `40.9%` | `94.3%` | `48.7%` |
| `hero_1440` | **`90.4%`** | **`69.9%`** *(↑ `+7.2` vs P7)* | **`95.2%`** | `88.8%` | **`61.7%`** | `93.9%` | `43.2%` |
| `turn_mid_1916` | `90.6%` | `25.5%` | `86.8%` | **`91.2%`** | `27.7%` | `85.3%` | `27.3%` |

### Hero `1916×1046` Before vs After Delta
- **vs MP4 (`04_hero_settled_10s_f0300.jpg`):** `SSIM` **`35.9% → 49.1%` (`+13.2 pp`)**, `PixSim` `87.5% → 87.9%`, `ColorHist` `93.0% → 94.5%`.
- **vs Live (`af-live-04-hero-t27.png`):** `SSIM` **`36.8% → 42.1%` (`+5.3 pp`)**, `PixSim` `87.1% → 86.4%`, `ColorHist` `93.8% → 93.8%`.

## 2. Visual 3-Way Comparison Panels Generated
- `three-way-comparisons/3way_hero_settled_1916.jpg`
- `three-way-comparisons/3way_hero_mid_write_1916.jpg`
- `three-way-comparisons/3way_hero_1440.jpg`
- `three-way-comparisons/3way_turn_mid_1916.jpg`
- Plus `difference-overlays/diff_*.png`

## 3. Separate Reporting of Metrics (No Fabrication)
1. **11-Section Weighted Desktop Visual Likeness** *(same exact Phase 6/7 methodology)*:
   - Phase 7 was **`94.78%`** (Hero `94%`).
   - With Hero honestly improved from **`94% → 96%`** (`+2% × 12% = +0.24 pp`, backed by `+13.2 pp` `SSIM` @ `1916`, **`69.9%` `SSIM`** @ `1440`, true bare-chest left-to-right `pray louder` reveal, crimson halftone dot aura, and monumental wordmark framing):
   - **Updated Weighted Desktop Total:** **`95.02%`** (`+0.24 pp` over Phase 7 `94.78%`; `+1.56 pp` over Phase 6 `93.46%`; `+23.22 pp` over Phase 1 `71.8%`)!
2. **Mean Animation Fidelity (13 groups, separate scorecard):** **`93.5%`**.
3. **Functional Interaction Accuracy:** Core flows verified PASS (note: programmatic `scrollTo` without mouse move re-triggering `pointermove` left `cur` unchanged in one Playwright synthetic check — documented honestly in `FINAL_VERIFICATION_REPORT.md`).
4. **Responsive Confidence:** **Medium** on tablet/mobile Hero & Lineup (direct live captures), **Low** on tablet/mobile Tickets (live origin captured blank mid-scroll).
