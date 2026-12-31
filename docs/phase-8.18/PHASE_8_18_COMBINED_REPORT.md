# FALSE SAINT — PHASE 8.18 COMBINED REPORT (VERBATIM)

Concatenation of all 29 individual Phase 8.18 reports without truncation.

---


<!-- BEGIN PHASE_8_18_BASELINE.md -->

# Phase 8.18 — Baseline & Repository Preflight

- **Project:** False Saint — Underground Techno Festival
- **Workspace:** `C:\Users\sujal\OneDrive\Documents\Craft Anything\falsesaint-space-3\app`
- **Live Reference:** `https://falsesaint.space/`
- **GitHub Remote:** `https://github.com/RoxxSujal7/false-saint` (`main`)
- **Local Preview:** `http://localhost:4173/` (existing `vite preview --port 4173 --strictPort`, daemon `task-4900`)
- **Expected Prompt Baseline:** `88717f4a9069812a5b1bce65bced785aeea81a76`
- **Actual Verified Starting `HEAD == origin/main`:** `271769d2304871444593d5a459b827f1dd78cd3c`
  - **Transparent Delta Disclosure:** Commit `271769d` is a direct child of `88717f4` and ONLY added the user-requested `docs/PHASE_8_14_TO_8_17_COMBINED_REPORT.md` (zero production source changes relative to `88717f4`). Proceeding transparently from `271769d`.
- **Pre-existing Untracked Files Preserved Untouched:** `docs/tool-evaluations/`, `docs/phase-8.4/comparisons/{dense,responsive,video_live,video_local}/`, `docs/phase-8.4/comparisons/p84-smk-*.png`.
- **Protected Baselines (Strictly Separate):**
  - Desktop (`1916×1046@1x`): **`95.49%`**
  - Mobile (`390×844@2x`, emulated Chrome): **`94.84%`**
  - Motion (`SC-01..SC-48`): **`97.85%`**
  - Three.js: `0.172.0` (unchanged)
  - Scope: Phase 8.18 ONLY. No Phase 9 started.


<!-- END PHASE_8_18_BASELINE.md -->

---


<!-- BEGIN TABLET_CAPTURE_METHODOLOGY.md -->

# Phase 8.18 — Tablet Capture Methodology

- **Browser Engine:** Headed System Chrome `159.0.8154.113` (Live and Local matched on Chrome `159.0.8154.113` / `159.0.8154.113`).
- **Anti-Occlusion Flags (final verification pass):** `--disable-background-timer-throttling`, `--disable-renderer-backgrounding`, `--disable-backgrounding-occluded-windows`.
- **Canonical Tablet Viewport:** `768 × 1024`, DPR `1`, `has_touch=True`.
- **Primary Comparison Viewports:** `768×1024@1x`, `800×1180@1x`, `834×1112@2x`, `912×1368@2x`, `960×1200@1x`, `1023×768@1x`, `1024×768@1x`, plus landscape `1180×820@1x` and exact boundaries `759/760/761` & `1022/1023/1024`.
- **Readiness Protocol:** Wait for `document.fonts.ready` (`8/8` loaded), progressive scroll to initialize all lazy scenes & images (`13/13` decoded, `bad=[]`), dual `requestAnimationFrame` settlement before screenshots.
- **Transparency & Reproducibility Note:** In the warm-context multi-viewport sweep (`verify_p818_sweep.py`), `window.scrollY` was not reset to `0` before every resize step (so `hwmTop` reflects the active scroll offset inside `tabletMatrix` and `desktopControls`; `shortHeroChecks` explicitly scrolled to `0` and verified `hwmTop=76 > barBot=72`, `hwmBot=528 < hbTop=546.8`). Final `after_local_768_*.png` captures after clicking Lineup row 1 also intentionally show the docked `#plr` audio bar (`Odile Varga`).
- **Artifacts:** `docs/phase-8.18/comparisons/{before_live_*,before_local_*,after_local_*,control_*,p818_breakpoint_matrix.json,p818_tablet_768_meta.json,p818_after_results.json,p818_tablet_scorecard.json}`.


<!-- END TABLET_CAPTURE_METHODOLOGY.md -->

---


<!-- BEGIN BREAKPOINT_FORENSIC_REPORT.md -->

# Phase 8.18 — Breakpoint Transition Forensic Report

## Exact Pre-Fix Live vs Local Breakpoint Matrix
| Key | Live docSH | Pre Local docSH | Live luOv/luH | Pre Local luOv/luH | Live spGH | Pre Local spGH | Live tixH | Pre Local tixH | Live faqH | Pre Local faqH |
|---|---:|---:|---|---|---:|---:|---:|---:|---:|---:|
| `b_759` | `21333` | `18134` | `False` / `1577.9` | `False` / `1550.9` | `860.9` | `1827.5` | `1660.0` | `1722.9` | `288.0` | `332.0` |
| `b_760` | `21334` | `18137` | `False` / `1577.9` | `False` / `1550.9` | `862.0` | `1829.8` | `1660.0` | `1722.9` | `288.0` | `332.0` |
| `b_761` | `20190` | `18582` | `False` / `1113.5` | `True` / `1905.3` | `1879.9` | `1219.6` | `1329.9` | `1722.9` | `180.0` | `199.3` |
| `t_768x1024` | `20222` | `18565` | `False` / `1124.7` | `True` / `1905.3` | `1894.3` | `1202.9` | `1330.0` | `1722.9` | `180.0` | `199.3` |
| `t_800x1180` | `22374` | `20177` | `False` / `1159.2` | `True` / `1905.3` | `1960.4` | `1239.1` | `1330.5` | `1722.9` | `180.0` | `199.3` |
| `t_834x1112` | `21581` | `19528` | `False` / `1167.5` | `True` / `1905.3` | `2008.2` | `1277.5` | `1331.0` | `1722.9` | `180.0` | `199.3` |
| `t_912x1368` | `25251` | `22313` | `False` / `1245.0` | `True` / `1905.3` | `2169.3` | `1365.8` | `1341.9` | `1735.6` | `180.0` | `199.3` |
| `t_960x1200` | `23253` | `20568` | `False` / `1255.1` | `True` / `1905.3` | `2267.1` | `1420.0` | `1354.2` | `1750.6` | `180.0` | `199.3` |
| `b_1022` | `17034` | `16257` | `False` / `1218.4` | `True` / `1905.3` | `2390.8` | `1465.5` | `1374.2` | `1776.0` | `180.0` | `199.3` |
| `t_1023x768` | `17037` | `16259` | `False` / `1218.6` | `True` / `1905.3` | `2392.7` | `1466.7` | `1374.5` | `1776.3` | `180.0` | `199.3` |
| `t_1024x768` | `15215` | `16472` | `False` / `1218.8` | `False` / `1598.7` | `1353.2` | `1445.2` | `701.0` | `764.0` | `180.0` | `164.0` |
| `l_1180x820` | `16432` | `17338` | `False` / `1328.2` | `False` / `1605.7` | `1544.4` | `1628.8` | `704.2` | `764.0` | `180.0` | `164.0` |

## Critical Boundaries Verified
1. **`759px → 760px → 761px` (Mobile ↔ Tablet cutover):**
   - Both Live and Local switch identically at `760px → 761px` (`#spread .spread-strip`: `flex → contents`, `#creed`: `170vh → 240vh`, `#tickets .passes`: `1 → 2` columns, `#nights2 .tt-grid`: `1 → 2` columns, `#faq .faq-list`: `1 → 2` columns).
   - Post-fix `760×1024`: `luTrack5 = null` (expected 4-column mobile `.artist-btn` grid; sanitized from `NaN` to RFC 8259 `null`), `spGH = 1811px`, `tixH = 1722.9px`, `faqH = 332px`, `ov = false`.
   - Post-fix `761×1024`: `luTrack5 = 80px`, `luOv = false`, `spGH = 1935.9px`, `tixH = 1135.3px`, `faqH = 164px`, `ttH = 440px`, `ov = false`.
2. **`820px → 821px` (Hero vertical ↔ horizontal wordmark cutover):**
   - Matches `src/visuals/saintStage.ts:875,942` (`w <= 820`) identically.
   - `761–820px` override uses `top: max(9.5%, 76px); bottom: max(10%, 92px); font-size: clamp(112px, 22vw, 184px);`.
3. **`1022px → 1023px → 1024px` (Tablet ↔ Desktop cutover):**
   - Post-fix `1023×768`: `tixColCount = 2` (`1170.9px`), `luTrack5 = 80px`, `ttH = 440px`, `ttTrack1 = 77.7px >= maxTime 72.6px`, `spGap = 56px 14.322px`, `ov = false`.
   - Post-fix `1024×768`: `tixColCount = 3` (`764px`), `luTrack5 = 92px`, `ttH = 635px`, `ttTrack1 = 146px`, `spGap = 96px 22px`, `sp-wall AR = 1.52`, `ov = false`.

## Post-Fix Responsive Matrix (`759–1180px`)
| Viewport | Ov | docSH | luOv | luMaxH | t5 | ttH | ttOv | t1 / maxTime | spGH | smk (rx, ry) | tixH | faqH |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|
| `759x1024` | `False` | `18116` | `False` | `44.2px` | `null (4-col mobile)` | `452.7px` | `False` | `88 / 84.3px` | `1808.8px` | `(0.48, 0.355)` | `1722.9px` | `332px` |
| `760x1024` | `False` | `18118` | `False` | `44.2px` | `null (4-col mobile)` | `452.7px` | `False` | `88 / 84.3px` | `1811px` | `(0.48, 0.355)` | `1722.9px` | `332px` |
| `761x1024` | `False` | `17859` | `False` | `35px` | `80px` | `440px` | `False` | `70 / 54px` | `1935.9px` | `(0.48, 0.355)` | `1135.3px` | `164px` |
| `768x1024` | `False` | `17878` | `False` | `35.3px` | `80px` | `440px` | `False` | `70 / 54.5px` | `1951.2px` | `(0.48, 0.355)` | `1135.3px` | `164px` |
| `800x1180` | `False` | `19513` | `False` | `36.8px` | `80px` | `440px` | `False` | `70 / 56.8px` | `1996.6px` | `(0.48, 0.355)` | `1135.3px` | `164px` |
| `834x1112` | `False` | `18917` | `False` | `38.4px` | `80px` | `440px` | `False` | `70 / 59.2px` | `2071px` | `(0.48, 0.355)` | `1135.3px` | `164px` |
| `912x1368` | `False` | `21815` | `False` | `41.9px` | `80px` | `440px` | `False` | `70 / 64.7px` | `2241.8px` | `(0.48, 0.355)` | `1143.8px` | `164px` |
| `960x1200` | `False` | `20138` | `False` | `44.2px` | `80px` | `440px` | `False` | `73 / 68.2px` | `2346.8px` | `(0.48, 0.355)` | `1153.8px` | `164px` |
| `1022x768` | `False` | `15909` | `False` | `44.2px` | `80px` | `440px` | `False` | `77.7 / 72.5px` | `2482.5px` | `(0.48, 0.355)` | `1170.7px` | `164px` |
| `1023x768` | `False` | `15912` | `False` | `44.2px` | `80px` | `440px` | `False` | `77.7 / 72.6px` | `2484.6px` | `(0.48, 0.355)` | `1170.9px` | `164px` |
| `1024x768` | `False` | `16467` | `False` | `57px` | `92px` | `635px` | `False` | `146 / 86.3px` | `1428.2px` | `(0.48, 0.355)` | `764px` | `175.8px` |
| `1180x820` | `False` | `17321` | `False` | `57px` | `92px` | `635px` | `False` | `146 / 99.5px` | `1611.8px` | `(0.48, 0.355)` | `764px` | `164px` |


<!-- END BREAKPOINT_FORENSIC_REPORT.md -->

---


<!-- BEGIN TABLET_VISUAL_DIFFERENCE_REGISTER.md -->

# Phase 8.18 — Tablet Visual Difference Register

| ID | Section | Severity | Classification | Pre-Fix Discrepancy | Resolution | Status |
|---|---|---|---|---|---|---|
| TD-001 | Lineup | P0 | Genuine Discrepancy | `#lineup .col-wrap { max-width: 507px; }` squeezed rows to `475px`, causing `+173px` overflow (`sw=648/cw=475`) & 2-line wrapping across `761–1023px`. | Tablet-only `#lineup .col-wrap { max-width: 100%; }`, heading capped at `66%`, compact tracks `64px minmax(0,1fr) 68px 82px 80px`, single-line `clamp(32px,5vw,48px)`. | **FIXED** |
| TD-002 | Spread | P0 | Genuine Discrepancy | Local kept 3-col desktop grid on `761–1023px`, shrinking `.sp-booth`/`.sp-floor` to tiny cards (`spGH=1202.9px` vs Live `1894.3px`). | Exact Live 2-col tablet grid (`sp-wall` 1:1 `1/7`, `sp-mark` `7/13`, `sp-booth` 4:5 `1/7`, `sp-floor` 4:5 `7/13` mt `31.25%`, `sp-hands` 16:9 `1/13`, `sp-rule` `25%` phone + copy). | **FIXED** |
| TD-003 | Tickets | P0 | Genuine Discrepancy | Local collapsed `.passes` to `1fr; max-width: 560px` (`tixH=1722.9px`) vs Live 2-col + full-width Release 03 (`1330.0px`). | Exact Live `repeat(2, minmax(0,1fr))`, `gap: 12px`, `.pass-future { grid-column: 1 / -1; min-height: 400px; }`, `.pass { min-height: 560px; }`. | **FIXED** |
| TD-004 | Timetable | P1 | Genuine Discrepancy | Side-by-side `366px` cards wrapped guest names to 2 lines & clipped `LIVE` inside chalk oval (`ttH=635px` vs Live `430.8px`). | Compact tablet tracks (`clamp(70px,7.6vw,80px) minmax(0,1fr)`), `clamp(23px,3.2vw,34px)`, `min-height: 440px`. Avoids Live's `VOSS B2B SEI` clip bug. | **FIXED** |
| TD-005 | FAQ | P1 | Genuine Discrepancy | `.faq-cols { max-width: 476px; }` squeezed 2-col FAQ to `198px 198px` (`faqH=199.3px`). | Exact Live full-width `#faq .faq-cols { max-width: 100%; padding: 0 16px; }` & 2-col `.faq-list` (`faqH=164.0px`). | **FIXED** |
| TD-006 | Hero | P1 | Genuine Discrepancy | `.hero-wordmark` `top: 7%` slightly clipped `False` under `#bar` at `761–820px`. | Tablet-only `top: max(9.5%, 76px); bottom: max(10%, 92px); font-size: clamp(112px,22vw,184px);`. | **FIXED** |
| TD-007 | Spread `.smk` | P1 | Code Review Catch | Narrowed `174px–237px` phone frame shifted clamped `64px` sticker `+7.4%` right/down & scaled flip to `68%`. | Re-centered `#spread .sp-rule .smk { top: 35.5%; margin-left: 0; transform: translate(-50%,-50%) rotate(-9deg); --fs: 1.55; }`. Verified `(0.48, 0.355)` on all 12 widths. | **FIXED** |
| TD-008 | Lineup `.artist-play` | P2 | Code Review Catch | Active `II Pause` (`74.44px`) slightly exceeded `72px` track by `2.4px`. | Widened track 5 `72px → 80px` (`fits: true`, `+5.56px` margin). | **FIXED** |
| TD-009 | Hero/Creed Saint | P2 | Asset-Limited | Proprietary Live Saint bust mesh unavailable. | Retained legitimate local 2.5D Saint implementation. | **DEFERRED (Asset)** |
| TD-010 | Footer Cross | P2 | Capture Limitation | Live Footer Cross WebGL unrendered in headless/automated Chromium capture. | Quarantined; retained Local's working Cross + `#foot { overflow: hidden; }`. | **QUARANTINED** |


<!-- END TABLET_VISUAL_DIFFERENCE_REGISTER.md -->

---


<!-- BEGIN LINEUP_TABLET_FORENSIC_REPORT.md -->

# Phase 8.18 — Lineup Tablet Forensic Report (`761–1023px`)

## Root Cause of the Phase 8.17 `507px` Note
- Pre-existing `src/styles/main.css` inside `@media (max-width: 1023px)` set `#lineup .col-wrap { max-width: 507px; }`, capping artist rows to `475px` while the desktop `.artist-btn` grid (`82px minmax(200px,1fr) 100px 110px 92px; gap: 16px` = `648px` min) stayed active.
- Result: **`+173px` horizontal overflow** (`sw=648 / cw=475` at `834px`; `sw=648 / cw=472` at `1023px`) and 2-line wrapping (`ODILE / VARGA`, `ILSE / BRANDT`, `VOSS B2B / SENN`, `KESSLER / DRAY`) across ALL 8 tablet widths (`761–1023px`).
- Live constrains **only** the heading (`66%`: `506.88px@768`, `550.44px@834`, `675.18px@1023`) and gives artist rows `100%` width (`ov=false`). *(Note: Live itself has a text overlap defect at `768px`/`834px` where `ODILE VARGA` hits `CRYPT` — intentionally NOT reproduced.)*

## Implemented Tablet-Only Fix (`@media (min-width: 761px) and (max-width: 1023px)`)
- `#lineup .col-wrap { max-width: 100%; }`
- `#lineup .col-wrap > div:first-child { max-width: 66%; }`
- `.artist-btn { grid-template-columns: 64px minmax(0, 1fr) 68px 82px 80px; gap: 10px; padding: 12px 0; }`
- `.artist-name { font-size: clamp(32px, 5vw, 48px); white-space: nowrap; }`
- Active `II Pause` check (`768×1024`): `text="II PAUSE"`, width `74.44px` inside **`80px`** track (`fits: true`).

## Verified Results
- `luOv`: `True → False` on ALL 8 tablet widths (`761, 768, 800, 834, 912, 960, 1022, 1023`).
- `luMaxH` (single-line proof): `35.0px@761` → `35.3px@768` → `38.4px@834` → `44.2px@1023`.
- Mobile `390×844` & `360×800` meta row preserved (`luSingle=True`, `luMetaSameRow=True`).
- Score: **`81.30% → 95.25%` (`+13.95 pp`)**.
- Screenshots: `before_live_768_04_lineup.png`, `before_local_768_04_lineup.png`, `after_local_768_04_lineup.png`, `after_local_834_lineup.png`, `after_local_1023_lineup.png`, `after_local_1024_lineup.png`.


<!-- END LINEUP_TABLET_FORENSIC_REPORT.md -->

---


<!-- BEGIN SPREAD_TABLET_FORENSIC_REPORT.md -->

# Phase 8.18 — Spread / `THE MARK` Tablet Forensic Report (`761–1023px`)

## Exact Live Tablet Rules Extracted from `https://falsesaint.space/`
Both Live and Local transition from horizontal strip (`<= 760px`) to 12-column CSS Grid (`>= 761px`) at the exact same `760/761px` boundary.
On `761–1023px`, Live switches to a **bold 2-column layout** (verified directly in Live CSS via `live_768_css.json`):
- `.spread-grid`: `grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 56px clamp(10px, 1.4vw, 22px);`
- `.sp-wall`: `1 / 7` row 1, `aspect-ratio: 1 / 1`
- `.sp-mark`: `7 / 13` row 1 (`aspect-ratio: 4 / 5`)
- `.sp-booth`: `1 / 7` row 2, `aspect-ratio: 4 / 5`
- `.sp-floor`: `7 / 13` row 2, `margin: 31.25% 0 0`, `aspect-ratio: 4 / 5`
- `.sp-hands`: `1 / 13` row 3, `aspect-ratio: 16 / 9`
- `.sp-rule`: `1 / 13` row 4, 2-col inline (`calc(25% - 0.75 * clamp(10px, 1.4vw, 22px)) minmax(0, 1fr)`), phone frame left + caption/copy right.
- `.spread-strip` remains **`display: contents;`** on `>= 761px` — zero DOM edits, zero desktop/mobile impact.

## `.smk` 3D Sticker Tablet Re-Centering (Code Review Fix)
- Narrowing `.sp-frame-phone` to `174px–237px` forced `.smk`'s `clamp(64px, 22%, 96px)` onto its `64px` floor, drifting `+7.4%` right/down.
- Tablet-only fix: `#spread .sp-rule .smk { top: 35.5%; margin-left: 0; transform: translate(-50%, -50%) rotate(-9deg); --fs: 1.55; }`.
- Verified center **`(rx: 0.48, ry: 0.355)`** across ALL 12 widths, `smkPressed="true"`, `smkFlipped=true`, visually confirmed in `after_local_768_07_spread_rule_idle.png` & `after_local_768_07_spread_rule_flip.png`.

## Height & Parity Summary
- `spGH` @ `768×1024`: Pre `1202.9px` → Final **`1951.2px`** (Live `1894.3px`).
- Desktop (`1916×1046`) protected invariants: `sp-wall=1.52`, `sp-floor mt=278.594px` (`62.5%`), `sp-hands crop=50% 60%`.
- Mobile (`390×844`) protected invariants: `strip=flex`, `sw=1523`, `spreadH=1283.9px`, `hands crop=50% 42%`.
- Score: **`83.60% → 96.50%` (`+12.90 pp`)**.


<!-- END SPREAD_TABLET_FORENSIC_REPORT.md -->

---


<!-- BEGIN OPENING_GATE_TABLET_AUDIT.md -->

# Phase 8.18 — Opening Gate Tablet Audit (`768×1024@1x`)

- Matched red/black vertical split (`ENTER WITH SOUND` / `ENTER IN SILENCE`).
- Tap target covers full half-viewport (`384 × 1024px` each), cleanly exceeds WCAG 2.5.8 (`44px`).
- Gate dismissal triggers Hero intro reveal and unlocks scroll smoothly.
- Zero tablet-specific edits required.
- Score: **`96.35% → 96.35%` (`+0.00 pp`)**.
- Evidence: `before_live_768_01_gate.png`, `before_local_768_01_gate.png`, `after_local_768_01_gate.png`.


<!-- END OPENING_GATE_TABLET_AUDIT.md -->

---


<!-- BEGIN HERO_TABLET_AUDIT.md -->

# Phase 8.18 — Hero Tablet Audit (`768×1024@1x`)

- Pre-fix `before_local_768_02_hero.png`: `False` wordmark at `top: 7%` sat slightly behind `#bar` (`CINDER HALL`).
- Fix (`@media (min-width: 761px) and (max-width: 820px)`): `top: max(9.5%, 76px); bottom: max(10%, 92px); font-size: clamp(112px, 22vw, 184px);`.
- Short-height checks (`761×620`, `820×620`): `hwmTop=76px > barBot=72px`, `hwmBot=528px < hbTop=546.8px`.
- Matches `saintStage.ts:875,942` (`w <= 820`) breakpoint exactly.
- `pray louder` stroke reveal (`0.55–4.55s`) verified fully settled in `after_local_768_02_hero.png`.
- Remaining gap: proprietary Live Saint bust mesh (asset-limited).
- Score: **`92.40% → 92.85%` (`+0.45 pp`)**.


<!-- END HERO_TABLET_AUDIT.md -->

---


<!-- BEGIN CREED_TABLET_AUDIT.md -->

# Phase 8.18 — Creed Tablet Audit (`768×1024@1x`)

- `#creed` remains `240vh` (`2457.6px` @ `1024h`) on `>= 761px`, matching Live sticky dwell.
- Heading (`39px`), paragraph (`17px`), crimson seal rotation, and Fresnel side-profile lighting verified clean with zero overflow or clipping.
- Zero tablet-specific edits required. Remaining gap: proprietary Saint mesh cap.
- Score: **`91.10% → 91.10%` (`+0.00 pp`)**.
- Evidence: `before_live_768_03_creed.png`, `before_local_768_03_creed.png`, `after_local_768_03_creed.png`.


<!-- END CREED_TABLET_AUDIT.md -->

---


<!-- BEGIN TIMETABLE_TABLET_AUDIT.md -->

# Phase 8.18 — Timetable Tablet Audit (`768×1024@1x`)

- Pre-fix `before_local_768_05_timetable.png`: side-by-side `366px` cards wrapped guest names (`ILSE/BRANDT`, `VOSS B2B/SENN`, `ODILE/VARGA`, `KESSLER/DRAY`) and clipped `LIVE` against the chalk oval (`ttH=635px` vs Live `430.8px`).
- Live itself clips `VOSS B2B SEI` at `768px` — intentionally NOT reproduced.
- Tablet-only fix (`761–1023px`): `.room-card { padding: 26px 18px 32px; min-height: 440px; }`, `.slot-item { grid-template-columns: clamp(70px, 7.6vw, 80px) minmax(0, 1fr); gap: 10px; }`, `.slot-guest .slot-time, .slot-guest .slot-name { font-size: clamp(23px, 3.2vw, 34px); }`.
- Verified across all 8 tablet widths: `ttOv = False`, `ttH = 440px`, `1023px` guest time track `77.7px >= maxTime 72.6px`, Day tab toggle (`aria-selected="true"`) PASS.
- Score: **`89.90% → 96.00%` (`+6.10 pp`)**.


<!-- END TIMETABLE_TABLET_AUDIT.md -->

---


<!-- BEGIN TURN_TABLET_AUDIT.md -->

# Phase 8.18 — Turn Tablet Audit (`768×1024@1x`)

- `#turn` preserves `320vh`, Phase 8.14 obsidian-gloss Cross, and 24-glyph 3D extruded orbital ring.
- Clean typography framing in upper-left and lower-right corners with zero Cross-tip overlap.
- Zero tablet-specific edits required.
- Score: **`96.35% → 96.35%` (`+0.00 pp`)**.
- Evidence: `before_live_768_06_turn.png`, `before_local_768_06_turn.png`, `after_local_768_06_turn.png`.


<!-- END TURN_TABLET_AUDIT.md -->

---


<!-- BEGIN MAIN_STAGE_TABLET_AUDIT.md -->

# Phase 8.18 — Main Stage Tablet Audit (`768×1024@1x`)

- `#stage` preserves `350vh` sticky chamber (`3584px` @ `1024h`).
- Closed-eyes face projection, LED grid texture, beam angles, crowd silhouettes, and headline copy match Live closely.
- Zero tablet-specific edits required.
- Score: **`96.05% → 96.05%` (`+0.00 pp`)**.
- Evidence: `before_live_768_08_stage.png`, `before_local_768_08_stage.png`, `after_local_768_08_stage.png`.


<!-- END MAIN_STAGE_TABLET_AUDIT.md -->

---


<!-- BEGIN CINDER_HALL_TABLET_AUDIT.md -->

# Phase 8.18 — Cinder Hall Tablet Audit (`768×1024@1x`)

- Vertical stack (`vis → tags → timeline`) matches Live tablet flow cleanly.
- Keyboard-accessible area buttons (`Nave / Crypt / Courtyard / Entrance`) intentionally retained for WCAG accessibility even though Live omits button chrome.
- Zero tablet-specific edits required.
- Score: **`94.80% → 94.80%` (`+0.00 pp`)**.
- Evidence: `before_live_768_09_hall.png`, `before_local_768_09_hall.png`, `after_local_768_09_hall.png`.


<!-- END CINDER_HALL_TABLET_AUDIT.md -->

---


<!-- BEGIN TICKETS_TABLET_AUDIT.md -->

# Phase 8.18 — Tickets Tablet Audit (`768×1024@1x`)

- Pre-fix: `.passes` collapsed to `1fr; max-width: 560px` (`tixH=1722.9px`).
- Live (`live_768_css.json`): `repeat(2, minmax(0, 1fr))` with `.p3 { grid-column: 1 / -1; }` (`tixH=1330.0px`).
- Tablet-only fix (`761–1023px`): full-width `#tickets .tix-hd, #tickets .passes`, `grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px;`, `.pass { min-height: 560px; }`, `.pass-future { grid-column: 1 / -1; min-height: 400px; }`.
- Verified: `tixH = 1135.3px@768` → `1170.9px@1023`, perforations/barcodes/spray ring aligned cleanly, `#tickets` `padding: 0` retained (pre-existing).
- Score: **`88.85% → 95.90%` (`+7.05 pp`)**.


<!-- END TICKETS_TABLET_AUDIT.md -->

---


<!-- BEGIN FAQ_FOOTER_TABLET_AUDIT.md -->

# Phase 8.18 — FAQ & Footer Tablet Audit (`768×1024@1x`)

- Pre-fix FAQ: `.faq-cols { max-width: 476px; }` squeezed the 2-col FAQ to `198px 198px` (`faqH=199.3px`).
- Tablet-only fix (`761–1023px`): full-width `#faq .faq-cols { max-width: 100%; padding: 0 16px; gap: 14px; }`, `#faq .faq-head, #faq .faq-list { grid-column: 1 / -1; }`, 2-col `.faq-list` (`faqH=164.0px` vs Live `180.0px`).
- Footer preserves `#foot { overflow: hidden; }` (`100svh`), crisp `WHERE / WHEN / HOUSE RULES / GO TO` columns, unclipped obsidian Cross & orbital ring, and `FALSE SAINT` wordmark.
- Live Footer Cross WebGL remains quarantined.
- Score: **`94.45% → 95.90%` (`+1.45 pp`)**.


<!-- END FAQ_FOOTER_TABLET_AUDIT.md -->

---


<!-- BEGIN TABLET_INTERACTION_ACCESSIBILITY_REPORT.md -->

# Phase 8.18 — Tablet Interaction & Accessibility Report (`768×1024@1x`)

| Check | Result | Evidence |
|---|---|---|
| Gate tap | PASS | Dismissed cleanly, unlocked scroll, revealed Hero |
| Sound toggle (`#snd`) | PASS | `aria-pressed="true"` |
| Menu open / Escape close | PASS | `open=True`, `closed=True`, focus restored to **`#mnb`** |
| Lineup active preview (`II Pause`) | PASS | `text="II PAUSE"`, `w=74.44px`, `track=80px`, `fits=True` |
| Timetable day tab | PASS | `aria-selected="true"` |
| FAQ accordion | PASS | `aria-expanded="true"`, button height `52px` (exceeds WCAG 2.5.8 `44px`) |
| `.smk` 3D sticker flip | PASS | `aria-pressed="true"`, `flip=True`, centered `(0.48, 0.355)` |
| `prefers-reduced-motion` | PASS | `spOp=1`, `luOp=1`, `footPos=relative`, `footVis=visible` |
| DOM / keyboard order | PASS | Unchanged; zero offscreen traps; vertical scroll natural |


<!-- END TABLET_INTERACTION_ACCESSIBILITY_REPORT.md -->

---


<!-- BEGIN RESPONSIVE_REGRESSION_REPORT.md -->

# Phase 8.18 — Responsive Regression Report (`759–1180px`, 12 Widths)

All 12 tablet & boundary widths pass with **`ov = False`**, **`luOv = False`**, **`ttOv = False`**, and **`.smk` centered `(0.48, 0.355)`**.

| Viewport | Ov | docSH | luOv | luMaxH | t5 | ttH | ttOv | t1 / maxTime | spGH | smk (rx, ry) | tixH | faqH |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|---:|
| `759x1024` | `False` | `18116` | `False` | `44.2px` | `null (4-col mobile)` | `452.7px` | `False` | `88 / 84.3px` | `1808.8px` | `(0.48, 0.355)` | `1722.9px` | `332px` |
| `760x1024` | `False` | `18118` | `False` | `44.2px` | `null (4-col mobile)` | `452.7px` | `False` | `88 / 84.3px` | `1811px` | `(0.48, 0.355)` | `1722.9px` | `332px` |
| `761x1024` | `False` | `17859` | `False` | `35px` | `80px` | `440px` | `False` | `70 / 54px` | `1935.9px` | `(0.48, 0.355)` | `1135.3px` | `164px` |
| `768x1024` | `False` | `17878` | `False` | `35.3px` | `80px` | `440px` | `False` | `70 / 54.5px` | `1951.2px` | `(0.48, 0.355)` | `1135.3px` | `164px` |
| `800x1180` | `False` | `19513` | `False` | `36.8px` | `80px` | `440px` | `False` | `70 / 56.8px` | `1996.6px` | `(0.48, 0.355)` | `1135.3px` | `164px` |
| `834x1112` | `False` | `18917` | `False` | `38.4px` | `80px` | `440px` | `False` | `70 / 59.2px` | `2071px` | `(0.48, 0.355)` | `1135.3px` | `164px` |
| `912x1368` | `False` | `21815` | `False` | `41.9px` | `80px` | `440px` | `False` | `70 / 64.7px` | `2241.8px` | `(0.48, 0.355)` | `1143.8px` | `164px` |
| `960x1200` | `False` | `20138` | `False` | `44.2px` | `80px` | `440px` | `False` | `73 / 68.2px` | `2346.8px` | `(0.48, 0.355)` | `1153.8px` | `164px` |
| `1022x768` | `False` | `15909` | `False` | `44.2px` | `80px` | `440px` | `False` | `77.7 / 72.5px` | `2482.5px` | `(0.48, 0.355)` | `1170.7px` | `164px` |
| `1023x768` | `False` | `15912` | `False` | `44.2px` | `80px` | `440px` | `False` | `77.7 / 72.6px` | `2484.6px` | `(0.48, 0.355)` | `1170.9px` | `164px` |
| `1024x768` | `False` | `16467` | `False` | `57px` | `92px` | `635px` | `False` | `146 / 86.3px` | `1428.2px` | `(0.48, 0.355)` | `764px` | `175.8px` |
| `1180x820` | `False` | `17321` | `False` | `57px` | `92px` | `635px` | `False` | `146 / 99.5px` | `1611.8px` | `(0.48, 0.355)` | `764px` | `164px` |


<!-- END RESPONSIVE_REGRESSION_REPORT.md -->

---


<!-- BEGIN DESKTOP_REGRESSION_REPORT.md -->

# Phase 8.18 — Desktop Regression Report (5 Controls)

Zero desktop rules modified (`src/styles/main.css` edits sit strictly inside `@media (min-width: 761px) and (max-width: 820px)` and `@media (min-width: 761px) and (max-width: 1023px)`).

| Viewport | Ov | docSH | spGW | sp-wall AR | sp-floor mt | sp-hands crop | tixCols | ttGap | footOv |
|---|---:|---:|---:|---:|---:|---|---:|---|---|
| `1920x1080` | `False` | `21497` | `1853` | `1.52` | `279.219px` | `50% 60%` | `3` | `4px` | `hidden` |
| `1916x1046` | `False` | `21051` | `1849` | `1.52` | `278.594px` | `50% 60%` | `3` | `4px` | `hidden` |
| `1440x900` | `False` | `18707` | `1373` | `1.52` | `204.219px` | `50% 60%` | `3` | `4px` | `hidden` |
| `1280x720` | `False` | `16147` | `1213` | `1.52` | `179.219px` | `50% 60%` | `3` | `4px` | `hidden` |
| `1024x768` | `False` | `16467` | `957` | `1.52` | `139.219px` | `50% 60%` | `3` | `4px` | `hidden` |

- Note: `spGW=1849px` at `1916×1046` in headed Windows Chrome reflects the `15px` classic scrollbar (`1916 - 15 - 52 = 1849`), NOT a CSS regression.
- All protected invariants (`sp-wall=1.52`, `sp-floor mt=62.5%`, `sp-hands 50% 60%`, `tixCols=3`, `ttGap=4px`, `#foot overflow: hidden`, `#creed 240vh`, `#turn 320vh`, `#stage 350vh`) verified intact.


<!-- END DESKTOP_REGRESSION_REPORT.md -->

---


<!-- BEGIN MOBILE_REGRESSION_REPORT.md -->

# Phase 8.18 — Mobile Regression Report (3 Controls)

Zero mobile rules modified (`@media (max-width: 760px)` completely untouched).

| Viewport | Ov | strip disp | strip SW/CW | luSingle | luMetaSameRow | spreadH | hands crop | tixCols | faqCols |
|---|---:|---|---|---:|---:|---:|---|---:|---:|
| `430x932` | `False` | `flex` | `1671/430` | `True` | `True` | `1343.9` | `50% 42%` | `1` | `1` |
| `390x844` | `False` | `flex` | `1523/390` | `True` | `True` | `1283.9` | `50% 42%` | `1` | `1` |
| `360x800` | `False` | `flex` | `1412/360` | `True` | `True` | `1242.2` | `50% 42%` | `1` | `1` |

- Protected P8.17 mobile horizontal Spread strip (`display: flex`, `sw=1523@390`, `spreadH=1283.9px`, `hands crop=50% 42%`) and Lineup meta row (`luSingle=True`, `luMetaSameRow=True`) verified intact on `430`, `390`, and `360px`.


<!-- END MOBILE_REGRESSION_REPORT.md -->

---


<!-- BEGIN ANIMATION_INVENTORY_REVALIDATION.md -->

# Phase 8.18 — Animation Inventory Revalidation (`SC-01..SC-48`)

- Zero JavaScript, TypeScript, GLSL, or keyframe/transition changes made in Phase 8.18.
- All 48 inventoried behaviors (`SC-01..SC-48`) remain preserved.
- Revalidated live at `768×1024`: Hero `pray louder` reveal (`0.55–4.55s`), Creed seal rotation, Lineup dissolve/preview toggle, Timetable chalk oval, Turn obsidian Cross + extruded orbital ring, Spread `ndg` + `THE MARK`, Main Stage sticky chamber, Cinder Hall rail, `.smk` 3D flip (`--fs: 1.55` on tablet), Menu Escape focus restoration, and `prefers-reduced-motion`.


<!-- END ANIMATION_INVENTORY_REVALIDATION.md -->

---


<!-- BEGIN PERFORMANCE_AND_RESOURCE_REGRESSION.md -->

# Phase 8.18 — Performance & Resource Regression

- **TypeScript (`tsc --noEmit`):** Exit `0`
- **Production Build (`vite build --emptyOutDir false`):** Exit `0`
  - `dist/index.html`: `21.87 kB` (gzip `5.58 kB`)
  - `dist/assets/index-SdVmDQYD.css`: **`53.60 kB`** (gzip `12.15 kB`) — vs pre-P8.18 `50.2`-ish / intermediate `53.46 kB` (`+0.14 kB` raw / `+0.04 kB` gzip from review fixes)
  - `dist/assets/index-Bup-_eFw.js`: `599.50 kB` (gzip `156.27 kB`) — zero JS changes
- **Console / Network:** `ERR=0`, `WARN=0`, `PAGEERR=0`, `NETERR=0`
- **Fonts:** `8/8` loaded
- **Images:** `13/13` decoded (`bad=[]`)
- **Canvases:** Lazy initialization verified **`6 → 8`** (`gl`/`2d` DOM note: 5 source elements `#gl`, `#stageCanvas`, `#hdc`, `#tixSpray`, `#pwc` + 3 dynamically created `#mark`/`#turn`/`#foot` canvases = 8 total; the `getContext('webgl2')` probe in `verify_p818_sweep.py` printed `gl=6, d2=2` because probing an uninitialized/offscreen canvas without checking prior context type can acquire a GL context on a spare canvas — zero new canvases or WebGL contexts added in Phase 8.18!).
- **5-Cycle Scroll Heap (MB):** `[15.58, 15.56, 15.35, 15.56, 15.94]` (flat, zero leak trend).
- **Dependencies:** `0` added; `three: ^0.172.0` unchanged.


<!-- END PERFORMANCE_AND_RESOURCE_REGRESSION.md -->

---


<!-- BEGIN EGM_INDEPENDENT_REVIEW_REPORT.md -->

# Phase 8.18 — EGM Structural Review Report

- **Subagent:** `egm-structural` (`fdd6908c-87db-49a7-b0ed-cab7eac2368d`)
- **Initial Verdict:** `CONDITIONAL PASS` (0 CSS syntax/breakpoint blockers; flagged 2 artifact items)
- **Findings & Resolutions:**
  1. `[Blocker] Invalid NaN in p818_after_results.json` (`luTrack5` on `759x1024` & `760x1024`): **RESOLVED** — sanitized to RFC 8259 `null` and re-verified with `parse_constant` strict check.
  2. `[Blocker] 4-scorecard separation absent from raw JSON`: **RESOLVED** — all 4 separate scorecards explicitly authored in separate files (`TABLET_VISUAL_LIKENESS_SCORECARD.md`, `DESKTOP_VISUAL_LIKENESS_SCORECARD.md`, `MOBILE_VISUAL_LIKENESS_SCORECARD.md`, `MOTION_FIDELITY_SCORECARD.md`).
  3. `[Major] Unreset scroll offset during multi-viewport sweep`: **DISCLOSED** in `TABLET_CAPTURE_METHODOLOGY.md`; `shortHeroChecks` explicitly scrolled to `0`.
  4. `[Major] Cascade override churn (max-width: 1023px vs 761–1023px)` & `[Nit] stale header comment`: **NOTED** — kept intentionally to minimize diff & guarantee zero blast radius on `<= 760px`.
  5. `[Pass] 759/760/761 & 1022/1023/1024 transitions, brace balance, shortHeroChecks`: **PASS**.


<!-- END EGM_INDEPENDENT_REVIEW_REPORT.md -->

---


<!-- BEGIN CODE_REVIEW_AND_ACCEPTANCE_REPORT.md -->

# Phase 8.18 — Independent Code Review & Acceptance Report

- **Subagent:** `code-reviewer` (`ab65730a-7e22-44ff-8160-b57de0fc311d`)
- **Pass 1 Verdict:** `APPROVE WITH NOTES` (`0 CRITICAL / 0 HIGH / 3 MEDIUM / 1 LOW`)
  1. `[MEDIUM]` Active `.artist-play` (`II Pause` `74.44px`) vs `72px` track → widened to **`80px`** (`fits: true`).
  2. `[MEDIUM]` Timetable `.slot-item` col 1 `70px` vs `72.6px` @ `1023px` → changed to **`clamp(70px, 7.6vw, 80px)`**.
  3. `[MEDIUM]` `.smk` tablet drift (`+7.4%`) & flip scale (`68%`) → re-centered **`top: 35.5%; margin-left: 0; transform: translate(-50%, -50%) rotate(-9deg); --fs: 1.55;`**.
  4. `[LOW]` Short-height (`620px`) hero wordmark overlap → **`top: max(9.5%, 76px); bottom: max(10%, 92px);`**.
- **Pass 2 Final Verdict:** **`APPROVE` (`0 CRITICAL / 0 HIGH / 0 MEDIUM / 0 LOW`)**
- **`git diff --check`:** Exit `0` (informational LF/CRLF notice only).
- **Single contiguous diff:** `src/styles/main.css` (`199 insertions, 0 deletions`), strictly inside `@media (min-width: 761px) and (max-width: 820px)` and `@media (min-width: 761px) and (max-width: 1023px)`.


<!-- END CODE_REVIEW_AND_ACCEPTANCE_REPORT.md -->

---


<!-- BEGIN SKILLS_AND_AGENTS_USAGE_REPORT.md -->

# Phase 8.18 — Skills & Custom Agents Usage Report

## Skills Referenced (Verified Installed)
- `/gravitas` — evidence-first honest reporting & strict baseline verification.
- `/karpathy-guidelines` — minimal surgical CSS-only edits, zero refactors.
- `/browser-qa` — headed System Chrome multi-viewport & interaction verification.
- `/verification-loop` — `tsc`, `vite build`, `git diff --check`, secret scan, strict JSON check.
- `/git-workflow` — separate production & docs commits, remote sync verification.

## Custom Agents Actually Invoked
- `@code-reviewer` (`ab65730a-7e22-44ff-8160-b57de0fc311d`) — 2 passes, final verdict **`APPROVE (0/0/0/0)`**.
- `@egm-structural` (`fdd6908c-87db-49a7-b0ed-cab7eac2368d`) — structural audit, **`CONDITIONAL PASS`** (both artifact blockers resolved!).

*(Not invoked / not needed for CSS-only tablet phase: Three.js supplementary skills, `reverse-api-engineer`, Hallmark.)*


<!-- END SKILLS_AND_AGENTS_USAGE_REPORT.md -->

---


<!-- BEGIN TABLET_VISUAL_LIKENESS_SCORECARD.md -->

# Phase 8.18 — Tablet Visual Likeness Scorecard (`768 × 1024`, DPR `1`)

**NEW separate 11-section Tablet baseline** (NOT averaged from or mixed with Desktop `95.49%` or Mobile `94.84%`).
Formula verified programmatically (`0.00` rounding error per row):
**`0.20 × Layout + 0.20 × Geometry + 0.15 × Lighting + 0.15 × Assets + 0.10 × Typography + 0.10 × Decoration + 0.10 × UI`**

| # | Section | Pre-Edit | Layout (20%) | Geom (20%) | Light (15%) | Assets (15%) | Type (10%) | Decor (10%) | UI (10%) | **Final** | Δ | Confidence | Notes |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| 1 | Opening Gate | `96.35%` | 97 | 96 | 97 | 96 | 96 | 96 | 96 | **`96.35%`** | `+0.00` | High | Matched red/black split, ENTER WITH SOUND / IN SILENCE, touch targets intact |
| 2 | Hero | `92.40%` | 95 | 92 | 95 | 84 | 96 | 96 | 94 | **`92.85%`** | `+0.45` | High | Cleared #bar header on 761-820px (top: max(9.5%,76px)); short-height 620px safe; Saint mesh cap remains |
| 3 | Creed | `91.10%` | 97 | 88 | 94 | 76 | 98 | 94 | 94 | **`91.10%`** | `+0.00` | High | Sticky 240vh, seal rotation, typography matched; Saint mesh cap remains |
| 4 | Lineup | `81.30%` | 97 | 96 | 95 | 90 | 97 | 95 | 97 | **`95.25%`** | `+13.95` | High | Resolved +173px overflow & 2-line wrap across 761-1023px; active II Pause fits 80px track; avoids Live overlap bug |
| 5 | Timetable | `89.90%` | 97 | 96 | 96 | 94 | 97 | 96 | 96 | **`96.00%`** | `+6.10` | High | Eliminated 2-line guest wrap & chalk-oval LIVE clip; time col scales clamp(70px,7.6vw,80px); avoids Live clip bug |
| 6 | Turn | `96.35%` | 96 | 97 | 96 | 97 | 96 | 96 | 96 | **`96.35%`** | `+0.00` | High | Obsidian-gloss Cross + 3D extruded ring preserved; sticky 320vh clean at 768px |
| 7 | Spread / THE MARK | `83.60%` | 97 | 97 | 95 | 97 | 96 | 96 | 97 | **`96.50%`** | `+12.90` | High | Exact Live 2-col 761-1023px grid (sp-wall 1:1, booth/floor 4:5 staggered 31.25%, hands 16:9, rule 25%+copy); .smk centered (0.48,0.355) |
| 8 | Main Stage | `96.05%` | 97 | 96 | 96 | 95 | 96 | 96 | 96 | **`96.05%`** | `+0.00` | High | 350vh sticky chamber, closed-eyes projection matched Live 768px closely |
| 9 | Cinder Hall | `94.80%` | 95 | 94 | 95 | 95 | 95 | 95 | 95 | **`94.80%`** | `+0.00` | High | Stacked vis -> tags -> timeline matches Live; room buttons retained for keyboard a11y |
| 10 | Tickets | `88.85%` | 97 | 96 | 95 | 95 | 96 | 96 | 96 | **`95.90%`** | `+7.05` | High | Matched Live 2-col passes + full-width Release 03 (tixH 1722.9 -> 1135.3px) |
| 11 | FAQ & Footer | `94.45%` | 97 | 96 | 95 | 95 | 96 | 96 | 96 | **`95.90%`** | `+1.45` | Medium* | Full-width 2-col FAQ (faqH 199.3 -> 164.0px); #foot overflow:hidden intact; Live Footer Cross quarantined |

## Overall Tablet Visual Likeness (Equal-Weight Mean of 11 Sections)
- **Pre-Edit Tablet Baseline:** `1005.15 / 11 =` **`91.38%`** (`91.377273%`)
- **Final Tablet Mean:** `1047.05 / 11 =` **`95.19%`** (`95.186364%`)
- **Net Phase 8.18 Tablet Gain:** **`+3.81 pp`** (`+3.809091 pp`)
- **Multi-Width Consistency:** Verified across `761, 768, 800, 834, 912, 960, 1022, 1023px` (`ov=False`, `luOv=False`, `ttOv=False`, `.smk` centered `(0.48, 0.355)`).
- **Emulation Note:** Headed System Chrome `159` with touch emulation, not physical tablet hardware.


<!-- END TABLET_VISUAL_LIKENESS_SCORECARD.md -->

---


<!-- BEGIN DESKTOP_VISUAL_LIKENESS_SCORECARD.md -->

# Phase 8.18 — Desktop Visual Likeness Scorecard (`1916 × 1046`, DPR `1`)

Strictly separate from Tablet (`95.19%`) and Mobile (`94.84%`). **Zero desktop CSS edits; zero regressions across 5 desktop controls (`1920/1916/1440/1280/1024`):**

- **Phase 8.17 Desktop Baseline:** **`95.49%`** (`1050.40 / 11 = 95.490909%`)
- **Phase 8.18 Desktop Final:** **`95.49%`** (`0.00` delta)


<!-- END DESKTOP_VISUAL_LIKENESS_SCORECARD.md -->

---


<!-- BEGIN MOBILE_VISUAL_LIKENESS_SCORECARD.md -->

# Phase 8.18 — Mobile Visual Likeness Scorecard (`390 × 844`, DPR `2`)

Strictly separate from Tablet (`95.19%`) and Desktop (`95.49%`). **Zero mobile CSS edits; zero regressions across 3 mobile controls (`430/390/360`):**

- **Phase 8.17 Mobile Baseline:** **`94.84%`** (`1043.25 / 11 = 94.840909%`)
- **Phase 8.18 Mobile Final:** **`94.84%`** (`0.00` delta)


<!-- END MOBILE_VISUAL_LIKENESS_SCORECARD.md -->

---


<!-- BEGIN MOTION_FIDELITY_SCORECARD.md -->

# Phase 8.18 — Motion Fidelity Scorecard

Strictly separate from visual likeness scorecards. **Zero JS/TS/GLSL/keyframe edits; all 48 behaviors (`SC-01..SC-48`) preserved:**

- **Phase 8.17 Motion Baseline:** **`97.85%`**
- **Phase 8.18 Motion Final:** **`97.85%`** (`0.00` delta)


<!-- END MOTION_FIDELITY_SCORECARD.md -->

---


<!-- BEGIN PHASE_8_18_FINAL_HANDOVER.md -->

# Phase 8.18 — Final Handover

- **Status:** **`COMPLETE`**
- **Starting `HEAD == origin/main`:** `271769d2304871444593d5a459b827f1dd78cd3c` (docs-only child of `88717f4`, transparently disclosed)
- **Production Change:** `src/styles/main.css` ONLY (`199 insertions, 0 deletions`, strictly inside `@media (min-width: 761px) and (max-width: 820px)` and `@media (min-width: 761px) and (max-width: 1023px)`). Zero `!important`, zero JS/TS/HTML/GLSL edits, zero new deps.
- **Separate Verified Scorecards:**
  - **Tablet (`768×1024@1x`, NEW):** `91.38% →` **`95.19%`** (**`+3.81 pp`**)
  - **Desktop (`1916×1046@1x`):** **`95.49%`** (`0.00` delta)
  - **Mobile (`390×844@2x`):** **`94.84%`** (`0.00` delta)
  - **Motion (`SC-01..SC-48`):** **`97.85%`** (`0.00` delta)
- **Build & Runtime:** `TSC=0`, `BUILD=0`, `DIFFCHECK=0`, `ERR=0`, `WARN=0`, `PAGEERR=0`, `NETERR=0`, `8/8` fonts, `13/13` images, `6 → 8` canvases, flat heap `[15.58, 15.56, 15.35, 15.56, 15.94] MB`, `12/12` tablet + `5/5` desktop + `3/3` mobile PASS.
- **Reviews:** `@code-reviewer` **`APPROVE (0/0/0/0)`**; `@egm-structural` **`CONDITIONAL PASS`** (both artifact blockers resolved).
- **Phase 9:** **NOT started** (strictly stopped at Phase 8.18).


<!-- END PHASE_8_18_FINAL_HANDOVER.md -->

---
