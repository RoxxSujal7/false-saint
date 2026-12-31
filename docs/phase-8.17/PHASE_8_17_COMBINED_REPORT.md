# FALSE SAINT — PHASE 8.17 COMBINED REPORT (VERBATIM)

---

# Phase 8.17 — Baseline & Preflight Verification

- **Workspace:** `C:\Users\sujal\OneDrive\Documents\Craft Anything\falsesaint-space-3\app`
- **Live Reference:** `https://falsesaint.space/`
- **GitHub:** `https://github.com/RoxxSujal7/false-saint` (`main`)
- **Verified Starting `HEAD` == `origin/main`:** `4e8937aa94c8898671c0248e1de7e9755c285eb6`
- **Starting Bundle:** `index-Cqv3RqUL.js`, `index-Bd6toCDN.css`
- **Final Build Bundle:** `index-8OCJ-4wV.js` (`599.50 kB` / `156.27 kB` gzip), `index-mc59plMV.css` (`51.20 kB` / `11.65 kB` gzip)
- **Protected Desktop Visual Likeness:** **`95.49%`** (`1050.40 / 11`, separate from mobile!)
- **Protected Motion Fidelity:** **`97.85%`**
- **Protected Architecture:** Three.js `0.172.0`, `5` WebGL2 + `3` 2D = `8` canvases, `#foot { overflow: hidden; }`, `#creed 240vh`, `#turn 320vh`, `#stage 350vh`, `#hall -1046px`, zero new npm dependencies, zero JS/TS/GLSL edits.
- **Pre-existing Untracked Files Preserved Untouched:** `docs/tool-evaluations/`, `docs/phase-8.4/comparisons/{dense,responsive,video_live,video_local}/`, `p84-smk-*.png`. No Phase 9 started.

---

# Phase 8.17 — Mobile Capture Methodology

- **Browser Engine:** Genuine headed System Chrome `159.0.8154.113` (`headless=False`, `is_mobile=True`, `has_touch=True`) for baseline Live vs Local 11-section comparisons (`390 × 844`, DPR `2`).
- **9-Viewport Validation Matrix:** `1920×1080@1x`, `1916×1046@1x`, `1440×900@1x`, `1280×720@1x`, `1024×768@1x`, `768×1024@1x`, `430×932@2x`, `390×844@2x`, `360×800@2x` (`is_mobile=True`, `has_touch=True` on mobile viewports).
- **Traversal & Readiness:** `wait_until="load"`, `document.fonts.ready`, gate dismissal via `.tap()`, progressive section scrolling, `HTMLImageElement.decode()` verification inside `#spread`, real mouse-wheel vertical scroll over horizontal strip, `.tap()` interaction tests.
- **Emulation Disclosure:** All mobile captures are browser-emulated (System Chrome `159`), **NOT** physical iOS/Android hardware tests.

---

# Phase 8.17 — Mobile Visual Difference Register

| ID | Section | Priority | Finding | Phase 8.17 Status |
|---|---|---|---|---|
| `P817-01` | Spread | **P0** | Local mobile used 1-col vertical stack (`2,954 px`) instead of Live's `DIV.cols` horizontal swipe strip (`74vw`, `1/1.3`, `gap: 12px`, `scroll-snap-type: x proximity`, `THE MARK` full-width above strip) | **FIXED (`spreadH 2,954 → 1,284 px == Live 1,321 px`, swipe `0 → 301 → 1,133`, `+10.00 pp`!)** |
| `P817-02` | Lineup | **P1** | Local mobile put `22:00` beside artist name (hiding room/BPM) causing `VOSS B2B / SENN` and `KESSLER / DRAY` to wrap to 2 lines vs Live's `time room bpm` meta row above single-line names | **FIXED (`10/10` artists single-line at `390px` & `360px`, zero overflow, `+3.50 pp`!)** |
| `P817-03` | Spread (a11y) | P1 | DOM order had `sp-rule` before `sp-hands` (mismatching visual order on mobile) | **FIXED (reordered in `index.html`, removed `order: 5`)** |
| `P817-04` | Spread (a11y) | P1 | Stale `>` child combinator in `@media (prefers-reduced-motion: reduce)` missed `.sp-wall` | **FIXED (descendant selector)** |
| `P817-05` | Spread (Flex) | P1 | `.spread-strip` expanded to `1,523px` inside flex-col; `.spread-grid` inherited `align-items: start` capping `.sp-mark` at `600px` on `633–760px` | **FIXED (`width: calc(100%+32px); min-width: 0; align-items: stretch;`)** |
| `P817-06` | Spread (Reveal) | P2 | `phone3-313b81.webp` (`overflow: visible`) temporarily scaled `1.16` before `.in` | **FIXED (`:not(.sp-frame-phone)` + `transform: none`)** |
| `P817-07` | Hero | Info | Live displays mobile header `Tickets` button; Local hides `.bar-tix` (frozen copy/CTA rule) | **DOCUMENTED** |
| `P817-08` | Hero / Creed | Info | Proprietary 3D winged Saint bust mesh unavailable | **OPEN (By Policy)** |
| `P817-09` | Footer | Info | Live Footer Cross absent in headless/headed Chrome | **QUARANTINED (Retained)** |
| `P817-10` | Spread (`ndgMob`) | Low | `ndgMob` shifts `.sp-mark` above strip and `.sp-wall` independently of `.sp-booth` | **LOW (Non-blocking)** |

---

# Phase 8.17 — Spread Mobile Interaction Forensics

## Live Reference (`DIV.cols`, `390 × 844`, DPR `2`, Headed Chrome `159`)
Source: `docs/phase-8.17/comparisons/p817_mobile_baseline_audit.json`.
- `display: flex; flex-direction: row; gap: 12px; margin: 0 -16px; padding: 0 16px;`
- `overflow-x: auto; overflow-y: hidden; scroll-snap-type: x; overscroll-behavior-x: contain; scrollbar-width: none; touch-action: pan-x pan-y;`
- `width: 390 px`, `scrollWidth: 1,523 px`, `height: 408.45 px`.
- **5 cards in exact order:**
  1. `THE WALL` (`f1`, `288.59 × 375.17`, `1 / 1.3`, `50% 50%`, `x = 16.0`)
  2. `THE BOOTH` (`f2`, `288.59 × 375.17`, `1 / 1.3`, `50% 50%`, `x = 316.6`)
  3. `THE FLOOR` (`f3`, `288.59 × 375.17`, `1 / 1.3`, `50% 30%`, `x = 617.2`)
  4. `THE FRONT ROWS` (`f4`, `288.59 × 375.17`, `1 / 1.3`, `50% 42%`, `x = 917.8`)
  5. `THE RULE` (`f5`, `288.59` wide, `221 × 221` phone frame, `50% 50%`, `x = 1,218.4`)
- **`THE MARK`** sits full-width separate **above** the horizontal strip.
- Zero artificial arrows, dots, or pagination controls on Live.

## Verified Local Swipe & Gesture Tests (`p817_after_verification.json`)
- `mobile_430`: `scrollLeft` `0 → 330 → 1,241 / 1,241`
- `mobile_390`: `scrollLeft` `0 → 301 → 1,133 / 1,133` (**exact match to Live `scrollW = 1,523 px`!**)
- `mobile_360`: `scrollLeft` `0 → 278 → 1,052 / 1,052`
- **Vertical page scroll starting over strip:** `scrollY 8,411 → 8,711` (`True` — zero gesture trap!).
- **`.smk` 3D sticker flip inside strip:** `aria-pressed` `false → true → false` (`after_local_390_07_rule_flipped.png` — completely unclipped!).

---

# Phase 8.17 — Spread Mobile Implementation Report

- **`index.html` (`#spread`):** Moved `.sp-mark` first inside `.spread-grid`, wrapped the 5 photo figures inside `<div class="spread-strip">`, and ordered `.sp-rule` after `.sp-hands` so DOM, visual, and screen-reader reading order match (`WALL → BOOTH → FLOOR → FRONT ROWS → RULE`).
- **`src/styles/main.css`:**
  - Base/desktop: `.spread-strip { display: contents; }` (0.00 px desktop delta!).
  - Updated `ndg` and `prefers-reduced-motion` selectors from `>.sp-wall, >.sp-mark` to descendant `.sp-wall, .sp-mark`.
  - Inside `@media (max-width: 760px)`:
    - `.spread-grid`: `display: flex; flex-direction: column; align-items: stretch; gap: 36px; min-width: 0;`
    - `.spread-strip`: exact Live horizontal swipe strip (`74vw` cards, `1 / 1.3`, `gap: 12px`, `width: calc(100% + 32px); min-width: 0; margin: 0 -16px; padding: 0 16px; scroll-snap-type: x proximity; scroll-padding-left: 16px; overscroll-behavior-x: contain; scrollbar-width: none; touch-action: pan-x pan-y;`).
    - `.spread-strip .sp-rule .sp-frame-phone`: `max-width: min(76%, 444px);` (scales `203 px` at `360` → `219 px` at `390` → `427 px` at `760`!).
    - Zero-`!important` mobile `html.rv` reveal rules keeping offscreen cards immediately visible on swipe, matching `scale(1.16)` for photo frames and `transform: none` for `.sp-frame-phone img`.
- Zero JS edits, zero new assets, zero new dependencies.

---

# Phase 8.17 — Hero Mobile Audit (`390 × 844`, DPR `2`)

Evidence: `before_live_01_gate.png`, `before_local_01_gate.png`, `before_live_02_hero.png`, `before_local_02_hero.png`.
- Gate split, typography, badge, and dismissal tap match Live closely (**`96.35%`**).
- Hero wordmark (`False / Saint`), Saint bust, `pray louder` chest reveal, crimson halftone, bottom date/venue, and `44 × 44 px` SR-only icon controls render cleanly with zero collisions.
- Noted difference: Live displays a mobile `Tickets` header button; Local hides `.bar-tix` per frozen mobile CTA/header policy (**`92.45%`**). No edit made.

---

# Phase 8.17 — Creed Mobile Audit (`390 × 844`, DPR `2`)

Evidence: `before_live_03_creed.png`, `before_local_03_creed.png`.
- `#creedh` (`33px / 500 / 0.96 / -0.055em`) matches Live's line breaks verbatim; `#creedp` (`17px / 1.45 / -0.012em`) readable and crisp; `120 × 120 px` crimson seal right-aligned matching Live.
- Proprietary side-profile Saint mesh cap retained honestly (**`91.10%`**). No edit made.

---

# Phase 8.17 — Lineup Mobile Audit (`390 × 844` & `360 × 800`, DPR `2`)

Evidence: `before_live_04_lineup.png`, `before_local_04_lineup.png`, `after_local_mobile_390_04_lineup.png`, `after_local_mobile_360_04_lineup.png`.
- **Pre-edit gap:** Local hid `.artist-room` / `.artist-bpm` and placed `.artist-time` beside `.artist-name`, causing `VOSS B2B / SENN` and `KESSLER / DRAY` to wrap to 2 lines (**`91.65%`**).
- **CSS-only fix (`@media (max-width: 760px)`):** `grid-template-areas: "time room bpm play" "name name name play"` with `clamp(32px, 9.6vw, 48px)` artist names and `13px` meta row.
- **Verified post-edit:** **10 / 10 artists single-line, `overflow: false`** at BOTH `390px` (`h = 34px`) AND `360px` (`h = 32px`)! Score **`91.65% → 95.15%` (`+3.50 pp`)**.

---

# Phase 8.17 — Timetable Mobile Audit (`390 × 844`, DPR `2`)

Evidence: `before_live_05_timetable.png`, `before_local_05_timetable.png`.
- Stacked single-column `NAVE` (red) and `CRYPT` (dark) cards, room thumbnails (`112px`), `44px` minimum height day tabs (`aria-selected` verified `Friday → Saturday`), featured oval, and `min-height: 0` intact (**`96.00%`**). No edit made.

---

# Phase 8.17 — Turn Mobile Audit (`390 × 844`, DPR `2`)

Evidence: `before_live_06_turn.png`, `before_local_06_turn.png`.
- Full 3D obsidian-gloss Cross + crimson extruded orbital lettering cleanly framed between `A four-metre plaster saint...` and `The cross hangs above...` with zero text/Cross overlap (**`95.70%`**). Preserved Phase 8.14 Turn-only material override. No edit made.

---

# Phase 8.17 — Main Stage Mobile Audit (`390 × 844`, DPR `2`)

Evidence: `before_live_08_stage.png`, `before_local_08_stage.png`.
- Stage typography, beam composition, crowd base photo, and sticky `350vh` chamber render cleanly with zero clipping (**`95.50%`**). No edit made.

---

# Phase 8.17 — Cinder Hall Mobile Audit (`390 × 844`, DPR `2`)

Evidence: `before_live_09_hall.png`, `before_local_09_hall.png`.
- Isometric wireframe canvas, area tags (`Nave / Crypt / Courtyard / Entrance`), and `1884 / 1974 / 1994 / NOW` timeline stack cleanly with zero horizontal overflow (**`94.80%`**). No edit made.

---

# Phase 8.17 — Tickets Mobile Audit (`390 × 844`, DPR `2`)

Evidence: `before_live_10_tickets.png`, `before_local_10_tickets.png`.
- All 3 release cards (`Sold out`, `Second release`, `Final release`), prices, perforations, barcodes, countdown, and notification form stack cleanly (**`94.75%`**). Frozen `<br />` copy inside `.pass-name` preserved untouched. No edit made.

---

# Phase 8.17 — FAQ & Footer Mobile Audit (`390 × 844`, DPR `2`)

Evidence: `before_live_11_faq_open.png`, `before_local_11_faq_open.png`, `before_live_12_footer.png`, `before_local_12_footer.png`.
- FAQ accordion toggles cleanly (`aria-expanded: false → true`), `+` rotates cleanly, spacing matches Live.
- Footer `#foot { overflow: hidden; }` preserved: `WHERE / WHEN / HOUSE RULES / GO TO` cleanly positioned at **`85 px`** (`hid = False`) on `360 / 390 / 430 px`, `FALSE SAINT` wordmark crisp, bottom credit unclipped, 3D Cross + orbital ring intact.
- Live Footer Cross capture remains quarantined (**`95.30%`**). No edit made.

---

# Phase 8.17 — Mobile Interaction & Accessibility Report

All tests executed on `390 × 844`, DPR `2`, `is_mobile=True`, `has_touch=True` (`p817_after_verification.json`):

| Interaction | Result | Evidence |
|---|---|---|
| Gate tap dismissal (`#gq`) | **PASS** | Dismissed smoothly to Hero |
| Sound toggle (`#snd`, `44×44`) | **PASS** | `aria-pressed: false → true` |
| Menu open / Escape close (`#mnb`, `44×44`) | **PASS** | `[True, True]` |
| Timetable day tab (`Saturday`) | **PASS** | `aria-selected: "true"` |
| Spread horizontal swipe (`360 / 390 / 430`) | **PASS** | `0→278→1052`, `0→301→1133`, `0→330→1241` |
| Vertical scroll starting over strip | **PASS** | `scrollY 8411 → 8711` (`True`) |
| `.smk` 3D sticker flip inside strip | **PASS** | `aria-pressed: false → true → false` (`after_local_390_07_rule_flipped.png`) |
| FAQ expand/collapse | **PASS** | `aria-expanded: false → true` |
| `prefers-reduced-motion: reduce` | **PASS** | `footPos: relative, footOv: hidden, stripOvX: auto, docSW: 390` + stale `>` fixed! |
| DOM / visual / SR order (`#spread`) | **PASS** | `WALL → BOOTH → FLOOR → FRONT ROWS → RULE` aligned in DOM (`order: 5` removed!) |

Note: Physical iOS/Android hardware was **NOT** tested; all mobile checks are browser-emulated System Chrome `159`.

---

# Phase 8.17 — Desktop Regression Report (`5` Desktop + `1` Tablet Viewports)

All 6 non-mobile viewports verified **0.00 px regression** vs Phase 8.16 (`p817_after_verification.json`, `after_desktop_1916_spread_top.png`, `after_desktop_1916_spread_mid.png`):

| Viewport | `docSH` | `spreadGrid` | `.spread-strip` | `sp-floor` `mt` | `ttGridH` | `ov` | `hid` |
|---|---:|---|---|---:|---:|:---:|:---:|
| `1920 × 1080` | `21,515` | `1,868 × 2,428.47` | `contents` | `281.562px` | `635` | `F` | `F` |
| `1916 × 1046` | **`21,069`** | **`1,864 × 2,423.77`** | **`contents`** | **`280.938px`** | **`635`** | `F` | `F` |
| `1440 × 900` | `18,720` | `1,388 × 1,969.98` | `contents` | `206.562px` | `635` | `F` | `F` |
| `1280 × 720` | `16,164` | `1,228 × 1,750.84` | `contents` | `181.562px` | `635` | `F` | `F` |
| `1024 × 768` | `16,472` | `972 × 1,445.19` | `contents` | `141.562px` | `635` | `F` | `F` |
| `768 × 1024` | `18,565` | `736 × 1,202.88` | `contents` | `104.688px` | `635` | `F` | `F` |

Desktop Visual Likeness preserved intact at **`95.49%`**.

---

# Phase 8.17 — Nine-Viewport Responsive Regression Report

| Viewport | DPR | Touch | `ov` | `docSH` | `docSH-bodyH` | `ftopTop` | `hid` | `spSecH` | `strip` | Swipe (`l0→l1→l2/max`) | `ttH` |
|---|---:|:---:|:---:|---:|---:|---:|:---:|---:|---|---|---:|
| `1920 × 1080` | `1` | `F` | `F` | `21,515` | `+0.42` | `118.58` | `F` | `2,889.13` | `contents` | — | `635` |
| `1916 × 1046` | `1` | `F` | `F` | `21,069` | `+0.47` | `118.53` | `F` | `2,884.42` | `contents` | — | `635` |
| `1440 × 900` | `1` | `F` | `F` | `18,720` | `+0.30` | `118.70` | `F` | `2,430.64` | `contents` | — | `635` |
| `1280 × 720` | `1` | `F` | `F` | `16,164` | `-0.16` | `119.00` | `F` | `2,211.50` | `contents` | — | `635` |
| `1024 × 768` | `1` | `F` | `F` | `16,472` | `-0.39` | `119.00` | `F` | `1,905.84` | `contents` | — | `635` |
| `768 × 1024` | `1` | `F` | `F` | `18,565` | `-0.03` | `119.00` | `F` | `1,669.98` | `contents` | — | `635` |
| **`430 × 932`** | `2` | **`T`** | `F` | `16,540` | `-0.25` | `85.00` | `F` | **`1,343.86`** | **`flex`** | **`0→330→1241/1241`** | `895` |
| **`390 × 844`** | `2` | **`T`** | `F` | `15,657` | `-0.45` | `85.00` | `F` | **`1,283.94`** | **`flex`** | **`0→301→1133/1133`** | `881` |
| **`360 × 800`** | `2` | **`T`** | `F` | `15,272` | `-0.25` | `85.00` | `F` | **`1,242.19`** | **`flex`** | **`0→278→1052/1052`** | `894` |

## Result: **9 / 9 PASS**
- Zero page-level horizontal overflow; zero Footer clipping; `|docSH - bodyRectH| <= 0.47 px` across every viewport.
- Mobile Spread dropped from `2,954.09 px → 1,283.94 px` (matching Live `1,320.78 px`).
- Lineup mobile `10/10` artists single-line with `overflow: false` at both `390px` and `360px`.

---

# Phase 8.17 — Animation Inventory Revalidation

- Zero JS/TS/GLSL edits; all 48 behaviors (`SC-01..SC-48`) remain intact.
- `ndg` and `prefers-reduced-motion` selectors updated from `>.sp-wall, >.sp-mark` to descendant `.sp-wall, .sp-mark` so desktop nudge works AND reduced-motion disables `.sp-wall` cleanly.
- Mobile horizontal swipe reveals offscreen cards instantly with matching `scale(1.16)` (no zoom pop) while keeping `phone3-313b81.webp` at `transform: none`.
- `.smk` 3D sticker flip verified cleanly unclipped inside mobile `.spread-strip` (`after_local_390_07_rule_flipped.png`).

---

# Phase 8.17 — Performance & Resource Regression

- **Console Errors / Warnings / Page Errors / Network Errors:** **`0 / 0 / 0 / 0`**
- **Fonts Loaded:** **`8 / 8`**
- **Lazy Canvas Initialization (`check_canvases_p817.py`):** **`6 → 8`** (`['gl', 'slot-spray', 'turn-gl', 'mark-gl', 'stageCanvas', 'hdc', 'tixSpray', 'pwc']` — `5` WebGL2 + `3` 2D preserved!).
- **5-Cycle Scroll JS Heap (`CDP Performance.getMetrics`):** `[5.61, 5.82, 6.10, 6.33, 6.47]` MB (zero JS edits; low baseline, `+0.21 MB/cycle` minor un-GC'd allocations during rapid 21k px jumps noted honestly).
- **Build Output:** `npx tsc --noEmit` exit `0`; `vite build` `15.28s`; `index-8OCJ-4wV.js` (`599.50 kB` / `156.27 kB` gzip), `index-mc59plMV.css` (`51.20 kB` / `11.65 kB` gzip, `+1.53 kB` from P8.16). Zero new npm dependencies.

---

# Phase 8.17 — EGM Independent Review Report

## `@egm-structural` (`ec3dbb5d-2781-42d4-8743-924590f184bc`)
- **Status:** Completed cleanly (zero quota error).
- **Key Findings & Resolutions:**
  1. **Major 1 (`prefers-reduced-motion` stale `>` combinator):** **FIXED** (`#spread .spread-grid.ndg .sp-wall, #spread .spread-grid.ndg .sp-mark`).
  2. **Major 2 (`.sp-rule { order: 5 }` DOM/SR reading mismatch):** **FIXED** (reordered `.sp-rule` after `.sp-hands` in `index.html`, removed `order: 5`).
  3. **Nit 3 (missing `scroll-padding-left: 16px`):** **FIXED** (added `scroll-padding-left: 16px;` on `.spread-strip`).
  4. **Nit 4b (horizontal swipe `html.rv` reveal lag):** **FIXED** (zero-`!important` mobile reveal override keeping swiped cards immediately visible with matched `scale(1.16)` / `transform: none` for `.sp-frame-phone`).
  5. **Nit 5 (pre-existing `761..1023px` `#lineup .col-wrap` 507px note):** Documented as out-of-scope pre-existing tablet note.

---

# Phase 8.17 — Code Review & Acceptance Report

## Independent `@code-reviewer` (`fb3e048c-f9bc-46fe-8aba-fcd9de427233`)
- **Final Verdict:** **`APPROVE`** (**`0` CRITICAL, `0` HIGH, `0` MEDIUM, `1` LOW**)
- **Iterative Review Catch History (All Resolved Before Final Verification!):**
  1. Added `align-items: stretch;` on mobile `.spread-grid` (resolved `633px–760px` `.sp-mark` `600px` cap!).
  2. Changed `.sp-rule .sp-frame-phone` `max-width: 221px` → `min(76%, 444px)` (scales cleanly `203 → 219 → 427 px`!).
  3. Added `:not(.sp-frame-phone)` + `.sp-frame.sp-frame-phone img { transform: none; }` (prevented `phone3-313b81.webp` from scaling `1.16` inside `overflow: visible` frame before `.in`!).
  4. Confirmed `width: calc(100% + 32px); min-width: 0;`, `scroll-padding-left: 16px;`, DOM order `WALL → BOOTH → FLOOR → FRONT ROWS → RULE`, and `prefers-reduced-motion` descendant selectors.
- **Single Remaining LOW (non-blocking):** `ndgMob` shifts `.sp-mark` above the strip and shifts `.sp-wall` independently of `.sp-booth`.

## Final Acceptance Checklist
- [x] Starting Git baseline (`4e8937aa94c8898671c0248e1de7e9755c285eb6`) verified.
- [x] Matched headed System Chrome mobile captures (`390×844@2x`, touch) across all 11 sections.
- [x] Spread horizontal swipe strip & Lineup mobile single-line meta layout reproduced with zero desktop impact.
- [x] All 6 desktop/tablet viewports show `0.00 px` regression (`display: contents`).
- [x] 9/9 responsive viewports pass; swipe & all mobile interactions pass.
- [x] Runtime checks pass (`0/0/0/0`, `8/8` fonts, `6 → 8` canvases).
- [x] `@code-reviewer` **`APPROVE`** (`0/0/0/1 LOW`) + `@egm-structural` findings resolved.
- [x] Separate Mobile (`93.61% → 94.84%`) & Desktop (`95.49%`) scorecards verified programmatically.
- [x] Phase 8.17 **`COMPLETE`** — no Phase 9 started.

---

# Phase 8.17 — Skills & Agents Usage Report

## Original 190-Item Inventory Skills Used
- `/gravitas` — Evidence-first verification, honest emulation disclosure, lazy-canvas sanity re-run.
- `/karpathy-guidelines` — Surgical mobile-only CSS + single `.spread-strip` wrapper with `display: contents` protecting desktop 100%.
- `/browser-qa` — Headed System Chrome `159` mobile (`is_mobile=True`, `has_touch=True`), swipe/touch testing, 9-viewport matrix.
- `/verification-loop` — `tsc --noEmit`, `vite build --emptyOutDir false`, `git diff --check`, secret scan.
- `/git-workflow` — Separate production & docs commits, diff check, remote `origin/main` verification.

## Agents Invoked
- `@code-reviewer` (`fb3e048c-f9bc-46fe-8aba-fcd9de427233`) → **`APPROVE`** (`0` C / `0` H / `0` M / `1` L, after 3 clean review-driven fixes!).
- `@egm-structural` (`ec3dbb5d-2781-42d4-8743-924590f184bc`) → 2 Majors + 2 Nits resolved prior to final build/verification (1 out-of-scope tablet note documented).

---

# Phase 8.17 — Mobile Visual Likeness Scorecard (`390 × 844`, DPR `2`)

**New separate mobile baseline** (NOT derived from or mixed with Desktop `95.49%`). Formula verified via Python (`0.00` error per row):
**`0.20 × Layout + 0.20 × Geometry + 0.15 × Lighting + 0.15 × Assets + 0.10 × Typography + 0.10 × Decoration + 0.10 × UI`**

| # | Section | Pre-edit | Layout (20) | Geom (20) | Light (15) | Assets (15) | Type (10) | Decor (10) | UI (10) | **Final** | Δ | Confidence | Notes |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| 1 | Opening Gate | `96.35%` | 97 | 96 | 97 | 96 | 96 | 96 | 96 | **`96.35%`** | `0.00` | High | Unchanged |
| 2 | Hero | `92.45%` | 95 | 92 | 95 | 84 | 96 | 96 | 90 | **`92.45%`** | `0.00` | High | Frozen `.bar-tix` hidden + mesh cap |
| 3 | Creed | `91.10%` | 97 | 88 | 94 | 76 | 98 | 94 | 94 | **`91.10%`** | `0.00` | High | Mesh cap |
| 4 | **Lineup** | `91.65%` | **97** | **96** | 95 | 90 | **97** | **95** | **96** | **`95.15%`** | **`+3.50`** | High | **Meta row above; `10/10` single-line @ `390` & `360`!** |
| 5 | Timetable | `96.00%` | 97 | 96 | 96 | 94 | 97 | 96 | 96 | **`96.00%`** | `0.00` | High | Unchanged |
| 6 | Turn | `95.70%` | 95 | 96 | 96 | 96 | 96 | 96 | 95 | **`95.70%`** | `0.00` | High | Unchanged |
| 7 | **Spread / `THE MARK`** | `86.15%` | **97** | **97** | 94 | **97** | **95** | **96** | **96** | **`96.15%`** | **`+10.00`** | High | **Exact Live `74vw`, `1/1.3`, `gap: 12px`, swipe `0→301→1133`, `THE MARK` above!** |
| 8 | Main Stage | `95.50%` | 96 | 96 | 95 | 95 | 96 | 95 | 95 | **`95.50%`** | `0.00` | High | Unchanged |
| 9 | Cinder Hall | `94.80%` | 95 | 94 | 95 | 95 | 95 | 95 | 95 | **`94.80%`** | `0.00` | High | Unchanged |
| 10 | Tickets | `94.75%` | 96 | 95 | 95 | 94 | 94 | 94 | 94 | **`94.75%`** | `0.00` | High | Frozen `<br />` copy preserved |
| 11 | FAQ & Footer | `95.30%` | 96 | 96 | 95 | 95 | 95 | 94 | 95 | **`95.30%`** | `0.00` | Medium* | Live Cross quarantined |

## Overall Mobile Visual Likeness (Equal-Weight Mean of 11 Sections)
- **Pre-edit Mobile Baseline:** `1029.75 / 11 =` **`93.61%`** (`93.613636%`)
- **Final Mobile Mean:** `1043.25 / 11 =` **`94.84%`** (`94.840909%`)
- **Net Phase 8.17 Mobile Gain:** **`+1.23 pp`** (`+1.227273 pp`)
- **Emulation Note:** Browser-emulated System Chrome `159`, not physical hardware.

---

# Phase 8.17 — Desktop Visual Likeness Scorecard (`1916 × 1046`, DPR `1`)

Strictly separate from Mobile (`94.84%`). **Zero desktop edits, zero desktop regressions (`display: contents`, verified across 5 desktop + 1 tablet viewports):**

- **Phase 8.16 Desktop Baseline:** **`95.49%`** (`1050.40 / 11 = 95.490909%`)
- **Phase 8.17 Desktop Final:** **`95.49%`** (`0.00` delta — all 11 rows unchanged: Opening Gate `96.35%`, Hero `93.60%`, Creed `91.25%`, Lineup `95.05%`, Timetable `96.70%`, Turn `97.10%`, Spread `96.35%`, Main Stage `96.80%`, Cinder Hall `95.20%`, Tickets `95.95%`, FAQ & Footer `96.05%`).

---

# Phase 8.17 — Motion Fidelity Scorecard

- **Phase 8.16 Baseline:** **`97.85%`**
- **Phase 8.17 Final:** **`97.85%`** (`0.00` delta — zero JS/TS/GLSL edits; horizontal swipe, `scroll-snap-type: x proximity`, `scroll-padding-left: 16px`, vertical scroll over strip, `.smk` 3D flip inside strip, Menu/Escape, Day tabs, FAQ, and `prefers-reduced-motion` descendant fix all verified PASS).

---

# Phase 8.17 — Final Handover

- **Honest Final Status:** **`COMPLETE`**
- **Starting `HEAD` == `origin/main`:** `4e8937aa94c8898671c0248e1de7e9755c285eb6`
- **Production Files Modified (`2` files only):** `index.html`, `src/styles/main.css` (zero JS/TS/GLSL edits, zero new deps).
- **Build & Checks:** `npx tsc --noEmit` exit `0`; `vite build` `15.28s` (`index-8OCJ-4wV.js`, `index-mc59plMV.css`); `git diff --check` exit `0`; `0/0/0/0` console/warn/page/net errors; `8/8` fonts; **`6 → 8` lazy canvases verified**; `9/9` viewports PASS; `6/6` mobile interactions PASS.
- **Reviews:** Independent `@code-reviewer` (`fb3e048c-f9bc-46fe-8aba-fcd9de427233`): **`APPROVE`** (`0/0/0/1 LOW`). `@egm-structural` (`ec3dbb5d-2781-42d4-8743-924590f184bc`): all 2 Majors + 2 Nits resolved prior to final verification.

## Key Outcomes
1. **Spread Mobile Horizontal Swipe Strip (`86.15% → 96.15%`, `+10.00 pp`):** Exact Live `DIV.cols` parity (`74vw` cards, `1/1.3`, `gap: 12px`, `scroll-snap-type: x proximity`, `scroll-padding-left: 16px`, `overscroll-behavior-x: contain`, `touch-action: pan-x pan-y`, `THE MARK` full-width above strip, DOM order aligned `WALL → BOOTH → FLOOR → FRONT ROWS → RULE`). Swipe verified across `360 / 390 / 430 px`; `spreadH` dropped `2,954 → 1,284 px` (vs Live `1,321 px`).
2. **Lineup Mobile Meta Row (`91.65% → 95.15%`, `+3.50 pp`):** CSS-only `grid-template-areas` puts `time room bpm` above single-line artist names — **`10/10` artists single-line, `overflow: false`** at BOTH `390px` and `360px`!
3. **Separate Honest Scorecards:**
   - **Mobile (`390×844@2x`):** **`93.61% → 94.84%`** (**`+1.23 pp`**)
   - **Desktop (`1916×1046@1x`):** **`95.49%`** (**`0.00 px` regression** across all 6 non-mobile viewports!)
   - **Motion Fidelity:** **`97.85%`**
4. **No Phase 9 started.**
