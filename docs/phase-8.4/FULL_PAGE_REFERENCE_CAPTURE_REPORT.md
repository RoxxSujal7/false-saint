# Phase 8.4 — Full-Page Reference Capture Report

Both live (`https://falsesaint.space/`) and local (`http://localhost:5173/`) sites were captured end-to-end under matched Playwright settings (`1916×1046`, `device_scale_factor=1`, `reduced_motion="no-preference"`, silent gate dismissal, `4.8s` post-gate settle).

## 1. Recorded Full-Page WebM Videos (Verified Available)
- **Local:** `docs/phase-8.4/comparisons/video_local/page@8d41246f8ec9753445ca9a601c494407.webm` (`283.3s` full audit run)
- **Live:** `docs/phase-8.4/comparisons/video_live/page@17ba8d3ea8de86a7174af831ce3f3c0f.webm` (`360.4s` full audit run)
- **Playwright `record_video_dir` limitation:** Captures `1280×700` WebM alongside native `1916×1046` PNG checkpoints. Not a 30 FPS lossless screen recording of the desktop monitor.

## 2. Static & Dense Screenshot Archive (`docs/phase-8.4/comparisons/`)
- Opening Gate: `p84-live-gate.png` vs `p84-local-gate.png` (`PixSim 97.81%`, `SSIM 92.72%`, `ColorHist 100.0%`, `MAE 5.59`)
- Hero settled (`4.8s`): `p84-live-hero-settled.png`, `p84-local-hero-settled.png`, `p84-local-after-hero.png`, `p84_hero_3way_strip.jpg`
- Menu overlay: `p84-live-menu.png` vs `p84-local-menu.png` (`PixSim 93.60%`, `SSIM 82.32%`, `ColorHist 99.96%`)
- Dense checkpoints: `21` Live + `21` Local PNGs (`dense/live_p000.png..p100.png`, `dense/local_p000.png..p100.png`)
- Full-page comparison strips: `p84_fullpage_strip_a.jpg` (`p000–p050`), `p84_fullpage_strip_b.jpg` (`p060–p100`)
- Responsive captures (`9` viewports both sites): `responsive/live_*.png`, `responsive/local_*.png`, `p84_responsive_strip.jpg`, plus post-edit `p84-local-after-1440x900.png`, `p84-local-after-768x1024.png`, `p84-local-after-390x844.png`
- Sticker regression strip: `p84_sticker_regression_strip.jpg`

## 3. Runtime Health & Page Heights
- **Total scrollHeight:** Live `21,085px` vs Local `18,380px` (`-2,705px`, `-12.8%`).
- **Errors during live capture:** `0` console errors, `1` uncaught page error (`Cannot read properties of null (reading 'setTransform')`).
- **Errors during local capture (pre- and post-edit):** `0` console errors, `0` page errors, `0` failed requests.
- **Mobile overflow on Live:** `overflowX: true` (`+13px`) at `430`, `390`, `360px`. Local: `overflowX: false` on **9/9** viewports.
