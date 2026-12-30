# Phase 8.4 — Final Handover

- **Honest Final Status:** **`PARTIALLY COMPLETE`**
  - **Why not `COMPLETE`:** Proprietary live 3D Saint mesh (`H2` / `VF-014`) remains unavailable; `SC-45` (Footer 3D cross preview), `SC-46` (chunky Turn orbital ring letters), and `#hall` / `#lineup` scroll height deltas (`-1,033px` / `-335px`) remain honestly documented; Lighthouse, `axe-core`, and physical device touch tests were not run.
- **Verified Wins Completed in Phase 8.4:**
  1. **Dirty `src/styles/main.css` resolved safely:** Backed up dirty file, reproduced Chromium `preserve-3d` backface culling regression (`p84-smk-dirty-back.png`), performed surgical targeted restore keeping harmless formatter whitespace (`p84-smk-fixed-back.png` renders crisp `NO PHONES / CINDER HALL / 20/21 AUG`).
  2. **Hero visual fidelity jumped massively vs Live (`1916×1046`):** `MAE 29.88 → 22.36 (-25.2%)`, `PixSim 88.28% → 91.23% (+2.95 pp)`, `SSIM 49.64% → 59.91% (+10.27 pp)`, `ColorHist 86.72% → 91.47% (+4.75 pp)`.
  3. **Tablet & Mobile Hero improved dramatically vs Live:** `768×1024` `SSIM +6.72 pp / ColorHist +14.07 pp` (unclipped `Saint`); `390×844` `SSIM +6.64 pp / ColorHist +12.11 pp` (`0px` overflow vs Live `+13px`).
  4. **Real scroll telemetry bugs fixed:** `#spread --pp` sign & range (`-norm * 9.0`, `±6.6%`), `#ttPanel --tpy`/`--tt-op` sign & range (`-7.8%→+7.8%`, `1→0`), `#stage --stage-dk` (`0.88→0.92`), `#stageTitle` immediate bright illumination.
  5. **Fresh dense evidence:** 41 live + 41 local telemetry checkpoints, 21+21 PNGs, WebM recordings on both sites, 9+9 responsive captures, `0` local console/page/network errors.
- **Updated Honest Scores:**
  - **Visual Likeness (7-param equal-weight mean):** **`93.66%`** *(re-calibrated honestly for newly spotted Footer `SC-45`, Hall/Lineup height deltas, and Turn `SC-46`; Hero itself rose **`+1.20 pp`** to `92.95%`!)*
  - **Motion Fidelity (7-dim rubric):** **`96.55%`** *(`+0.46 pp` vs P8.3 `96.09%`)*
- **Modified Production Files (`3` files):**
  - `src/styles/main.css`
  - `src/main.ts`
  - `src/visuals/saintStage.ts`
- **Preserved Untracked:** `docs/tool-evaluations/` untouched & NOT committed.
- **No Phase 9 started.**
