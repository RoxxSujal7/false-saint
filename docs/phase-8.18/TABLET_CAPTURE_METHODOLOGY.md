# Phase 8.18 — Tablet Capture Methodology

- **Browser Engine:** Headed System Chrome `159.0.8154.113` (Live and Local matched on Chrome `159.0.8154.113` / `159.0.8154.113`).
- **Anti-Occlusion Flags (final verification pass):** `--disable-background-timer-throttling`, `--disable-renderer-backgrounding`, `--disable-backgrounding-occluded-windows`.
- **Canonical Tablet Viewport:** `768 × 1024`, DPR `1`, `has_touch=True`.
- **Primary Comparison Viewports:** `768×1024@1x`, `800×1180@1x`, `834×1112@2x`, `912×1368@2x`, `960×1200@1x`, `1023×768@1x`, `1024×768@1x`, plus landscape `1180×820@1x` and exact boundaries `759/760/761` & `1022/1023/1024`.
- **Readiness Protocol:** Wait for `document.fonts.ready` (`8/8` loaded), progressive scroll to initialize all lazy scenes & images (`13/13` decoded, `bad=[]`), dual `requestAnimationFrame` settlement before screenshots.
- **Transparency & Reproducibility Note:** In the warm-context multi-viewport sweep (`verify_p818_sweep.py`), `window.scrollY` was not reset to `0` before every resize step (so `hwmTop` reflects the active scroll offset inside `tabletMatrix` and `desktopControls`; `shortHeroChecks` explicitly scrolled to `0` and verified `hwmTop=76 > barBot=72`, `hwmBot=528 < hbTop=546.8`). Final `after_local_768_*.png` captures after clicking Lineup row 1 also intentionally show the docked `#plr` audio bar (`Odile Varga`).
- **Artifacts:** `docs/phase-8.18/comparisons/{before_live_*,before_local_*,after_local_*,control_*,p818_breakpoint_matrix.json,p818_tablet_768_meta.json,p818_after_results.json,p818_tablet_scorecard.json}`.
