# Phase 8.13 — Capture Integrity Methodology

## Progressive Settlement Protocol (`capture_p813_dynamic.py`)
Replaced Phase 8.12's instant-jump fixed sleeps with:
1. **Identical browser & GPU path:** System Chrome `159.0.8154.113`, `--use-gl=angle --use-angle=d3d11 --ignore-gpu-blocklist`, `1916×1046@1x` (desktop) and `390×844@2x` (mobile).
2. **Progressive step-scrolling:** `step_px = 450–620`, `pause_ms = 110–140`, ensuring lazy IntersectionObservers, sticky chambers, and WebGL scenes hydrate naturally.
3. **Multi-sample visual stability polling:** Consecutive PNG comparisons (`delta < 0.85` AND `roiLum >= min_nonblank_lum`) with full sample-by-sample history recorded in `docs/phase-8.13/comparisons/p813_dynamic_capture.json`.
4. **Dense Hero intro wipe series:** `11` timestamped samples (`0.3s → 6.4s`) relative to `#gq` gate click.
5. **Un-curtained Turn retry (`probe_p813_extra.py`):** Successfully captured clean un-curtained Live Turn `tp=0.56` frame (`live_desktop_turn_open_tp56_clean.png`, `roiLum = 26.35`, `roiRed = 44.03`)!
6. **Separate lane hygiene:** Agent Browser (`CfT 159.0.8154.112`, local-only policy) never mixed with System Chrome Live-vs-Local comparisons.

## Outer Sticky Track Fix
- Live `#stage` child reported `offsetHeight: 1046`, while its **parent `.stw` track measured `3,661 px` — exact `0 px` match to Local `#stage` (`3,661 px`, `stageDwell = 2,615 px`)!**
- Zero console errors, zero page errors, zero network failures on both Live and Local (`8` canvases each).
