# Reference vs. Local Comparison (Video-Led Forensics)

All automated similarity metrics compare chrome-cropped native-resolution keyframes (`1916×1046` → `1440×900`) from `Screen Recording 2026-12-30 103811.mp4` against fresh `1440×900` Playwright captures of the local app.

## Automated Image Similarity Metrics (`comparisons/metrics.json`)

| Section | Video Keyframe | Local Capture | `PixSim%` | `SSIM%` | `ColorHist%` | `imgdiff` (supp.) | Comparison Image |
|---|---|---|---:|---:|---:|---|---|
| **Hero** | `04_hero_settled_10s_f0300.jpg` | `p5v-final-hero.png` | `88.6%` | **`58.9%`** | **`95.4%`** | n/a* | [cmp_hero.jpg](comparisons/cmp_hero.jpg) |
| **Timetable** | `14_timetable_spray_40s_f1200.jpg` | `p5v-final-timetable.png` | `78.5%` | `0.1%`† | **`91.0%`** | n/a* | [cmp_timetable.jpg](comparisons/cmp_timetable.jpg) |
| **Turn** | `18_turn_cross_sharp_50s_f1500.jpg` | `p5v-final-turn.png` | **`89.9%`** | `24.6%` | **`93.5%`** | n/a* | [cmp_turn.jpg](comparisons/cmp_turn.jpg) |
| **Main Stage (Face)** | `23_stage_face_lit_62s_f1860.jpg` | `p5v-after-stage-face.png` | **`88.1%`** | **`31.2%`** | **`96.9%`** | n/a* | [cmp_stage_face.jpg](comparisons/cmp_stage_face.jpg) |
| **Main Stage (Cross)** | `24_stage_cross_mid_65s_f1950.jpg` | `p5v-final-stage-cross.png` | **`89.4%`** | **`31.7%`** | **`98.2%`** | n/a* | [cmp_stage_cross.jpg](comparisons/cmp_stage_cross.jpg) |
| **Cinder Hall (`NOW`)** | `31_hall_now_front_74s_f2220.jpg` | `p5v-after-hall-now-clicked.png` | **`96.3%`** | `24.3%` | **`100.0%`** | n/a* | [cmp_hall_now.jpg](comparisons/cmp_hall_now.jpg) |
| **Tickets** | `33_tickets_mid_76s_f2285.jpg` | `p5v-after-tickets.png` | **`85.5%`** | `18.1%` | **`94.4%`** | n/a* | [cmp_tickets.jpg](comparisons/cmp_tickets.jpg) |
| **FAQ** | `34_tickets_spray_77s_f2310.jpg` | `p5v-after-faq.png` | `78.2%` | `-8.0%`† | **`94.6%`** | n/a* | [cmp_faq.jpg](comparisons/cmp_faq.jpg) |
| **Menu Overlay** | `38_menu_timetable_85s_f2550.jpg` | `p5v-after-menu.png` | **`93.8%`** | **`35.2%`** | **`99.9%`** | n/a* | [cmp_menu.jpg](comparisons/cmp_menu.jpg) |

*\*`imgdiff.py` did not emit JSON via `--json` in this batch; rather than inventing values, `imgdiff` is marked `n/a` and `PixSim`/`SSIM`/`ColorHist` + visual side-by-side inspections are reported verbatim.*  
*†Low `SSIM` on `timetable` and `faq` is caused by vertical scroll-position framing differences between the reference recording frame (showing half-scrolled adjacent cards) and our full-section local capture.*

## Post-Batch Micro-Fix Note

After inspecting `cmp_stage_cross.jpg`, `stageFilm.ts` received one final surgical fix tightening `crossKey` from `smoothstep(0.03, 0.14, ...)` to `smoothstep(0.008, 0.045, ...)` so the dark metallic face of the rotating cross spritesheet stays fully opaque against the crimson LED wall (`tsc --noEmit` & `npm run build` both re-passed cleanly).
