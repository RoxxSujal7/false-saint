# Phase 8.7H — Full-Page Regression Report

Verified across `p87_verify_report.json` (`1916×1046`, real AMD Radeon D3D11) and `p87_post_review_check.json`:
- **Build & Type-Check:** `npx tsc --noEmit` (`0` errors); `npm run build` (`8.96s`, `index-BHrt1ewE.css 47.93 kB`, `index-sEEtHYMK.js 650.37 kB`).
- **Runtime Errors:** `console: 0`, `pageerror: 0`, `network >= 400: 0`, `brokenImgs: 0`.
- **Assets:** `8/8` fonts loaded; `8` canvases (`5` WebGL2 + `3` 2D).
- **Section Heights vs Live (`1916×1046`):**
  - `#hero`: `1046/1046` (`0px`), `#creed`: `2510/2510` (`0px`), `#lineup`: `1614/1615` (`-1px`), `#nights2`: `1086/1092` (`-6px`), `#turn`: `3347/3347` (`0px`), `#spread`: `2910/2893` (`+17px`), **`#stage`: `3661/3661` (`0px`, dwell `2615/2615`)**, `#hall`: `3389/3401` (`-12px`), `#tickets`: `1211/1221` (`-10px`), `#faq`: `310/298` (`+12px`), `#foot`: `1046/1046` (`0px`).
  - **Total `scrollHeight`:** **`21,161px`** vs Live **`21,085px`** (**`+76px` / `99.64%` match!!**).
- **61-Point Dense Forward + 5-Point Reverse Telemetry:**
  - `tpy_seen: 7` distinct states; `stage_dk_max: 0.92`; `hall_ry_distinct: 7` milestones; `foot_vis_end: true`.
  - Reverse (`1.00→0.75→0.50→0.25→0.00`): `stageDk` `0.920→0.893→0.000`, `footVis` `true→false`, `creedP` `true→false`, Hero restored (`MAE 3.79 / PixSim 98.51% / SSIM 94.66% / ColorHist 99.68%`).
- **Desktop Visual Metrics vs Live (`y_crop = 48`):**
  - **Turn (`tp=0.56`):** `MAE 22.07`, `PixSim 91.34%`, **`SSIM 55.26% (+3.56 pp vs P8.6)`**, **`ColorHist 86.95% (+1.21 pp)`**.
  - **Footer:** `MAE 26.82`, `PixSim 89.48%`, **`SSIM 54.13% (+0.45 pp)`**, `ColorHist 86.43%`.
  - **Hero:** `MAE 22.33`, `PixSim 91.24%`, **`SSIM 61.01% (+0.21 pp)`**, `ColorHist 91.45%`.
- **SC-01..SC-48:** All preserved intact (`0` regressions).
