# Phase 7 — Section-by-Section Fidelity Report

All edits were strictly surgical, evidence-driven, and confined to observed gaps from Phase 6 and the live/video reference captures.

## 1. Cinder Hall `NOW` Front-Gable Elevation (`#hall`, `12%` weight)

- **File modified:** `src/visuals/hallWireframe.ts`
- **Reference:** `docs/phase-5/video-forensics/keyframes/31_hall_now_front_74s_f2220.jpg`
- **Defect in Phase 6:** In `NOW` mode, back-wall wireframe trusses, chimney, dashed Crypt volume, courtyard benches, and 3 extra area labels bled transparently through the building, and the camera stayed at the wide isometric overview instead of zooming to the front gable.
- **Phase 7 Reconstruction:**
  - Added `nowHiddenGroup` (toggles trusses, nave floor/wire, crypt dashed volume/slab, courtyard/benches/walkway, chimney, and non-entrance labels off during `NOW`).
  - Added `nowOcclusionGroup` (solid `#000` gable `ExtrudeGeometry` occlusion shell + filled `#de122c` gothic cross centered on the front gable, visible only in `NOW` mode).
  - Updated camera interpolation (`zoomTarget = 1.84`, `orbitTarget = 1.18`, `heightTarget = 2.95`, `lookXTarget = 1.55`, `lookYTarget = 1.38`).
  - Refined the front double doorway to match `f2220`: black inner lower panels, glowing deep-crimson arched transom (`0x7c0b1e`), hairline center seam glow, and soft radial crimson floor spill.
  - Preserved accessible `.htag` interactive area pills and proper resource disposal (`nowHiddenGroup`, `nowOcclusionGroup`, `areaLabelSprites` cleared in `disposeSceneResources()`).
- **Result:** Verified cleanly in `p7-ok-1440-hall-now.png` (`year: "NOW"`, all 4 tags active) alongside unchanged `1884` overview (`p7-ok-1440-hall-1884.png`).

## 2. Lineup Lingering Saint & Hover Parity (`#lineup`, `8%` weight)

- **Files modified:** `src/visuals/saintStage.ts`, `src/styles/main.css`
- **Reference:** `11_lineup_hover_okonek_33s_f0990.jpg`, `p7-ref-390-lineup.png`
- **Phase 7 Reconstruction:**
  - Kept the dark crimson-rimmed Saint silhouette lingering softly behind Friday/Saturday rows (`dissolveStart = nights2Top - h * 1.05`, `dissolveEnd = nights2Top - h * 0.12`, `lineupDim = 1 - lineupEnter * 0.36`, `opacity *= 1 - lineupEnter * 0.28`) before dissolving out ahead of Timetable.
  - Updated `.artist-btn:hover` (`@media (hover: hover) and (pointer: fine)`): hovered artist row now illuminates `.artist-name` (`#fff` + `translateX(8px)`), `.artist-time`, `.artist-room`, `.artist-bpm`, and `.artist-play` all to `#fff` while sibling rows dim (`opacity: 0.28`).
- **Verification:** Confirmed via Playwright `getComputedStyle`: `hover: true`, `name: rgb(255, 255, 255)`, `time: rgb(255, 255, 255)`, `play: rgb(255, 255, 255)`, `tx: matrix(1, 0, 0, 1, 8, 0)` (`p7-ok-1440-lineup-hover.png`).

## 3. Timetable `NAVE` Guest Row Hover (`#nights2`, `8%` weight)

- **File modified:** `src/styles/main.css`
- **Reference:** `14_timetable_spray_40s_f1200.jpg`
- **Phase 7 Reconstruction:** Hovering `.room-nave .slot-guest-btn` turns both time and artist name pure `#fff` (no underline) and displays a right-aligned white `▶` indicator via `.room-nave .slot-item.slot-guest:has(.slot-guest-btn:hover)::after`.
- **Verification:** Pixel-accurate match captured in `p7-ok-1440-timetable-hover.png` (`23:30 ILSE BRANDT   ▶` alongside chalk spray oval on `04:00 KESSLER DRAY`).

## 4. Untouched Preserved Sections (Regression-Checked)

- **Opening Gate (`#gate`):** Preserved 50/50 split and `transitionend` closure.
- **Turn (`#turn`):** Preserved `VF-015` Saint→Cross scroll morph, faceted gunmetal cross, and hollow orbital ring (`p7-ok-1440-turn.png`).
- **Photo Spread & `THE MARK` (`#spread`):** Preserved layout, photography, and crimson sheen (`p7-ok-1440-spread.png`).
- **Main Stage (`#stage`):** Preserved alternating `stage_face`↔`stage_cross` LED wall film (`p7-ok-1440-stage-cross.png`).
- **Tickets (`#tickets`):** Preserved clockwise scroll-driven chalk spray arc, punch notches, and countdown (`p7-ok-1440-tickets.png`).
- **FAQ & Footer (`#faq`, `footer`):** Preserved 3-column borderless FAQ and honest `"False Saint – Concept festival recreation"` footer credit (`p7-ok-1440-faq.png`, `p7-ok-1440-footer.png`).
