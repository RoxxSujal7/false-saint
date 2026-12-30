# Phase 8.7A — Turn Seam Implementation & Verification

- **Minimal Fix (`src/main.ts`):**
  - Opening sweep (`tp ∈ [0.08, 0.42)`): `100% → 0%` (cubic ease-out; C0 & C1 continuous).
  - Open viewing plateau (`tp ∈ [0.42, 0.76)`): **`seamPct = 0%`**, `seamOpacity = '0'` — zero black top strip, entire upper Cross diamond tip unclipped.
  - Exit sweep (`tp ∈ [0.76, 1.00]`): `0% → 68%` (quadratic ease-in; symmetric under reverse scroll).
  - Post-review polish: smooth opacity fade across `seamPct ∈ [0, 2]` (`Math.min(1, seamPct / 2)`) eliminating the crisp `0.2%` box-shadow pop.
- **Verified Result (`p87_verify_report.json`, `p87_turn_seam_before_after.jpg`):**
  - At `0.48, 0.52, 0.54, 0.56, 0.58, 0.60, 0.65, 0.72`: **all 8 report `seamVar: "0.00%"`, `seamOpacity: "0"`, `bgClipPath: "inset(0% 0px 0px)"`**.
  - **Measured visual jump (`tp=0.56` vs Live `live_turn_62.png`):** `MAE 22.22 → 22.07`, `PixSim 91.29% → 91.34%`, **`SSIM 51.70% → 55.26% (+3.56 pp)`**, **`ColorHist 85.74% → 86.95% (+1.21 pp)`**.
- **Cross geometry & orbital ring:** Untouched (`0` changes to `crossGeometry.ts` or `orbitalGlyphData.ts`).
