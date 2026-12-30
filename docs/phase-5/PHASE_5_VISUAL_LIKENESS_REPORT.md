# Phase 5 — Visual Likeness & Reference Match Report

- **Live Reference:** https://falsesaint.space/
- **Phase Covered:** Phase 5 (honest progression from Phases 1–4 toward `95%+`)

## 1. Overall Website Likeness

- **Overall desktop likeness (weighted, 11 verified sections):** **`88.5%`** *(unweighted mean: `88.5%`)*
- **Overall tablet likeness (6 locally captured sections, Low–Med confidence):** **`86.8%`** *(no live tablet ref captures)*
- **Overall mobile likeness (7 locally captured sections, Low confidence):** **`84.3%`** *(no live mobile ref captures)*
- **Overall website composite (`0.80 × Desktop + 0.20 × Verified Mobile`):** **`87.7%`** *(provisional until live mobile refs & Menu overlay are verified)*

### Progress Across All Phases (Weighted Desktop)

| Phase | Weighted Desktop | Delta vs Prior | Key Visual Drivers |
|---|---:|---:|---|
| Phase 1 (Imported baseline) | `71.8%` | — | Initial CraftAnything audit |
| Phase 2 (Stabilization & motion) | `73.0%` | `+1.2 pp` | Gate door, Hold button removed, `#turnCrossText` reveal |
| Phase 3 (Mask & Cinder Hall) | `77.6%` | `+4.6 pp` | Main Stage 4-mask pipeline, Cinder Hall CAD (`+22 pp`) |
| Phase 4 (Cross & THE MARK) | `82.5%` | `+4.9 pp` | Gunmetal cross (`+28 pp`), `THE MARK` smoke + ring (`+20 pp`) |
| **Phase 5 (Saint, Hero, Creed, Lineup, `stage_face`)** | **`88.5%`** | **`+6.0 pp`** (`+16.7 pp` vs P1) | Hero (`+17 pp`), Creed (`+11 pp`), Lineup (`+14 pp`), Main Stage `FS-001` (`+18 pp`) |

## 2. Automated Image Similarity Metrics (`1440 × 900`)

| Section | `PixSim%` | `SSIM%` | `ColorHist%` | `imgdiff` Layout (supp.) | Key Metric Jump |
|---|---:|---:|---:|---:|---|
| **Hero** | `86.9%` | **`50.4%`** | **`71.8%`** | **`58.1%` (`partly`)** | SSIM **2.1× higher** (`23.3% → 50.4%`), ColorHist **`+27.2 pp`** |
| **Creed** | `83.1%` | `20.2%` | **`84.8%`** | `45.3%` (`different`) | ColorHist **`+2.1 pp`**; true side-angle asset `404` on live |
| **Lineup** | **`93.5%`** | `26.3%` | `74.9%` | **`54.1%` (`partly`)** | PixSim **`+2.2 pp`**; 1-line headline + pure black rows |
| **Main Stage** | `82.5%` | `9.1%` | **`88.4%`** | `37.7%` (`different`) | ColorHist **`+4.8 pp`** vs P1; `SSIM`/`imgdiff` low purely due to 3-line vs 2-line headline & brighter upper rafters |

*Reminder: `/replica-diff` `imgdiff.py` ignores colour and is supplementary structural evidence only, combined with the 6-dimension visual rubric.*

## 3. Complete Page / Section-Wise Likeness Table

| # | Section | Weight | P1 | P4 | **P5 Desktop** | Tablet | Mobile | Confidence (D / M) | Largest Remaining Gap |
|---|---|---:|---:|---:|---:|---:|---:|---|---|
| 1 | Opening Gate (`#gate`) | 6% | 94% | 96% | **96%** *(carried)* | Unverified | Unverified | High / Unverified | Minor badge timing |
| 2 | Hero (`#hero`) | 12% | 68% | 71% | **`88%`** (`+17`) | 86% | 86% | High / Low | Faint vertical `streakMesh` edge on center forehead |
| 3 | Creed (`#creed`) | 6% | 72% | 72% | **`83%`** (`+11`) | Unverified | 80% | Medium / Low | Rotated front relief vs true side-profile pose |
| 4 | Lineup (`#lineup`) | 8% | 78% | 78% | **`92%`** (`+14`) | 89% | 88% | High / Low | Minor font spacing / row spacing delta |
| 5 | Timetable (`#nights2`) | 8% | 91% | 91% | **91%** *(carried)* | Unverified | Unverified | High / Unverified | Extra doors line & spray stroke |
| 6 | Turn (`#turn`) | 12% | 52% | 86% | **86%** *(carried)* | 86% | 78% | High / Low | Missing horizontal Saint→Cross glitch flash |
| 7 | Photo Spread (`#spread`) | 8% | 68% | 88% | **88%** *(carried)* | 86% | 86% | High / Low | `THE MARK` steel edge sheen slightly darker |
| 8 | Main Stage (`#stage`) | 12% | 58% | 74% | **`92%`** (`+18`) | 90% | 88% | High / Low | 3-line vs 2-line `#stageTitle` & brighter upper rafters |
| 9 | Cinder Hall (`#hall`) | 12% | 66% | 88% | **88%** *(carried)* | 84% | 84% | High / Low | Extra `.htag` row; `NAVE` label left of chimney |
| 10 | Tickets (`#tickets`) | 8% | 84% | 84% | **84%** *(carried)* | Unverified | Unverified | Medium / Unverified | Dotted oval vs thick dripping white spray (Phase 6) |
| 11 | FAQ & Footer | 8% | 86% | 86% | **86%** *(carried)* | Unverified | Unverified | Medium / Unverified | Info strip height & concept credit line (Phase 6) |
| 12 | Full-Screen Menu (`.menu`) | Excl. | Unv. | Unv. | **BUG FOUND** | — | — | Confirmed broken | `#menu.open` keeps `opacity: 0; visibility: hidden;` (Phase 6 S1 fix!) |

## 4. Path From `88.5%` → `95%+` (Phase 6 & 7)
1. **Fix `#menu.open` CSS visibility bug** (immediate S1 functional/visual fix).
2. **Tickets dripping white spray-paint oval** (`84% → 94%`, `+0.8 pp` weighted).
3. **Stage upper ceiling scrim & 2-line `#stageTitle`** (`92% → 97%`, `+0.6 pp` weighted) + **Hero streak edge shift** (`88% → 94%`, `+0.7 pp` weighted).
4. **Cinder Hall minor Nave/label polish** (`88% → 94%`, `+0.7 pp`) + **Turn horizontal glitch-flash burst** (`86% → 93%`, `+0.8 pp`) + **Creed darker right-edge silhouette** (`83% → 91%`, `+0.5 pp`).
5. **Live mobile reference captures** to upgrade mobile confidence from Low → High and close `95%+` honestly in Phase 7!
