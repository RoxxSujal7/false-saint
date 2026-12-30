# Phase 7.2 — Animation Audit

| ID | Animation Group | Prev Score | Evidence Inspected | Verified Root Cause / Status |
|---|---|---:|---|---|
| `P72-01` | Turn Saint → Cross (`VF-015`) | `93.8%` | `15_turn_saint`, `16_turn_morph_slice`, `17_turn_cross_form`, `p71-turn-30-mid.png`, `crossStage.ts:251` | **Two real causes:** (1) `norm3w_turn_mid_1916` compared MP4 `f1440` (`morphT ≈ 0.25`) against local `tp = 0.35` on old `280vh` (`morphT ≈ 0.56`), driving the `10.7%` SSIM outlier. (2) `crossStage.ts:251` comment claimed to hide chest graffiti, **but `lum = max(r*0.65, g*0.55 + b*0.45)` made white paint brighter than the crimson chest** (`1.0` vs `0.55`)! |
| `P72-02` | Hero → Creed (`240vh`) | `89.1%` | `09_creed_exit_29s_f0878.jpg`, `saintStage.ts:798–825` | `shiftT` completed only `188px` into Creed (`creedTop + h*0.18`) and dropped `targetY` by `-0.72`, clipping upper wing silhouette below headline early. |
| `P72-03` | Creed → Lineup (`28`-band dissolve) | `89.9%` | `10_lineup_idle_31s_f0935.jpg`, `saintStage.ts:803–836` | Saint entered Lineup cropped too low (`-0.72`) instead of lingering high along the right margin with wings visible behind Friday artist rows (`10_lineup_idle_31s_f0935.jpg`). |
| `P72-04` | Hero ambient & `pray louder` | `91.8%` | `hero_temporal_4x4.jpg`, `saintStage.ts` | Timing & visual sweep already verified (`0.55–4.55s` wall-clock from gate click, one-shot guarded). **Preserve intact.** |
| `P72-05` | Photo Spread / `THE MARK` | `91.5%` | `markStage.ts` | Time-driven domain-warped smoke (`uTime*0.14`) + gentle cross sway (`sin(t*0.36)*0.28`) + ring orbit (`-t*0.32`). Smooth, no defect found. **Preserve intact.** |
| `P72-06` | Main Stage LED Film | `93.4%` | `stageFilm.ts:171,207–228`, `22–26_*.jpg` | `14s` cycle (`~58%` closed-eyes face, `~28%` 16-frame cross spritesheet, crisp block-glitch bridges), zero strobing, matches `60s→65s→67s`. **Preserve intact.** |
| `P72-07` | Tickets Chalk Arc | `93.9%` | `sprayMarks.ts` | Offscreen-buffered, quantized (`200` steps), deterministic clockwise arc. **Preserve intact.** |
