# Phase 3 — Visual Likeness & Reference Match Report

- **Project:** False Saint — Underground Techno Festival
- **Live Reference:** https://falsesaint.space/
- **Phase Covered:** Phase 3 (compared against Phase 1 and Phase 2 baselines)
- **Measured Date:** 2026-12-30
- **Scope Note:** Visual likeness is measured **separately** from functional correctness, TypeScript/build health, accessibility, and WebGL lifecycle stability.

---

## 1. Overall Website Likeness

- **Overall desktop likeness (weighted, 11 verified sections):** **`77.6%`** *(unweighted mean: `78.7%`)*
- **Overall mobile likeness (3 locally captured sections, Low confidence):** **`74.0%`** *(9 remaining sections marked `Unverified` on mobile because no live mobile reference screenshots exist and no mobile captures were taken for those sections)*
- **Overall website likeness (`0.80 × Desktop + 0.20 × Verified Mobile`):** **`76.8%`**

### Progress Across Phases (Desktop Weighted)

| Phase | Weighted Desktop Likeness | Delta vs Prior | Key Visual Drivers |
|---|---:|---:|---|
| Phase 1 (Imported baseline) | `71.8%` | — | Initial CraftAnything audit baseline |
| Phase 2 (Stabilization & motion) | `73.0%` | `+1.2 pp` | Gate `720ms` door transition (`+2 pp`), Hero Hold button removed & stacking fix (`+3 pp`), `#turnCrossText` `0 → 22/22` reveal (`+6 pp`) |
| **Phase 3 (Mask & Cinder Hall)** | **`77.6%`** | **`+4.6 pp`** (`+5.8 pp` vs P1) | Main-stage 4-mask pipeline, beams & occlusion (`+16 pp`), Cinder Hall orthographic CAD architecture, 5 arches, chimney headroom & crisp labels (`+22 pp`) |

*Note: Phase 2 intermediate desktop figure is derived arithmetically from the unchanged Phase 1 captures plus the 3 sections modified in Phase 2: `71.8 + (2 × 0.06) + (3 × 0.12) + (6 × 0.12) = 73.0%`.*

---

## 2. Page / Section-Wise Likeness Breakdown

Single-page scroll experience (`/`), scored across all 12 distinct sections/overlays using the 6-dimension visual rubric below:

| # | Page / Section | Weight | P1 Desktop | P3 Desktop | Desktop Delta | P3 Mobile | Confidence (D / M) | Ref Screenshot | Local Screenshot |
|---|---|---:|---:|---:|---:|---:|---|---|---|
| 1 | Opening Gate (`#gate`) | 6% | 94% | **96%** | +2 pp | Unverified | High / Unverified | `docs/phase-1/screenshots/ref/01-gate.png` | `docs/phase-2/screenshots/p2-01-gate.png` |
| 2 | Hero (`#hero`) | 12% | 68% | **71%** | +3 pp | **68%** | High / Low | `docs/phase-1/screenshots/ref/ref-02-hero.png` | `docs/phase-2/screenshots/p2-02-hero.png` · `p2-resp-390-v2.png` |
| 3 | Creed (`#creed`) | 6% | 72% | **72%** | 0 pp | Unverified | Medium / Unverified | `docs/phase-1/screenshots/ref/ref-04-creed.png` | `docs/phase-1/screenshots/local/local-03-creed.png` |
| 4 | Lineup (`#lineup`) | 8% | 78% | **78%** | 0 pp | Unverified | Medium / Unverified | `docs/phase-1/screenshots/ref/ref-09-lineup.png` | `docs/phase-1/screenshots/local/local-04-lineup.png` |
| 5 | Timetable (`#nights2`) | 8% | 91% | **91%** | 0 pp | Unverified | High / Unverified | `docs/phase-1/screenshots/ref/ref-10-timetable.png` | `docs/phase-1/screenshots/local/local-05-timetable.png` |
| 6 | Turn — Metallic Cross (`#turn`) | 12% | 52% | **58%** | +6 pp | Unverified | High / Unverified | `docs/phase-1/screenshots/ref/ref-05-turn.png` | `docs/phase-2/screenshots/p2-06-turn-mid.png` |
| 7 | Photo Spread (`#spread`) | 8% | 68% | **68%** | 0 pp | Unverified | Medium / Unverified | `docs/phase-1/screenshots/ref/ref-12-spread.png` | `docs/phase-1/screenshots/local/local-07-spread.png` |
| 8 | Main Stage Film (`#stage`) | 12% | 58% | **74%** | +16 pp | **70%** | High / Low | `docs/phase-1/screenshots/ref/ref-06-stage.png` | `docs/phase-3/screenshots/p3-m1-stage-v3.png` · `p3-resp-390-stage.png` |
| 9 | Cinder Hall (`#hall`) | 12% | 66% | **88%** | +22 pp | **84%** | High / Low | `docs/phase-1/screenshots/ref/ref-07-hall.png` | `docs/phase-3/screenshots/p3-m3-hall-nave-final.png` · `p3-resp-390-hall.png` |
| 10 | Tickets (`#tickets`) | 8% | 84% | **84%** | 0 pp | Unverified | Medium / Unverified | `docs/phase-1/screenshots/ref/ref-13-tickets.png` | `docs/phase-1/screenshots/local/local-10-tickets.png` |
| 11 | FAQ & Footer (`#faq`, `footer`) | 8% | 86% | **86%** | 0 pp | Unverified | Medium / Unverified | `docs/phase-1/screenshots/ref/ref-15-faq.png` | `docs/phase-1/screenshots/local/local-11-faq-foot.png` |
| 12 | Full-Screen Menu (`.menu`) | Excluded | Unverified | **Unverified** | — | Unverified | None | `docs/phase-1/screenshots/ref/ref-03-menu.png` | No local capture |

- **Weight sum:** `0.06 + 0.12 + 0.06 + 0.08 + 0.08 + 0.12 + 0.08 + 0.12 + 0.12 + 0.08 + 0.08 = 1.00`.
- **Rationale:** The 4 flagship 3D/WebGL centrepieces (`Hero`, `Turn`, `Main Stage`, `Cinder Hall`) each carry `12%` (`48%` total); content/visual spreads (`Lineup`, `Timetable`, `Photo Spread`, `Tickets`, `FAQ & Footer`) carry `8%` each (`40%` total); compact transition/copy sections (`Opening Gate`, `Creed`) carry `6%` each (`12%` total).
- **Mobile note:** `docs/phase-1/screenshots/ref/` contains only `1440 × 900` desktop captures. Mobile scores (`Hero 68%`, `Main Stage 70%`, `Cinder Hall 84%`) reflect visual fidelity of local `390 × 844` captures against the desktop aesthetic, layout discipline, and zero-overflow responsiveness — hence **Low confidence** until live mobile reference captures are taken.

---

## 3. Automated Image Similarity Measurements (Desktop `1440 × 900`)

Measured directly with Python (`Pillow 13.0.0`, `numpy 2.4.1`) resized to `360 × 225`:
- **`PixSim%`:** `100 × (1 − MAD / 255)` (inflated by shared black backgrounds — never used alone as a likeness score).
- **`SSIM%`:** Windowed luminance SSIM (`15 × 15` blocks; sensitive to slight scroll offsets and animation phase).
- **`ColorHist%`:** 32-bin RGB histogram intersection similarity.

| Section | Phase | `PixSim%` | `SSIM%` | `ColorHist%` | Notes |
|---|---|---:|---:|---:|---|
| Opening Gate | P1 → Cur | `94.6 → 96.1` | `74.2 → 81.9` | `97.1 → 98.6` | Measurable improvement |
| Hero | P1 → Cur | `85.5 → 85.0` | `26.1 → 23.3` | `44.3 → 44.6` | Low `ColorHist%` confirms missing bright pink/white glow & haze |
| Creed | P1 | `82.9` | `21.8` | `82.7` | Scroll offset + frontal bust vs side silhouette |
| Lineup | P1 | `91.3` | `35.1` | `87.0` | Strong structure; right-side Saint bust differs |
| Timetable | P1 | `87.4` | `31.3` | `84.8` | Very strong structural & color match |
| Turn (Cross) | P1 → Cur | `87.9 → 87.3` | `14.7 → 11.5` | `79.1 → 79.0` | Different rotation phase + gunmetal/text ring mismatch |
| Photo Spread | P1 | `92.7` | `39.1` | `88.4` | `THE MARK` card diverges sharply |
| Main Stage | P1 → Cur | `84.9 → 82.7` | `17.5 → 10.1` | `83.6 → 85.8` | `ColorHist%` improved (`+2.2`); `SSIM%` low because ref has closed-eye `stage_face` vs local open-eye marble face + slightly taller headline wrap |
| Cinder Hall | P1 → Cur | `95.4 → 96.5` | `58.8 → 63.8` | `95.0 → 97.5` | Strong improvement across **all 3 metrics** |
| Tickets | P1 | `86.6` | `30.3` | `91.4` | Strong layout & palette match |
| FAQ & Footer | P1 | `90.8` | `55.1` | `96.6` | Strong structural & palette match |

*These pixel metrics are **evidence inputs**, not the likeness percentage itself. Expert visual inspection across all 6 rubric dimensions (Layout 20%, Typography 15%, Colour/Lighting 20%, Assets/3D 25%, Spacing 10%, Motion 10%) corrects for black-background inflation and scroll-offset noise.*

---

## 4. Per-Section Justification (Why Each Section Received Its Score)

1. **Opening Gate (`96%` desktop):** Near-identical split crimson/black layout, condensed display typography, icons, and copy. Small deduction for minor cycling badge timing difference and font micro-spacing.
2. **Hero (`71%` desktop, `68%` mobile):** Wordmark, dates, ticket CTA, and winged bust silhouette align well, and Phase 2 removed the unrequested Hold button and fixed mobile stacking. Major visual deductions: missing radial crimson/magenta atmospheric haze behind bust, missing white-hot rim bloom on wings/temple, missing glowing neon white `"pray louder"` graffiti emission, and missing film grain.
3. **Creed (`72%` desktop):** Display copy, circular venue stamp, and body column match closely. Major deduction: reference places a dark moody side-profile Saint silhouette behind the copy, whereas the local capture shows a bright frontal red bust behind the right text block. *(Note: Phase 1 local capture also showed the stuck `ENTER` cursor, fixed in Phase 2.)*
4. **Lineup (`78%` desktop):** Exact 5/5 Friday rows, BPM, room labels, `LIVE` tag, and `▶ PLAY` affordance match well. Deductions: headline wraps to 2 lines locally vs 1 line in ref, bright frontal red Saint bust behind right side instead of minimal dark backdrop, and missing lineup dissolve.
5. **Timetable (`91%` desktop):** Split crimson/black `NAVE` and `CRYPT` cards, inset photos, bold typography, and circled `KESSLER DRAY` highlight closely match the reference. Minor extra `DOORS 22:00 · LAST ENTRY 02:00` line and slightly thinner spray circle stroke.
6. **Turn — Metallic Cross (`58%` desktop):** Lowest-scoring section on the site (scheduled for Phase 4). Reference features a sleek dark-gunmetal beveled cross with specular white/red sweep, thin perspective orbital text ring, deep burgundy mist vignette, and razor-thin split seam. Local shows a red vertical-striped cross and thick boxy extruded `FALSE SAINT` ring on flat black. Phase 2's `#turnCrossText` reveal fix (`0 → 22/22`) added `+6 pp`.
7. **Photo Spread (`68%` desktop):** `THE WALL` photograph aligns well (slightly darker framing), while `THE MARK` card is substantially different: ref shows a luminous cross + orbital wireframe `FALSE SAINT` ring in crimson smoke; local shows a bare dark glossy cross on solid black without ring or smoke.
8. **Main Stage Film (`74%` desktop, `70%` mobile):** Phase 3's exact 4-mask pipeline (`hall_m6`, `hall_mask`, `hall_bm6`, `hall_fr6`), `<= 0.8 px` fixture/DJ alignment, `12 × 7` LED cabinet seams, crisp white beams, and crowd occlusion raised likeness by `+16 pp`. Remaining deduction is strictly the missing original **`stage_face-085e9b.webp`** closed-eyes cracked-stone face (substituted locally with angled open-eye `ph_wall3-935094.webp`), plus tighter 2-line headline in ref vs 3-line wrap locally and slightly brighter upper truss lighting.
9. **Cinder Hall (`88%` desktop, `84%` mobile):** Highest gain in Phase 3 (`+22 pp`) and highest metric agreement (`PixSim 96.5%`, `SSIM 63.8%`, `ColorHist 97.5%`). True orthographic CAD projection, 5 arched windows, white courtyard perimeter + 3 benches, tall chimney with clean headroom, gable cross, crisp labels, and spotless `1884` timeline match closely. Deductions: Nave floor crimson highlight active by default vs Crypt-only in `ref-07-hall.png`, extra bottom-left `.htag` button row (`Nave / Crypt / Courtyard / Entrance`) absent in the ref screenshot, and `NAVE` label sits left of chimney rather than slightly right.
10. **Tickets (`84%` desktop):** 3-card layout, colors, pricing, countdown, barcodes, and copy match closely. Main visual deduction: `SECOND RELEASE` uses a thinner dashed/dotted white oval locally instead of the thick dripping hand-painted spray-paint oval in the reference.
11. **FAQ & Footer (`86%` desktop):** Exact 2-column crimson `+` FAQ grid, `20/21 Aug 2027` / `Cinder Hall` row, and monumental `FALSE SAINT` footer wordmark. Minor extra 4-column info strip height and intentional honest credit line (`Concept festival recreation`).
12. **Full-Screen Menu (`.menu`):** `Unverified` — reference screenshot exists (`ref-03-menu.png`), no matching local capture taken in Phases 1–3.

---

## 5. Biggest Remaining Visual Differences (Prioritized)

1. **`Turn` Metallic Cross & Orbital Ring (`58%` — Phase 4 target):** Coarse red vertical-striped cross geometry and thick extruded `FALSE SAINT` band vs sleek dark-gunmetal beveled cross, specular lighting sweep, and burgundy mist vignette.
2. **Hero Saint Glow, Bloom & `"pray louder"` Emission (`71%` — Phase 5 target):** Missing radial crimson/magenta ambient halo behind the bust, bright white-hot rim bloom on wings, and neon-white glowing `"pray louder"` chest graffiti + subtle film grain.
3. **`Photo Spread` — `THE MARK` Card (`68%` — Phase 4/5 target):** Bare glossy cross on pure black vs misty crimson haze + wireframe orbital `FALSE SAINT` ring.
4. **Main Stage Closed-Eyes Face Asset (`74%` — Asset blocker for `FS-001`):** Missing local `stage_face-085e9b.webp` cracked-stone closed-eyes face (currently showing angled open-eye `ph_wall3-935094.webp`).
5. **Creed & Lineup Backdrop Saint Composition (`72%` / `78%` — Phase 5 target):** Bright frontal red bust behind text vs moody dark side-profile silhouette (`Creed`) / minimal dark background (`Lineup`) + 2-line headline wrap.
6. **Tickets Spray-Paint Oval & Typography Polish (`84%` — Phase 6 target):** Thin dotted oval locally vs thick dripping hand-painted white spray oval on `SECOND RELEASE`.
7. **Unverified Coverage Gaps:** No live mobile reference screenshots (`390×844`) and no local full-screen `.menu` overlay screenshot yet.
