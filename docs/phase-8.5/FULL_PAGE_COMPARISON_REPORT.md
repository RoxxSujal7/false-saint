# Phase 8.5 — Full-Page Comparison & 61-Point Telemetry Summary

All raw telemetry stored in `docs/phase-8.5/comparisons/p85_verify_report.json` (`dense_61` = 61 normalized checkpoints `0.00..1.00`, step `1/60`, plus section-relative captures for Hero, Turn `65%`, `.smk`, Footer entry/settled, and reverse Hero).

## 1. Key Full-Page Parity Gains (P8.4 → P8.5)
- **Footer (`SC-45`):** `MAE 52.16 → 28.23 (-45.9%)`, `SSIM 26.91% → 54.08% (+27.17 pp)`, `PixSim 79.54% → 88.93%` (`p85_footer_compare.jpg`).
- **Turn orbital ring (`SC-46`):** Thin outline replaced by chunky 10-layer extruded solid crimson metallic `FALSE ✦ SAINT` typography (`p85_turn_ring_compare.jpg`).
- **Hero:** `MAE 22.36 → 22.10`, `SSIM 59.91% → 60.37%`, `PixSim 91.23% → 91.33%`, `ColorHist 91.47% → 91.59%` (`p85_hero_3way_strip.jpg`).
- **Section pacing:** `scrollHeight 18,380 → 19,523px` (Live `21,085px`, `+1,143px` closer!). `#hall -12px`, `#nights2 -6px`, `#faq +12px`, `#lineup -153px` (cut delta by 54%!).

## 2. Reverse-Scroll Determinism Verified (`1.00 → 0.75 → 0.50 → 0.25 → 0.00`)
- `creedP.on`: `true → false`
- `--stage-dk`: `0.920 → 0.163 → 0.000`
- `#foot.vis`: `true → false`
- Hero lights & `footerCrossGroup` cleanly switch off/on on return (`p85-local-hero-after-reverse.png`).
