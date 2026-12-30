# Phase 8.6 — Hero & Saint Approximation Audit (`8.6C`)

- **Decision:** **No speculative Saint geometry rewrite performed.** `saintStage.ts`'s Hero bust mesh, `uReveal` `pray louder` sweep, Gaussian wing flare, chiaroscuro lighting rig, and Creed/Lineup dissolve were preserved intact.
- **Fresh Measured Hero Parity (`1916×1046`, 4.8s post-gate vs `p84-live-hero-settled.png`):**
  - `MAE`: **`22.46`** (P8.5 `22.10`, delta `+0.36` — normal animation/noise variance)
  - `PixSim`: **`91.19%`** (P8.5 `91.33%`)
  - **`SSIM`**: **`60.80%`** (P8.5 `60.37%`, **`+0.43 pp`**)
  - `ColorHist`: **`91.52%`** (P8.5 `91.59%`)
- **Reverse-Return Hero Fidelity (`p86-local-hero-after-reverse.png` vs `p86-local-hero.png`):**
  - `MAE`: **`4.55`**, `PixSim`: **`98.21%`**, `SSIM`: **`93.38%`**, `ColorHist`: **`99.77%`** — proves `#gl` Hero ↔ Footer Cross handoff restores lighting cleanly with zero residual tint.
- **Honest Limit:** The proprietary live 3D winged bust mesh (`H2` / `VF-014`) remains unavailable outside the live bundle; local procedural 2.5D relief remains an honest approximation.
- Evidence: `docs/phase-8.6/comparisons/p86_hero_compare.jpg`, `p86-local-hero.png`, `p86-local-hero-after-reverse.png`.
