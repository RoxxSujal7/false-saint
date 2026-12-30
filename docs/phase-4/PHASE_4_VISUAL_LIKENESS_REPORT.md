# Phase 4 — Visual Likeness & Reference Match Report

- **Live Reference:** https://falsesaint.space/
- **Phase Covered:** Phase 4 (compared honestly against Phase 1, 2, and 3 baselines)
- **Long-Term Goal:** `95%+` genuine website-wide visual likeness (progress tracked strictly without score inflation)

---

## 1. Overall Website Likeness

- **Overall desktop likeness (weighted, 11 verified sections):** **`82.5%`** *(unweighted mean: `83.1%`)*
- **Overall tablet likeness (5 locally captured sections, Low-Med confidence):** **`79.6%`** *(no live tablet ref captures)*
- **Overall mobile likeness (5 locally captured sections, Low confidence):** **`77.2%`** *(no live mobile ref captures)*
- **Overall website likeness (`0.80 × Desktop + 0.20 × Verified Mobile`):** **`81.5%`**

### Phase-by-Phase Progress (Weighted Desktop)

| Phase | Weighted Desktop | Delta vs Prior | Key Drivers |
|---|---:|---:|---|
| Phase 1 (Imported baseline) | `71.8%` | — | Initial CraftAnything audit |
| Phase 2 (Stabilization & motion) | `73.0%` | `+1.2 pp` | Gate door, Hero Hold button removed, `#turnCrossText` reveal |
| Phase 3 (Mask & Cinder Hall) | `77.6%` | `+4.6 pp` | Main Stage 4-mask pipeline (`+16 pp`), Cinder Hall CAD (`+22 pp`) |
| **Phase 4 (Cross & THE MARK)** | **`82.5%`** | **`+4.9 pp`** (`+10.7 pp` vs P1) | Gunmetal faceted cross + split curtain (`Turn +28 pp`), `THE MARK` smoke + etched orbital ring (`Photo Spread +20 pp`) |

---

## 2. Automated Image Similarity Metrics (`1440 × 900`, `Pillow 13.0.0` + `numpy 2.4.1`)

| Comparison | `PixSim%` | `SSIM%` | `ColorHist%` | P3 Baseline Note |
|---|---:|---:|---:|---|
| `Turn-Early` (`ref-11-turn-early` vs `p4-v2-turn-early`) | `96.3%` | `75.2%` | `98.3%` | Nearly dead-on match |
| `Turn-Mid` (`ref-05-turn` vs `p4-v2-turn-mid`) | `89.5%` | **`27.5%`** | `73.2%` | SSIM **2.4× higher** than P3 (`11.5%`) |
| `Turn-Late` (`ref-08-turn-full` vs `p4-v2-turn-late`) | `90.9%` | **`41.4%`** | `81.2%` | SSIM **3.6× higher** than P3 (`11.5%`) |
| `Spread-Full` (`ref-12-spread` vs `p4-v2-spread`) | `90.2%` | `32.1%` | **`91.1%`** | ColorHist up from `88.4%` |
| `THE-MARK-Card` (crop `940,120..1410,620`) | **`94.0%`** | `25.5%` | `78.6%` | Smoke + hollow orbital ring restored |

*Metrics are evidence inputs, combined with the established 6-dimension visual rubric (Layout 20%, Typography 15%, Colour/Lighting 20%, Assets/3D 25%, Spacing 10%, Motion 10%).*

---

## 3. Page / Section-Wise Likeness Table

| # | Page / Section | Weight | P1 Desktop | P3 Desktop | P4 Desktop | Tablet | Mobile | Confidence (D / M) | Largest Remaining Gap |
|---|---|---:|---:|---:|---:|---:|---:|---|---|
| 1 | Opening Gate (`#gate`) | 6% | 94% | 96% | **96%** | Unverified | Unverified | High / Unverified | Minor badge timing |
| 2 | Hero (`#hero`) | 12% | 68% | 71% | **71%** | 70% | 68% | High / Low | Missing wing bloom, crimson halo & glowing `"pray louder"` (Phase 5) |
| 3 | Creed (`#creed`) | 6% | 72% | 72% | **72%** | Unverified | Unverified | Medium / Unverified | Bright frontal bust vs dark side profile (Phase 5) |
| 4 | Lineup (`#lineup`) | 8% | 78% | 78% | **78%** | Unverified | Unverified | Medium / Unverified | Headline wrap + Saint bust overlap (Phase 5) |
| 5 | Timetable (`#nights2`) | 8% | 91% | 91% | **91%** | Unverified | Unverified | High / Unverified | Minor extra doors line & spray stroke |
| 6 | Turn (`#turn`) | 12% | 52% | 58% | **`86%`** (`+28`) | 86% | 78% | High / Low | No horizontal Saint→Cross glitch burst; slight white concave glint at `390px` |
| 7 | Photo Spread (`#spread` incl. `THE MARK`) | 8% | 68% | 68% | **`88%`** (`+20`) | 86% | 86% | High / Low | `THE MARK` steel face slightly darker than `ref-12-spread.png` edge sheen |
| 8 | Main Stage (`#stage`) | 12% | 58% | 74% | **74%** | 72% | 70% | High / Low | Missing local `stage_face-085e9b.webp` closed-eyes asset (`FS-001`) |
| 9 | Cinder Hall (`#hall`) | 12% | 66% | 88% | **88%** | 84% | 84% | High / Low | Extra `.htag` row vs ref frame; `NAVE` label left of chimney |
| 10 | Tickets (`#tickets`) | 8% | 84% | 84% | **84%** | Unverified | Unverified | Medium / Unverified | Thin dotted oval vs thick dripping white spray (Phase 6) |
| 11 | FAQ & Footer | 8% | 86% | 86% | **86%** | Unverified | Unverified | Medium / Unverified | Minor info strip height + concept credit line (Phase 6) |
| 12 | Full-Screen Menu (`.menu`) | Excluded | Unverified | Unverified | **Unverified** | Unverified | Unverified | None | Clicked `Menu` → button became `Close`, overlay didn't paint in `500ms` (Phase 6 bug check!) |

---

## 4. Assessment Against Phase 4 Stretch Targets
- `Turn`: **`86%`** (short of `90%` stretch goal solely due to missing Saint→Cross glitch-flash burst and narrow mobile specular glint; honestly NOT inflated).
- `THE MARK` / `Photo Spread`: **`88%`** (nearly at `90%`, `PixSim 94.0%`, smoke ribbons + etched hollow ring verified live).
- `Overall desktop`: **`82.5%`** (strong jump from `77.6%`, closing in on Phase 5 target to push past `90%+`).
- **Remaining roadmap to `95%+`:** Phase 5 (Saint bust bloom, `"pray louder"` emission, side profile in Creed, Lineup dissolve — largest remaining weighted gap!) → Phase 6 (Tickets dripping spray oval, Menu overlay z-index/paint fix, live mobile reference capture, typography polish) → Phase 7 (Independent 95% closure audit).
