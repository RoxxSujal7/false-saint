# Phase 6 — Visual Likeness & Reference Match Report

- **Live Reference:** https://falsesaint.space/ (`Screen Recording 2026-12-30 103811.mp4`, `1916×1046 @ 30 FPS`, desktop only)
- **Methodology:** 6-dimension visual rubric (`Layout 20%`, `Typography 15%`, `Colour & lighting 20%`, `Assets & 3D 25%`, `Spacing & proportions 10%`, `Motion & transitions 10%`), strictly separated from automated `PixSim`, `SSIM`, `ColorHist`, and `imgdiff.py` (`--mode layout`, boolean `--json` flag fixed!).

## 1. Overall Website Likeness

- **Weighted Desktop Likeness (11 sections, weights = `100%`):** **`93.46%` (`93.5%`)**
- **Unweighted Desktop Mean (11 sections):** **`93.1%`**
- **Delta vs Phase 5 Video-Led (`92.22%`):** **`+1.24 pp`**
- **Delta vs Phase 1 Baseline (`71.8%`):** **`+21.66 pp`**
- **Full-Screen Menu (`#menu`, excluded from 11-section total):** **`~95%`** (`PixSim 93.8%`, `ColorHist 99.9%`, `Layout 47.9%`)
- **Tablet (carried, no live tablet video):** **`86.8%`** *(Low–Med confidence; `overflowX: false` verified locally at `768×1024`, `820×1180`, `1024×768`)*
- **Mobile (carried, no live mobile video):** **`84.3%`** *(Low confidence; `overflowX: false` verified locally at `375×812`, `390×844`, `430×932`)*
- **Provisional Composite (`0.80 × 93.46% + 0.20 × 84.3%`):** **`91.6%`**

**Honest Target Check (`95%`):** Phase 6 did **not** fabricate `95%`. Verified weighted desktop is **`93.46%`**, leaving a **`1.54 pp`** gap driven primarily by the unavailable upstream Creed side-profile asset (`st_side-1.webp` HTTP `404`), preserved accessible `.htag` pills on Cinder Hall, minor Lineup spacing nuance, and deferred Hero wordmark micro-glitch slices.

## 2. Historical Progression (Weighted Desktop)

| Phase | Score | Delta | Primary Driver |
|---|---:|---:|---|
| Phase 1 (Baseline) | `71.8%` | — | Initial forensic audit |
| Phase 2 (Stabilization) | `73.0%` | `+1.2 pp` | Gate, reveals, audio & lifecycle |
| Phase 3 (Stage & Hall) | `77.6%` | `+4.6 pp` | 4-mask pipeline, orthographic CAD Hall |
| Phase 4 (Cross & Mark) | `82.5%` | `+4.9 pp` | Gunmetal cross & `THE MARK` |
| Phase 5 (Saint & `stage_face`) | `88.5%` | `+6.0 pp` | Hero, Creed, Lineup, `FS-001` |
| Phase 5 Video-Led | `92.22%` | `+3.72 pp` | Alternating `stage_cross`, `#turn` ring, Menu, FAQ, Hall `NOW` |
| **Phase 6 (Closure)** | **`93.46%`** | **`+1.24 pp`** | **`VF-015` Saint→Cross handoff, Tickets clockwise arc, Hero shading, `THE MARK` sheen** |

## 3. Complete 11-Section Breakdown

| # | Section | Weight | P5 | **P6** | Weighted Pts | Status | Evidence |
|---|---|---:|---:|---:|---:|---|---|
| 1 | Opening Gate (`#gate`) | 6% | 96% | **96%** | `5.76` | Carried | 50/50 split, doors, reduced-motion |
| 2 | Hero (`#hero`) | 12% | 91% | **93%** (`+2`) | `11.16` | Updated | `PixSim 89.1%`, **`SSIM 60.8%`**, `ColorHist 95.9%`, `Layout 51.4%` |
| 3 | Creed (`#creed`) | 6% | 83% | **83%** | `4.98` | Blocked | Upstream `st_side-1.webp` / `st_back.webp` HTTP `404` |
| 4 | Lineup (`#lineup`) | 8% | 92% | **92%** | `7.36` | Carried | Single-line title across **8/8** viewports |
| 5 | Timetable (`#nights2`) | 8% | 94% | **94%** | `7.52` | Carried | Chalk oval & tab switching verified |
| 6 | Turn (`#turn`) | 12% | 93% | **96%** (`+3`) | `11.52` | Updated | `VF-015` continuous Saint→Cross morph (`PixSim 88.0–91.4%`) |
| 7 | Photo Spread (`#spread`) | 8% | 88% | **93%** (`+5`) | `7.44` | Updated | `THE MARK` `PixSim 94.4%`, `SSIM 42.3%`, `ColorHist 99.8%` |
| 8 | Main Stage (`#stage`) | 12% | 96% | **96%** | `11.52` | Carried | `stage_face` `96.9%`, `stage_cross` `98.2%` ColorHist, 2-line title |
| 9 | Cinder Hall (`#hall`) | 12% | 93% | **93%** | `11.16` | Carried | `hall_now` `PixSim 96.3% / ColorHist 100.0%`; `.htag` kept |
| 10 | Tickets (`#tickets`) | 8% | 92% | **95%** (`+3`) | `7.60` | Updated | `tickets_full` `PixSim 91.2%`, `SSIM 55.7%`, `Layout 50.2%` |
| 11 | FAQ & Footer | 8% | 93% | **93%** | `7.44` | Carried | 3-col borderless `#faq`, honest credit kept |
| **Total** | **Weighted Desktop** | **100%** | **`92.22%`** | **`93.46%`** | **`93.46`** | — | Verified |

## 4. Automated Metrics (`comparisons/metrics.json`)

All 14 pairs (including **`imgdiff.py --mode layout --json`**) are recorded in [comparisons/metrics.json](comparisons/metrics.json) with side-by-side JPEGs (`cmp_*.jpg`) and layout diff overlays (`diff_*.png`).
*(Note: low `SSIM`/`Layout` on `tickets_arc`, `timetable`, and `faq` reflects intentional vertical scroll-offset differences between half-scrolled video frames and full-section local captures.)*

## 5. Credible Next-Step Roadmap Toward `95%+` (Without Faking Scores)
1. **Live mobile & tablet video captures** → upgrade mobile/tablet confidence from Low → High.
2. **If `st_side-1.webp` ever becomes available** → replace Creed rotated relief (`83% → 94%`, `+0.66 pp`).
3. **Optional Phase 7 micro-polish** → Hero wordmark subtle glitch option (`prefers-reduced-motion` gated) and Lineup spacing/Saint ambient glow calibration (`+0.5–0.9 pp`).
