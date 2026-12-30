# Phase 8.7E — Hero / Saint Residual Audit

- **Decision:** **Left procedural 2.5D Saint mesh untouched** (no speculative geometry rewrite; no third-party models downloaded; no proprietary geometry copied).
- **Fresh Measured Hero Parity (`1916×1046`, 4.8s post-gate vs `p84-live-hero-settled.png`):**
  - **`SSIM`:** **`61.01%`** *(new project high; P8.6 `60.80%`, **`+0.21 pp`**)*
  - `MAE`: **`22.33`** (P8.6 `22.46`, **`-0.13`**)
  - `PixSim`: **`91.24%`** (P8.6 `91.19%`)
  - `ColorHist`: **`91.45%`** (P8.6 `91.52%`)
- **Reverse-Return Hero Fidelity (`local_hero_after_reverse.png` vs `local_hero.png`):**
  - `MAE`: **`3.79`**, `PixSim`: **`98.51%`**, `SSIM`: **`94.66%`**, `ColorHist`: **`99.68%`**.
- **Honest Limit:** Proprietary live 3D winged bust mesh (`H2` / `VF-014`) remains unavailable outside the live bundle; local procedural 2.5D relief remains an honest approximation.
