# Phase 5 — Visual Likeness & Reference Match Report (Video-Led Update)

- **Live Reference:** https://falsesaint.space/ (`Screen Recording 2026-12-30 103811.mp4`, `1916×1046 @ 30 FPS`, `2,740` decoded frames)
- **Updated After:** Video-Led Forensic Reconstruction & Visual Parity Fixes

## 1. Overall Website Likeness

- **Overall desktop likeness (weighted, 11 main sections):** **`92.2%`** *(unweighted mean: `91.9%`)*
- **Overall tablet likeness (6 locally verified sections, Low–Med confidence):** **`86.8%`** *(carried — no tablet video reference)*
- **Overall mobile likeness (7 locally verified sections, Low confidence; `390×844` overflow `false`):** **`84.3%`** *(carried — no mobile video reference)*
- **Overall website composite (`0.80 × Desktop + 0.20 × Verified Mobile`):** **`90.6%`** *(provisional until live mobile recording exists)*

### Progress Across All Phases (Weighted Desktop)

| Phase | Weighted Desktop | Delta vs Prior | Key Visual Drivers |
|---|---:|---:|---|
| Phase 1 (Imported baseline) | `71.8%` | — | Initial CraftAnything audit |
| Phase 2 (Stabilization & motion) | `73.0%` | `+1.2 pp` | Gate door, Hold button removed, `#turnCrossText` reveal |
| Phase 3 (Mask & Cinder Hall) | `77.6%` | `+4.6 pp` | Main Stage 4-mask pipeline, Cinder Hall CAD (`+22 pp`) |
| Phase 4 (Cross & THE MARK) | `82.5%` | `+4.9 pp` | Gunmetal cross (`+28 pp`), `THE MARK` smoke + ring (`+20 pp`) |
| Phase 5 (Asset recovery & Saint) | `88.5%` | `+6.0 pp` | Hero, Creed, Lineup, `stage_face-085e9b.webp` (`FS-001`) |
| **Phase 5 Video-Led Parity** | **`92.2%`** | **`+3.7 pp`** (`+20.4 pp` vs P1) | Alternating `stage_cross` LED wall, `#turn` orbital ring + glitch burst, chalk-spray ovals, `#menu`, `#faq`, Hall `NOW` doorway glow, Hero elliptical flare |

## 2. Complete Section-Wise Likeness Table

| # | Section | Weight | P1 | P5 Pre-Video | **P5 Video-Led** | Weighted Pts | Confidence (D / M) | Largest Remaining Gap |
|---|---|---:|---:|---:|---:|---:|---|---|
| 1 | Opening Gate (`#gate`) | 6% | 94% | 96% | **96%** | `5.76` | High / Unverified | Minor badge timing |
| 2 | Hero (`#hero`) | 12% | 68% | 88% | **`91%`** (`+3`) | `10.92` | High / Low | Slight hard shading ridge along nose bridge vs soft shadow; optional wordmark glitch |
| 3 | Creed (`#creed`) | 6% | 72% | 83% | **83%** | `4.98` | Medium / Low | Dedicated `st_side-1.webp` returns `404` on live CDN |
| 4 | Lineup (`#lineup`) | 8% | 78% | 92% | **92%** | `7.36` | High / Low | Minor spacing delta |
| 5 | Timetable (`#nights2`) | 8% | 91% | 91% | **`94%`** (`+3`) | `7.52` | High / Unverified | Minor card horizontal padding delta |
| 6 | Turn (`#turn`) | 12% | 52% | 86% | **`93%`** (`+7`) | `11.16` | High / Low | Saint bust inside `#turn` aperture before Cross (`f1410–f1440`) |
| 7 | Photo Spread (`#spread`) | 8% | 68% | 88% | **88%** | `7.04` | High / Low | `THE MARK` steel edge sheen slightly darker |
| 8 | Main Stage (`#stage`) | 12% | 58% | 92% | **`96%`** (`+4`) | `11.52` | High / Low | Subtle live audio/beat micro-timing |
| 9 | Cinder Hall (`#hall`) | 12% | 66% | 88% | **`93%`** (`+5`) | `11.16` | High / Low | Optional `.htag` pill bar absent in video (kept for keyboard/touch access) |
| 10 | Tickets (`#tickets`) | 8% | 84% | 84% | **`92%`** (`+8`) | `7.36` | High / Unverified | Scroll-driven clockwise arc draw animation (`f2280→f2295`) |
| 11 | FAQ & Footer (`#faq`, `#foot`) | 8% | 86% | 86% | **`93%`** (`+7`) | `7.44` | High / Unverified | Honest concept recreation credit kept intentionally |
| 12 | Full-Screen Menu (`#menu`) | Excl. | Unv. | Broken lag | **FIXED (`~94%`)** | — | High (D) | `PixSim 93.8%`, `ColorHist 99.9%` |

*Weights sum to `100%`. Desktop weighted total = `92.22%` (`92.2%`). Automated metrics (`PixSim`, `SSIM`, `ColorHist`) are strictly separated from 6-dimension visual estimates.*

## 3. Remaining Path From `92.2%` → `95%+`
1. **Saint-to-Cross continuous handoff inside `#turn` (`f1410–f1470`)**: `93% → 96%+`.
2. **Tickets scroll-driven clockwise spray arc draw (`f2280→f2295`)**: `92% → 95%`.
3. **Hero wordmark micro-glitch + deeper left-cheek shadow sculpting**: `91% → 95%`.
4. **Live tablet & mobile recordings** to replace Low/Unverified confidence with measured parity!
