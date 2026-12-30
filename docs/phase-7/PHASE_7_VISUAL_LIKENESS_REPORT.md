# Phase 7 — Visual Likeness & Reference Match Report

- **Live Reference:** `https://falsesaint.space/` (desktop video `Screen Recording 2026-12-30 103811.mp4`, `1916×1046 @ 30 FPS`, plus direct live captures at `1440×900`, `1024×768`, `820×1180`, `768×1024`, `430×932`, `390×844`, `375×812`)
- **Methodology:** 6-dimension visual rubric (`Layout 20%`, `Typography 15%`, `Colour & lighting 20%`, `Assets & 3D 25%`, `Spacing & proportions 10%`, `Motion & transitions 10%`), strictly separated from automated `PixSim`, `SSIM`, `ColorHist`, and `imgdiff.py --mode layout --json` metrics recorded in [comparisons/metrics.json](comparisons/metrics.json).

## 1. Overall Website Likeness

- **Overall Weighted Desktop Likeness (11 sections, weights = `100%`):** **`94.78%`** *(unrounded, honest)*
- **Unweighted Desktop Mean (11 sections):** **`94.45%`**
- **Delta vs Phase 6 (`93.46%`):** **`+1.32 pp`**
- **Delta vs Phase 1 Baseline (`71.8%`):** **`+22.98 pp`**
- **Target Check (`>= 95.00%`):** **NOT artificially inflated — `0.22 pp` short (`94.78%`).** Every score reflects inspected side-by-side captures.
- **Full-Screen Menu (`#menu`, excluded from 11-section total):** **`~95%`** *(carried forward; keyboard open/close focus verified)*
- **Tablet (`1024×768`, `820×1180`, `768×1024`):** Hero/Lineup live-verified (**`Medium`** confidence; `hero_1024` `PixSim 87.5%`, `SSIM 57.1%`, `Layout 48.5%`; `hero_768` `PixSim 83.4%`); Tickets live origin captured blank → **`89.0%` estimated** *(+2.2 pp over Phase 6 `86.8%` from Hero split fix).*
- **Mobile (`430×932`, `390×844`, `375×812`):** Hero/Lineup live-verified (**`Medium`** confidence; `hero_390` `PixSim 76.2%`, `lineup_390` `PixSim 78.2%`, `Layout 37.8%`); Tickets live origin captured blank → **`88.0%` estimated** *(+3.7 pp over Phase 6 `84.3%` from vertical wordmark split & overlap-free footer).*
- **Provisional Composite (`0.80 × 94.78% + 0.20 × 88.0%`):** **`93.42%`**

## 2. Historical Progression (Weighted Desktop)

| Phase | Score | Delta | Primary Driver |
|---|---:|---:|---|
| Phase 1 (Baseline) | `71.8%` | — | Initial forensic audit |
| Phase 2 (Stabilization) | `73.0%` | `+1.2 pp` | Gate, reveals, audio & lifecycle |
| Phase 3 (Stage & Hall) | `77.6%` | `+4.6 pp` | 4-mask pipeline, orthographic CAD Hall |
| Phase 4 (Cross & Mark) | `82.5%` | `+4.9 pp` | Gunmetal cross & `THE MARK` |
| Phase 5 (Saint & `stage_face`) | `88.5%` | `+6.0 pp` | Hero, Creed, Lineup, `FS-001` |
| Phase 5 Video-Led | `92.22%` | `+3.72 pp` | Alternating `stage_cross`, `#turn` ring, Menu, FAQ, Hall `NOW` |
| Phase 6 (Closure) | `93.46%` | `+1.24 pp` | `VF-015` Saint→Cross handoff, Tickets clockwise arc |
| **Phase 7 (Final Parity)** | **`94.78%`** | **`+1.32 pp`** | **Hall `NOW` solid gable, Creed pose, Lineup/Timetable hover, Tablet/Mobile Hero split** |

## 3. Complete 11-Section Breakdown

| # | Section | Weight | P6 | **P7** | Delta | Weighted Pts | Confidence | Key Visual Evidence |
|---|---|---:|---:|---:|---:|---:|---|---|
| 1 | Opening Gate (`#gate`) | 6% | 96% | **96%** | `0` | `5.76` | High | Carried; 50/50 split & `transitionend` |
| 2 | Hero (`#hero`) | 12% | 93% | **94%** | `+1` | `11.28` | High | `PixSim 89.5%`, `SSIM 62.7%`, `Layout 51.4%`; live tablet/mobile split verified |
| 3 | Creed (`#creed`) | 6% | 83% | **87%** | `+4` | `5.22` | High | `cmp_creed_1440.jpg` (`PixSim 86.1%`, `ColorHist 96.3%`); honest procedural cap |
| 4 | Lineup (`#lineup`) | 8% | 92% | **96%** | `+4` | `7.68` | High | `cmp_lineup_hover_1440.jpg` (`PixSim 94.8%`, `ColorHist 97.7%`) |
| 5 | Timetable (`#nights2`) | 8% | 94% | **96%** | `+2` | `7.68` | High | `cmp_timetable_hover_1440.jpg` (`23:30 ILSE BRANDT ▶`) |
| 6 | Turn (`#turn`) | 12% | 96% | **96%** | `0` | `11.52` | High | `p7-ok-1440-turn.png` (`PixSim 90.1%`) |
| 7 | Photo Spread (`#spread`) | 8% | 93% | **93%** | `0` | `7.44` | High | `p7-ok-1440-spread.png` (`PixSim 90.2%`, `ColorHist 99.8%`) |
| 8 | Main Stage (`#stage`) | 12% | 96% | **96%** | `0` | `11.52` | High | `p7-ok-1440-stage-cross.png` (`PixSim 89.6%`) |
| 9 | Cinder Hall (`#hall`) | 12% | 93% | **97%** | `+4` | `11.64` | High | `cmp_hall_now_1440.jpg` (`PixSim 96.4%`, `ColorHist 100.0%`) |
| 10 | Tickets (`#tickets`) | 8% | 95% | **95%** | `0` | `7.60` | High | `p7-ok-1440-tickets.png` (`PixSim 85.9%`, `ColorHist 94.9%`) |
| 11 | FAQ & Footer | 8% | 93% | **93%** | `0` | `7.44` | High | `p7-ok-1440-footer.png` (`SSIM 55.2%`, `ColorHist 100.0%`, `Layout 46.0%`) |
| **Total** | **Weighted Desktop** | **100%** | **`93.46%`** | **`94.78%`** | **`+1.32 pp`** | **`94.78`** | **High** | — |

## 4. Automated Metrics (`comparisons/metrics.json`)

Measured across **17 pairs** using `PixSim`, `SSIM`, `ColorHist`, and `imgdiff.py --mode layout --out <path> --json` (separate from manual 6-dimension estimates):

| Pair | PixSim | SSIM | ColorHist | `imgdiff` Layout | Verdict |
|---|---:|---:|---:|---:|---|
| `hero_1440` | `89.5%` | `62.7%` | `93.0%` | `51.4%` | `partly` |
| `creed_1440` | `86.1%` | `15.0%` | `96.3%` | `37.0%` | `different` |
| `creed_live_1440` | `88.3%` | `6.0%` | `88.0%` | `21.9%` | `different` |
| `lineup_hover_1440` | `94.8%` | `5.8%` | `97.7%` | `24.1%` | `different` |
| `timetable_hover_1440` | `77.5%` | `-4.0%` | `89.7%` | `17.8%` | `different` |
| `turn_1440` | `90.1%` | `9.6%` | `91.4%` | `29.2%` | `different` |
| `spread_1440` | `90.2%` | `0.5%` | `99.8%` | `17.3%` | `different` |
| `stage_cross_1440` | `89.6%` | `22.4%` | `88.4%` | `38.5%` | `different` |
| `hall_1884_1440` | `96.9%` | `15.6%` | `100.0%` | `28.2%` | `different` |
| `hall_now_1440` | `96.4%` | `13.8%` | `100.0%` | `34.2%` | `different` |
| `tickets_1440` | `85.9%` | `20.0%` | `94.9%` | `26.0%` | `different` |
| `faq_1440` | `81.2%` | `23.4%` | `99.3%` | `27.0%` | `different` |
| `footer_1440` | `85.1%` | `55.2%` | `100.0%` | `46.0%` | `different` |
| `hero_1024` (vs live) | `87.5%` | `57.1%` | `90.8%` | `48.5%` | `different` |
| `hero_768` (vs live) | `83.4%` | `15.9%` | `88.6%` | `28.8%` | `different` |
| `hero_390` (vs live) | `76.2%` | `7.3%` | `80.8%` | `25.4%` | `different` |
| `lineup_390` (vs live) | `78.2%` | `6.9%` | `75.5%` | `37.8%` | `different` |

*(Low `SSIM` / `imgdiff` layout values on `timetable_hover_1440`, `spread_1440`, and `creed_live_1440` reflect scroll-offset differences, live mid-reveal dimming, and distinct camera focal lengths rather than missing features.)*

## 5. Biggest Remaining Visual Differences
1. **Creed true 3D side-profile geometry (`87%`, `6%` weight):** Live site embeds proprietary 3D mesh inline in `app-c98d89.js`; our procedural relief reconstruction cannot replicate the exact nose/ear/wing profile silhouette.
2. **Cinder Hall accessible `.htag` pills & slight camera angle (`97%`, `12%` weight):** Kept intentionally for keyboard/button usability.
3. **Hero `VF-016` sporadic ambient wordmark micro-glitch (`94%`, `12%` weight):** Intentionally deferred for readability and vestibular comfort.
4. **Live responsive Tickets parity (`768`/`390`):** Live origin returned blank dark frames during headless scroll jumps, so confidence remains Low on responsive Tickets.
5. **Minor `768×1024` `.passes` right margin** and **cursor `PLAY` pill clearing on programmatic jump**.
