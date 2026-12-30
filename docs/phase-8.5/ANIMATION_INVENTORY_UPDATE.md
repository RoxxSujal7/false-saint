# Phase 8.5 — Animation Inventory Update (`SC-01..SC-48`)

All Phase 8.4 behaviours (`SC-01..SC-48`) remain active and verified; three major status upgrades landed in Phase 8.5:

| ID | Section | Phase 8.4 Status | **Phase 8.5 Status** | Evidence |
|---|---|---|---|---|
| `SC-01..SC-43` | All sections | Verified / Fixed in P8.4 | **Preserved & PASS** | `p85_verify_report.json` (`dense_61`, `reverse_check`, `.smk` `p85-smk-back-verified.png`, `menu_escape`) |
| `SC-44` | Main Stage `#stageTitle` | Fixed P8.4 | **Preserved & PASS** | Immediate white illumination on entry |
| **`SC-45`** | **Footer 3D Cross + Orbital Ring + Smoke Glow** | Missing (blank void) | **IMPLEMENTED & VERIFIED** | Shared `#gl` (`SaintStage.renderFooterCross`), `MAE 52.16 → 28.23 (-45.9%)`, `SSIM 26.91% → 54.08%` (`p85_footer_compare.jpg`) |
| **`SC-46`** | **Turn Chunky Extruded Crimson Orbital Letters** | Thin hollow outline | **IMPLEMENTED & VERIFIED** | 10-shell `MeshPhysicalMaterial` `FALSE ✦ SAINT` ring (`p85_turn_ring_compare.jpg`) |
| `SC-47` | Spread `--pp` parallax | Fixed P8.4 (`-norm*9.0`) | **Preserved & PASS** | Verified across `dense_61` |
| `SC-48` | Timetable `--tpy` / `--tt-op` | Fixed P8.4 (`-7.8%→+7.8%`) | **Preserved & PASS** | Verified across `dense_61` |
