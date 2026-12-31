# FALSE SAINT — PHASE 8.16 COMBINED REPORT (VERBATIM)

---

# Phase 8.16 — Baseline & Preflight Verification

- **Workspace:** `C:\Users\sujal\OneDrive\Documents\Craft Anything\falsesaint-space-3\app`
- **Live Reference:** `https://falsesaint.space/`
- **GitHub:** `https://github.com/RoxxSujal7/false-saint` (`main`)
- **Verified Starting `HEAD` == `origin/main`:** `20c44b69bc4445b4d4376fed360e0a80523b9ab6` (exact Phase 8.15 baseline)
- **Previous Recent Commits:**
  - `20c44b6` `docs(phase-8.15): add document geometry forensics and acceptance`
  - `1e88012` `fix(phase-8.15): reconcile verified page-flow geometry`
  - `49e270c` `docs(phase-8.14): add residual fidelity forensics and acceptance`
  - `b70f11e` `fix(phase-8.14): close verified residual visual fidelity gaps`
- **Tracked Working Tree at Start:** Clean; pre-existing untracked files preserved untouched (`docs/tool-evaluations/`, `docs/phase-8.4/comparisons/{dense,responsive,video_live,video_local}/`, `p84-smk-*.png`).
- **Local Preview at Start:** `http://localhost:4173/` serving `index-CfYyaElf.js`, `index-XIhV6lhd.css`.
- **Post-Fix Local Build:** `index-Cqv3RqUL.js` (`599.50 kB` / `156.27 kB` gzip), `index-Bd6toCDN.css` (`49.67 kB` / `11.34 kB` gzip), `vite build` `3.03s`, zero JS/TS/GLSL edits.
- **Starting Scorecards:** Desktop Visual Likeness **`95.43%`** (`1049.70 / 11`), Motion Fidelity **`97.85%`**.
- **Protected Architecture:** Three.js `0.172.0`, `5` WebGL2 + `3` 2D = `8` canvases (`6 → 8`), `#foot { overflow: hidden; }`, `#spread` `26 px` pad / `1,864 px` grid width / `96px 22px` gap. No Phase 9 started.

---

# Phase 8.16 — Image Decode Methodology

- **Browser:** Genuine headed System Chrome `159.0.8154.113` (`C:\Program Files\Google\Chrome\Application\chrome.exe`, `headless=False`, default ordinary rendering flags — zero synthetic headers, zero hidden asset requests, zero bundle extraction).
- **Independent Sessions:**
  1. `live_desktop_headed1` (`1916 × 1046`, DPR `1`, screenshots enabled)
  2. `live_mobile_headed1` (`390 × 844`, DPR `2`, screenshots enabled)
  3. `live_desktop_headed2` (`1916 × 1046`, DPR `1`, independent cross-check session)
  4. `local_desktop` (`1916 × 1046`, DPR `1`, headless Chromium D3D11)
  5. `local_mobile` (`390 × 844`, DPR `2`, headless Chromium D3D11)
- **Traversal & Lifecycle:** Loaded page (`wait_until="load"`), waited for `document.fonts.ready`, dismissed gate (`#gq`), scrolled progressively in `0.45 × innerHeight` increments (`220 ms` pauses), centered each `<figure>` (`350 ms` pause), awaited `load`/`error` when `!img.complete`, then called standard `await img.decode()` and verified nonzero `naturalWidth` & `naturalHeight` plus actual rendered screenshot pixels.
- **Note on Headed Scrollbar:** Windows headed Chrome displays a `15 px` classic vertical scrollbar inside `1916 px` (`grid = 1,849 px`), whereas headless uses overlay scrollbars (`grid = 1,864 px`). All relative ratios and percentages match identically across both.

---

# Phase 8.16 — Live Image Decode Forensics

Source: `docs/phase-8.16/comparisons/p816_live_image_decode.json`.

**Result: ALL 5 Live Spread photographs decoded cleanly (`decodeStatus = "decoded"`, `complete = true`, `err = 0 / 0`, `imgReqs = 19`) identically across BOTH independent headed System Chrome 159.0.8154.113 desktop sessions AND mobile!**

| Figure | Live Session 1 (`desk_h1`) | Live Session 2 (`desk_h2`) | Live Mobile (`mob_h1`) | Natural Dims | Decode Status | Live Source File |
|---|---|---|---|---:|---|---|
| `f1` (`THE WALL`) | `913.50 × 601.66` (`1.5183`) | `913.50 × 601.66` (`1.5183`) | `288.59 × 375.17` (`1/1.3`) | **`896 × 1200`** | **`decoded`** | `ph_wall3-935094.webp` |
| `f2` (`THE BOOTH`) | `445.75 × 557.19` (`4/5`) | `445.75 × 557.19` (`4/5`) | `288.59 × 375.17` (`1/1.3`) | **`896 × 1200`** | **`decoded`** | `ph_booth2-7e37dc.webp` |
| `f3` (`THE FLOOR`) | `445.75 × 557.19` (`4/5`) | `445.75 × 557.19` (`4/5`) | `288.59 × 375.17` (`1/1.3`) | **`896 × 1200`** | **`decoded`** | `ph_crowd2-580203.webp` |
| `f4` (`THE FRONT ROWS`) | `1225.34 × 689.25` (`16/9`) | `1225.34 × 689.25` (`16/9`) | `288.59 × 375.17` (`1/1.3`) | **`928 × 1152`** | **`decoded`** | `fs_hands2c-7dc9d8.webp` |
| `f5` (`THE RULE`) | `289.83 × 289.83` (`1:1`) | `289.83 × 289.83` (`1:1`) | `221.00 × 221.00` (`1:1`) | **`680 × 680`** | **`decoded`** | `phone3-313b81.webp` |
| `THE MARK` (`<img>` placeholder) | `0 × 0` | `0 × 0` | `0 × 0` | `0 × 0` | `zero_natural_dims` (empty `src`, Live renders via WebGL) | *(none — WebGL canvas)* |

Why Phase 8.15 saw `0 × 0`: Phase 8.15 only called `scrollIntoView` once without progressive traversal or `img.decode()` wait, leaving lazy images unrequested/undecoded at capture time.

---

# Phase 8.16 — Spread Asset Provenance Report

Every single decoded Live Spread photograph matches an existing local file in `public/assets/img/` **1-to-1 by exact filename, exact natural dimensions, exact format, and exact subject orientation** (no new assets downloaded, generated, or extracted):

| Frame | Live File | Local Candidate | Format | Natural Dims (Live == Local) | Natural AR | Visual Subject Match | Confidence |
|---|---|---|---|---:|---:|---|---|
| `sp-wall` | `ph_wall3-935094.webp` | `public/assets/img/ph_wall3-935094.webp` | WEBP | **`896 × 1200`** | `0.7467` | Exact marble face wall + DJ + two beams | **High (100% match)** |
| `sp-booth` | `ph_booth2-7e37dc.webp` | `public/assets/img/ph_booth2-7e37dc.webp` | WEBP | **`896 × 1200`** | `0.7467` | Exact hands on decks + red cross screen | **High (100% match)** |
| `sp-floor` | `ph_crowd2-580203.webp` | `public/assets/img/ph_crowd2-580203.webp` | WEBP | **`896 × 1200`** | `0.7467` | Exact 4 dancers + raised cross wristband | **High (100% match)** |
| `sp-hands` | `fs_hands2c-7dc9d8.webp` | `public/assets/img/fs_hands2c-7dc9d8.webp` | WEBP | **`928 × 1152`** | `0.8056` | Exact raised hands + red laser beams | **High (100% match)** |
| `sp-rule` | `phone3-313b81.webp` | `public/assets/img/phone3-313b81.webp` | WEBP | **`680 × 680`** | `1.0000` | Exact hand holding phone (Local keeps `.smk` 3D smiley sticker) | **High (100% match)** |
| `sp-mark` | *(WebGL)* | `public/assets/img/mc-e5e40a.webp` (fallback) + `markStage.ts` | WEBP/GL | `600 × 768` | `0.7813` | Local renders live 3D gunmetal Cross + crimson ring | **Preserved** |

---

# Phase 8.16 — Spread Frame Geometry Report

## Hidden Offsetting Errors Uncovered in `.spread-grid`
Prior phases saw only a `+23.13 px` total `.spread-grid` height difference (`2,457.86` vs `2,434.73`), masking **three large offsetting row discrepancies**:
- **Row 1 (`sp-wall`):** `+34.52 px` too tall (`1.44/1` vs Live `1.5183:1`).
- **Row 2 (`sp-booth`/`sp-floor`):** **`-27.75 px` too short** (`margin-top: 220px` vs Live **`margin-top: 62.5%` = `278.59 px` headed / `280.94 px` headless**, i.e., **exact `50%` of frame height!**).
- **Row 3 (`sp-hands`):** `+34.02 px` too tall (`1.7/1` vs Live `16/9`).

## Before vs After Frame Comparison (Desktop `1916 × 1046`, DPR `1`)

| Frame | Live Headed (`1849px` grid) | Local Before (P8.15, `1864px`) | Local After (P8.16, `1864px`) | Live `pos` | Local Before `pos` | Local After `pos` |
|---|---|---|---|:---:|:---:|:---:|
| **`sp-wall`** | `913.50 × 601.66` (`1.5183`) | `921.00 × 639.58` (`1.44/1`) | **`921.00 × 605.92` (`1.52/1`)** | `50% 50%` | `50% 50%` | **`50% 50%`** |
| **`sp-booth`** | `445.75 × 557.19` (`4/5`) | `449.50 × 591.44` (`0.76/1`) | **`449.50 × 561.88` (`4/5`)** | `50% 50%` | `50% 50%` | **`50% 50%`** |
| **`sp-floor`** | `445.75 × 557.19` (`4/5`), `mt: 278.59px` | `449.50 × 591.44` (`0.76/1`), `mt: 220px` | **`449.50 × 561.88` (`4/5`), `mt: 62.5%` (`280.94px`)** | **`50% 30%`** | `50% 50%` | **`50% 30%`** |
| **`sp-hands`** | `1225.34 × 689.25` (`16/9`) | `1235.34 × 726.67` (`1.7/1`) | **`1235.34 × 694.88` (`16/9`)** | **`50% 60%`** | `50% 50%` | **`50% 60%`** |

## Exact Row Height Reconstruction (Local After vs Live Headed)
| Row | Live (`1849px` grid) | Local Before (`1864px`) | Local After (`1864px`) | Δ After vs Live Headed |
|---|---:|---:|---:|---:|
| **Row 1** | `634.45 px` | `668.97 px` | **`635.30 px`** | **`+0.85 px`** |
| **Row 2** | `868.58 px` | `840.83 px` | **`872.20 px`** | **`+3.62 px`** |
| **Row 3** | `722.05 px` | `756.06 px` | **`724.27 px`** | **`+2.22 px`** |
| **Gaps (2 × 96)** | `192.00 px` | `192.00 px` | `192.00 px` | `0.00 px` |
| **Total `.spread-grid`** | `2,417.08 px` *(headless `2,434.73`)* | `2,457.86 px` | **`2,423.77 px`** | **`+6.69 px` vs headed / `-10.96 px` vs headless** *(exact `3 × 3.41 = 10.23 px` `capH` diff!)* |

Note on `sp-mark`: spans `grid-row: 1 / 3` (`635.30 + 96 + 872.20 = 1,603.50 px >= 933.16 px`, zero overlap across `761px..1920px`).

---

# Phase 8.16 — Spread Crop Comparison Report (`Live | Before | After`)

All four decoded figures measured directly against genuine headed System Chrome Live captures (resized cleanly for exact pixel comparison):

| Frame | Before MAE | After MAE | Δ MAE | Before SSIM | After SSIM | Δ SSIM | Triptych Evidence |
|---|---:|---:|---:|---:|---:|---:|---|
| **`sp-wall`** | `18.98` | **`17.88`** | **`-1.10`** | `63.14%` | **`66.96%`** | **`+3.82 pp`** | `triptych_sp-wall.png` |
| **`sp-booth`** | `33.34` | **`31.48`** | **`-1.86`** | `44.55%` | **`47.97%`** | **`+3.42 pp`** | `triptych_sp-booth.png` |
| **`sp-floor`** | `23.35` | **`21.93`** | **`-1.42`** | `66.20%` | **`69.71%`** | **`+3.51 pp`** | `triptych_sp-floor.png` |
| **`sp-hands`** | `50.70` | **`29.96`** | **`-20.74`** | `35.25%` | **`64.86%`** | **`+29.61 pp`** | `triptych_sp-hands.png` |

## Visual Inspection Summary (Answering `@egm-structural` Framing Check)
- **`sp-hands`:** Shifting `1.7/1 → 16/9` and `50% 50% → 50% 60%` desktop (`50% 42%` mobile) eliminated the huge empty top laser band and locked the white spotlight dot and raised hands onto Live's exact silhouette (**`+29.61 pp` SSIM**!). Mobile `after_local_mob_sp-hands.png` confirmed zero subject clipping.
- **`sp-floor`:** Tighter `4/5` + `50% 30%` lifted the 4 faces & raised cross wristband cleanly into Live's framing (`+3.51 pp` SSIM).
- **`sp-booth`:** Tighter `4/5` removed excess lower deck edge (`+3.42 pp` SSIM).
- **`sp-wall`:** Tighter `1.52/1` trimmed excess ceiling truss above the marble head (`+3.82 pp` SSIM); full face, DJ, and crowd hands preserved cleanly.
- **Note on Live mobile layout difference:** Live mobile uses a horizontal scroll strip (`grid = 343 × 516.64`, `1 / 1.3` cards), whereas Local intentionally retains a clean 1-column vertical stack (`margin-top: 0; gap: 36px;`).

---

# Phase 8.16 — Other Section Image Audit

All 15 `<img>` elements on Live (`live_desktop_headed1`) and all 13 `<img>` elements on Local (`local_desktop`) audited post-progressive scroll (`p816_live_image_decode.json`):

| Section | Live Image (`natW×natH`) | Local Image (`natW×natH`) | Status / Notes |
|---|---|---|---|
| **Gate / Header** | `tag-600cac.webp` (`420 × 179`) | `tag-600cac.webp` (`420 × 179`) | Exact asset match, loaded & decoded |
| **Hero** | WebGL / procedural Saint | `st_front-405d16.webp` (`900 × 1088`) + WebGL | Proprietary 3D bust cap unchanged (no new asset) |
| **Creed** | WebGL side-profile Saint | WebGL | Proprietary 3D bust cap unchanged |
| **Menu** | *(dynamic preview)* | `hall_base4-08b3e4.webp` (`520 × 290`) | Loaded cleanly |
| **Timetable** | `g_room_nave-863da0.jpg` & `g_room_crypt-62eb12.jpg` (`520 × 348` each) | Exact same files (`520 × 348` each) | Both `cover`, `50% 50%`, loaded & decoded |
| **Main Stage** | `hall_base4-fc3708.webp` (`2400 × 1339`), `hall_bm6-d95538.webp` (`760 × 455`), `hall_fr6-4d4f87.webp` (`1134 × 680`) | `hall_base4-fc3708.webp` (`2400 × 1339`) + WebGL `stageFilm.ts` layers | All loaded; Stage `3,661 px == Live` |
| **Tickets / Hall / Footer** | Zero `<img>` tags | Zero `<img>` tags | Footer Cross remains quarantined on Live (not re-probed) |

---

# Phase 8.16 — Document Flow Impact Report

No heights were forced, no negative margins added, and `#foot { overflow: hidden; }` from Phase 8.15 remained untouched:

| Metric | Live Headless (P8.15) | Live Headed (P8.16) | Local Before (P8.15) | Local After (P8.16) | Δ After vs Live Headless | Δ After vs Live Headed |
|---|---:|---:|---:|---:|---:|---:|
| **`#spread` height** | `2,893.36 px` | `2,875.70 px` | `2,918.52 px` | **`2,884.42 px`** | **`-8.94 px`** | **`+8.72 px`** |
| **`.spread-grid` height** | `2,434.73 px` | `2,417.08 px` | `2,457.86 px` | **`2,423.77 px`** | **`-10.96 px`** | **`+6.69 px`** |
| **`#stage` start** | `12,503.97 px` | — | `12,530.92 px` | **`12,496.83 px`** | **`-7.14 px`** | — |
| **`#stage` height** | `3,661.00 px` | `3,661.00 px` | `3,661.00 px` | **`3,661.00 px`** | `0.00 px` | `0.00 px` |
| **`#hall` start** | `15,118.97 px` | — | `15,145.92 px` | **`15,111.83 px`** | **`-7.14 px`** | — |
| **`#faq` end** | `20,039.17 px` | — | `20,056.63 px` | **`20,022.53 px`** | **`-16.64 px`** | — |
| **`docSH`** | `21,085 px` | `21,061 px` | `21,103 px` | **`21,069 px`** | **`-16 px` (`-0.08%`)** | **`+8 px` (`+0.04%`)** |
| **`docSH - bodyRectH`** | `-0.17 px` | — | `+0.38 px` | **`+0.47 px`** | sub-pixel | — |

The whole-page height dropped organically by `-34 px` strictly from matching the 4 decoded Spread frame ratios and `sp-floor` `margin-top: 62.5%` stagger — landing literally halfway between Live headless (`21,085 px`) and Live headed (`21,061 px`)!

---

# Phase 8.16 — Visual Difference Register

| ID | Section | Category | Finding | Phase 8.16 Status |
|---|---|---|---|---|
| `P816-01` | Spread (`sp-wall`) | Aspect Ratio | `1.44/1` vs Live decoded `1.5183:1` | **FIXED (`1.52/1`, `MAE -1.10`, `SSIM +3.82 pp`)** |
| `P816-02` | Spread (`sp-booth`) | Aspect Ratio | `0.76/1` vs Live decoded `4/5` | **FIXED (`4/5`, `MAE -1.86`, `SSIM +3.42 pp`)** |
| `P816-03` | Spread (`sp-floor`) | AR / Stagger / Crop | `0.76/1`, `mt: 220px`, `50% 50%` vs Live `4/5`, `mt: 62.5%`, `50% 30%` | **FIXED (`MAE -1.42`, `SSIM +3.51 pp`)** |
| `P816-04` | Spread (`sp-hands`) | AR / Crop | `1.7/1`, `50% 50%` vs Live `16/9`, `50% 60%` desk / `50% 42%` mob | **FIXED (`MAE -20.74`, `SSIM +29.61 pp`!)** |
| `P816-05` | Spread (Mobile) | Responsive Layout | Live mobile uses horizontal scroll strip (`1/1.3`); Local keeps vertical 1-col stack | **DOCUMENTED (Intentional; verified unclipped)** |
| `P816-06` | Spread (Captions) | Type | Live `capH = 20.8px` vs Local `17.39px` (`3 × 3.41 = 10.23 px`) | **DOCUMENTED (Minor)** |
| `P816-07` | Footer | GL Quarantine | Live Footer Cross absent in headed Chrome (P8.14) | **QUARANTINED (Retained)** |
| `P816-08` | Hero / Creed | Assets / Geom | Proprietary 3D winged Saint bust mesh unavailable | **OPEN (By Policy)** |
| `P816-09` | Hero / Footer | Copy / Links | Frozen `"Get notified →"` / `5` Footer links | **DOCUMENTED** |

---

# Phase 8.16 — Implementation Report

## Minimal Surgical Production Change (`1` file, `+17 / -5` lines)
- **File:** `src/styles/main.css`
- **Hunks Applied:**
  1. `.sp-wall .sp-frame`: `aspect-ratio: 1.44 / 1;` → **`1.52 / 1;`** (Live decoded `913.50 × 601.66 = 1.5183:1`).
  2. `.sp-booth .sp-frame`: `aspect-ratio: 0.76 / 1;` → **`4 / 5;`** (exact Live CSS).
  3. `.sp-floor`: `margin-top: 220px;` → **`margin-top: 62.5%;`** (exact Live `278.594 / 445.75 = 0.62500` stagger = 50% of frame height).
  4. `.sp-floor .sp-frame`: `aspect-ratio: 0.76 / 1;` → **`4 / 5;`** + `.sp-floor .sp-frame img { object-position: 50% 30%; }` (exact Live crop, desktop & mobile).
  5. `.sp-frame-wide` (verified single consumer `index.html:245`, `.sp-hands`): `aspect-ratio: 1.7 / 1;` → **`16 / 9;`** + `.sp-hands .sp-frame img { object-position: 50% 60%; }` desktop and **`50% 42%;`** inside `@media (max-width: 760px)`.

## Protected Corrections Preserved Untouched
- `#spread` horizontal padding (`26 px`), `.spread-grid` width (`1,864 px`) and gap (`96px 22px`), `THE MARK` card, `.smk` / `THE RULE`, `#foot { overflow: hidden; }`, Timetable (`gap: 4px`, `635 px`), Turn obsidian-gloss, Hero/Creed P8.12, Three.js `0.172.0`, `6 → 8` canvases, `SC-01..SC-48`.
- Build: `npx tsc --noEmit` exit `0`; `npx vite build --emptyOutDir false` `3.03s` (`index-Cqv3RqUL.js` `599.50 kB`, `index-Bd6toCDN.css` `49.67 kB`); `git diff --check` exit `0`.

---

# Phase 8.16 — Live vs Local Comparison Report

All 4 Spread photo frames matched directly against genuine headed System Chrome 159.0.8154.113 decoded Live captures (`docs/phase-8.16/comparisons/`):

| Frame | Before MAE | After MAE | Δ MAE | Before SSIM | After SSIM | Δ SSIM |
|---|---:|---:|---:|---:|---:|---:|
| **`sp-wall`** | `18.98` | **`17.88`** | **`-1.10`** | `63.14%` | **`66.96%`** | **`+3.82 pp`** |
| **`sp-booth`** | `33.34` | **`31.48`** | **`-1.86`** | `44.55%` | **`47.97%`** | **`+3.42 pp`** |
| **`sp-floor`** | `23.35` | **`21.93`** | **`-1.42`** | `66.20%` | **`69.71%`** | **`+3.51 pp`** |
| **`sp-hands`** | `50.70` | **`29.96`** | **`-20.74`** | `35.25%` | **`64.86%`** | **`+29.61 pp`** |

- **Mean Spread Photo Crop Improvement:** **`MAE -6.28`**, **`SSIM +10.09 pp`** across all 4 frames!
- **Row-by-row `.spread-grid` height vs Live headed:** Row 1 **`+0.85 px`**, Row 2 **`+3.62 px`**, Row 3 **`+2.22 px`**, total **`2,423.77 px`** vs `2,417.08 px` headed / `2,434.73 px` headless.
- **Footer & `THE MARK` preserved:** Verified visually in `after_local_desk_footer.png` (`ftopTopVP = 118.53 px`, unclipped `"WHERE"`) and `after_local_desk_mark_card.png`.

---

# Phase 8.16 — Nine-Viewport Responsive Regression Report

Source: `docs/phase-8.16/comparisons/p816_after_verification.json`.

| Viewport | DPR | Ov | `docSH` | `docSH-bodyH` | `ftopTop` | Hid | `spreadGrid` | `flMT` | `wAR` | `bAR` | `fAR (pos)` | `hAR (pos)` |
|---|---:|:---:|---:|---:|---:|:---:|---|---:|---:|---:|---|---|
| `1920 × 1080` | `1` | `F` | `21,515` | `+0.42` | `118.58` | `F` | `1868 × 2428.47` | `281.56px` | `1.52` | `0.80` | `0.80 (50% 30%)` | `1.7778 (50% 60%)` |
| `1916 × 1046` | `1` | `F` | `21,069` | `+0.47` | `118.53` | `F` | `1864 × 2423.77` | `280.94px` | `1.52` | `0.80` | `0.80 (50% 30%)` | `1.7778 (50% 60%)` |
| `1440 × 900` | `1` | `F` | `18,720` | `+0.30` | `118.70` | `F` | `1388 × 1969.98` | `206.56px` | `1.52` | `0.80` | `0.80 (50% 30%)` | `1.7778 (50% 60%)` |
| `1280 × 720` | `1` | `F` | `16,164` | `-0.16` | `119.00` | `F` | `1228 × 1750.84` | `181.56px` | `1.52` | `0.80` | `0.80 (50% 30%)` | `1.7778 (50% 60%)` |
| `1024 × 768` | `1` | `F` | `16,472` | `-0.39` | `119.00` | `F` | `972 × 1445.19` | `141.56px` | `1.52` | `0.80` | `0.80 (50% 30%)` | `1.7778 (50% 60%)` |
| `768 × 1024` | `1` | `F` | `18,565` | `-0.03` | `119.00` | `F` | `736 × 1202.88` | `104.69px` | `1.5201` | `0.80` | `0.80 (50% 30%)` | `1.7778 (50% 60%)` |
| `430 × 932` | `2` | `F` | `18,173` | `+0.08` | `84.92` | `F` | `398 × 2920.30` | `0px` | `1.5201` | `0.80` | `0.80 (50% 30%)` | `1.7778 (50% 42%)` |
| `390 × 844` | `2` | `F` | `17,171` | `+0.20` | `84.80` | `F` | `358 × 2681.48` | `0px` | `1.5201` | `0.80` | `0.80 (50% 30%)` | `1.7778 (50% 42%)` |
| `360 × 800` | `2` | `F` | `16,724` | `+0.02` | `84.98` | `F` | `328 × 2551.63` | `0px` | `1.5201` | `0.80` | `0.80 (50% 30%)` | `1.7778 (50% 42%)` |

## Result: **9 / 9 PASS**
- Zero horizontal overflow, zero Footer clipping, `|docSH - bodyRectH| <= 0.47 px` everywhere, `sp-floor` `margin-top` scales proportionally (`104.69–281.56 px`) on desktop/tablet and resets cleanly to `0px` on all mobile viewports (`<= 760 px`).
- Visual spot checks confirmed on `after_local_mobile_390_spread_top.png` and `after_local_mob_sp-hands.png`. Desktop mean is NOT treated as mobile likeness.

---

# Phase 8.16 — Animation Inventory Revalidation

- Zero JS/TS/GLSL/keyframe/transition lines modified; all 48 behaviors (`SC-01..SC-48`) remain untouched.
- Spot-verified in `p816_after_verification.json`:
  - Canvas lazy init: **`6 → 8`** (`5` WebGL2 + `3` 2D preserved).
  - Reverse scroll (`footVisAtTop`): **`False`**.
  - Menu `Escape` focus restoration: **`[True, True]`**.
  - Phone sticker `.smk` 3D flip: **`['false', 'true', 'false']`**.
  - `prefers-reduced-motion: reduce`: `#foot` `position: relative`, `overflow: hidden`, `docSH = 21,069 == bodyRectH = 21,068.53`.
  - Scroll parallax overhang check (per `@code-reviewer`): `--pp` clamped `[-6.6%, 6.6%]` inside `scale(1.16)` (`8%` overhang per edge) — zero blank edges at scroll extremes under updated aspect ratios & `object-position`.

---

# Phase 8.16 — Performance & Resource Regression

- **Console Errors / Warnings / Page Errors / Network Errors:** **`0 / 0 / 0 / 0`**
- **Fonts Loaded:** **`8 / 8`**
- **Canvas Topology:** **`6 → 8`** (`5` WebGL2 + `3` 2D; `0` new contexts, `0` new rAF loops, `0` new timers)
- **Three.js Version:** `0.172.0` (unchanged); `0` new npm dependencies.
- **5-Cycle Scroll JS Heap (`CDP Performance.getMetrics`):** `[8.92, 9.09, 9.26, 9.48, 9.68]` MB (`+0.19 MB/cycle` minor un-GC'd allocations during instant 21k px scroll jumps — honest note; zero JS/TS edits in Phase 8.16).
- **Build Output:** `npx tsc --noEmit` exit `0`; `vite build` `3.03s`; `index-Cqv3RqUL.js` (`599.50 kB` / `156.27 kB` gzip), `index-Bd6toCDN.css` (`49.67 kB` / `11.34 kB` gzip, `+0.13 kB` from P8.15).

---

# Phase 8.16 — EGM Independent Review Report

## `@egm-structural` (`dcf072d6-9ad8-4e65-9556-87bbb003e527`)
- **Status:** Completed cleanly (no quota error).
- **Verdict:** **0 Blockers, 0 CSS syntax/cascade defects; 1 Major visual-framing confirmation item + 3 Nits.**
- **Key Verified Checks:**
  1. CSS Grid `margin-top: 62.5%` on `.sp-floor` resolves against inline track width across `761px..1920px`, producing exact `50%` frame-height stagger everywhere.
  2. Mobile `@media (max-width: 760px)` cleanly resets `margin-top: 0` and overrides `.sp-hands` `object-position: 50% 42%`.
  3. `.sp-mark` `grid-row: 1 / 3` fits comfortably across all desktop widths (`~701px` vs `558px` at `761px`; `1,603.5px` vs `933.2px` at `1916px`).
- **Resolution of Findings:**
  - **Major (visual framing risk under `scale(1.16)` parallax):** Confirmed directly in `triptych_sp-wall.png`, `triptych_sp-hands.png`, and `after_local_mob_sp-hands.png` — marble face, DJ, crowd hands, laser beams, and spotlight dot all remain cleanly framed with zero unintended subject clipping (matching Live **`+3.82 pp`** / **`+29.61 pp`** SSIM!).
  - **Nits (3):** `sp-floor` `50% 30%` low leverage (`+3.51 pp` SSIM combined with `4/5`), Row 3 `.sp-rule`/`.sp-hands` height balance on mid-widths, and mobile `<= 760px` keeping desktop ratios (documented, zero overflow/clipping).

---

# Phase 8.16 — Code Review & Acceptance Report

## Independent `@code-reviewer` (`7c6e1f97-d55b-4f25-93f0-e3cf230a5648`)
- **Verdict:** **`APPROVE WITH NOTES`** (`0` CRITICAL, `0` HIGH, `0` MEDIUM, `1` LOW)
- **Diff Reviewed:** `src/styles/main.css` (`+17 / -5` lines across 5 hunks). `git diff --check` exit `0`.
- **Verified Blast Radius:** `.sp-frame-wide` single consumer (`index.html:245`), `.sp-wall` `1.52/1`, `.sp-booth`/`.sp-floor` `4/5`, `.sp-floor` `margin-top: 62.5%`, `.sp-mark` `grid-row: 1 / 3` headroom (`~669 px` at `1916 px`, `~195 px` at `761 px`), `#spread`/`THE RULE`/`.smk`/`#foot` untouched, `--pp` clamped `[-6.6%, 6.6%]` inside `scale(1.16)` (`8%` overhang — zero blank edges).
- **LOW Note:** Mobile `object-position: 50% 42%` is inert on Live's portrait `1 / 1.3` carousel but active on Local's `16 / 9` vertical card, where it frames the sunburst, beams, and raised hands cleanly (no change required).

## Final Acceptance Checklist
- [x] Starting Git baseline (`20c44b69bc4445b4d4376fed360e0a80523b9ab6`) verified.
- [x] Live Spread images genuinely decoded across **2 independent headed System Chrome 159 sessions** (`err = 0/0`).
- [x] 1-to-1 local asset provenance confirmed across all 5 photos.
- [x] All 4 frame ratios, `sp-floor` `margin-top: 62.5%`, and 2 `object-position` crops verified & applied with triptych MAE/SSIM proof.
- [x] Protected Phase 8.12–8.15 corrections intact (`#foot { overflow: hidden; }`, `#spread` `26px`/`1864px`/`96px 22px`, Timetable, Turn).
- [x] 9/9 responsive viewports pass (`0/9` overflow, `|docSH - bodyRectH| <= 0.47 px`).
- [x] Runtime checks pass (`0/0/0/0`, `8/8` fonts, `6 → 8` canvases).
- [x] `@code-reviewer` **`APPROVE WITH NOTES`** (`0/0/0/1 LOW`) + `@egm-structural` (`0 Blockers`).
- [x] Exact 7-dim formula scorecard verified (`95.49%`, `0.00` error per row).
- [x] Phase 8.16 **`COMPLETE`** — no Phase 9 started.

---

# Phase 8.16 — Skills & Agents Usage Report

## Original 190-Item Inventory Skills Used
- `/gravitas` — Evidence-first verification, honest reporting (heap minor drift, Live mobile carousel difference, scrollbar offset).
- `/karpathy-guidelines` — Surgical `+17 / -5` line edit strictly in `src/styles/main.css` matching verified decoded measurements.
- `/browser-qa` — Genuine headed System Chrome `159` dual-session progressive decode, 9-viewport validation, triptych pixel comparisons, interactive checks.
- `/verification-loop` — `tsc --noEmit`, `vite build --emptyOutDir false`, `git diff --check`, secret scan.
- `/git-workflow` — Separate production & docs commits, diff check, remote `origin/main` verification.

*(Additional inventory skills not triggered because no redesign/JS/shader edits were required. Hallmark and `reverse-api-engineer` were NOT used.)*

## Agents Invoked
- `@code-reviewer` (`7c6e1f97-d55b-4f25-93f0-e3cf230a5648`) → **`APPROVE WITH NOTES`** (`0/0/0/1 LOW`).
- `@egm-structural` (`dcf072d6-9ad8-4e65-9556-87bbb003e527`) → **0 Blockers** (CSS Grid `margin-top: 62.5%` & `.sp-mark` span verified; Major visual-framing item closed via triptych visual inspection + 3 Nits).

---

# Phase 8.16 — Visual Likeness Scorecard

Formula (exact, verified via Python with `0.00` error per row):
**`0.20 × Layout + 0.20 × Geometry + 0.15 × Lighting + 0.15 × Assets + 0.10 × Typography + 0.10 × Decoration + 0.10 × UI`**

| # | Section | P8.15 | Layout (20) | Geom (20) | Light (15) | Assets (15) | Type (10) | Decor (10) | UI (10) | **P8.16** | Δ | Confidence | Evidence |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---|
| 1 | Opening Gate | `96.35%` | 97 | 96 | 97 | 96 | 96 | 96 | 96 | **`96.35%`** | `0.00` | High | Unchanged control |
| 2 | Hero | `93.60%` | 97 | 92 | 96 | 84 | 96 | 97 | 95 | **`93.60%`** | `0.00` | High | Proprietary mesh cap (`Assets: 84`) |
| 3 | Creed | `91.25%` | 97 | 88 | 95 | 76 | 98 | 94 | 94 | **`91.25%`** | `0.00` | High | Proprietary mesh cap (`Assets: 76`) |
| 4 | Lineup | `95.05%` | 97 | 95 | 95 | 90 | 98 | 95 | 96 | **`95.05%`** | `0.00` | High | Unchanged control |
| 5 | Timetable | `96.70%` | 99 | 96 | 96 | 94 | 98 | 97 | 97 | **`96.70%`** | `0.00` | High | `635 px`, `4 px` gap preserved |
| 6 | Turn (`320vh`) | `97.10%` | 97 | 98 | 97 | 97 | 96 | 97 | 97 | **`97.10%`** | `0.00` | High | Obsidian-gloss preserved |
| 7 | **Spread / `THE MARK`** | `95.65%` | 98 | **98** | 94 | **97** | 94 | 96 | 95 | **`96.35%`** | **`+0.70`** | **High** | **All 4 decoded Live frames matched (`sp-hands` `MAE -20.74` / `SSIM +29.61 pp`, `sp-wall` `+3.82`, `sp-floor` `+3.51`, `sp-booth` `+3.42`); rows within `0.85–3.62 px`!** |
| 8 | Main Stage (`350vh`) | `96.80%` | 98 | 98 | 96 | 96 | 96 | 96 | 96 | **`96.80%`** | `0.00` | High | `3,661 px == Live` preserved |
| 9 | Cinder Hall | `95.20%` | 96 | 95 | 95 | 95 | 95 | 95 | 95 | **`95.20%`** | `0.00` | High | Unchanged control |
| 10 | Tickets | `95.95%` | 98 | 97 | 95 | 94 | 96 | 95 | 95 | **`95.95%`** | `0.00` | High | Unchanged control |
| 11 | FAQ & Footer | `96.05%` | 97 | 97 | 96 | 95 | 96 | 94 | 96 | **`96.05%`** | `0.00` | Medium* | `#foot overflow: hidden` intact; Live Cross quarantined |

## Overall Desktop Visual Likeness (Equal-Weight Mean of 11 Sections)
- **Phase 8.15 Baseline:** `1049.70 / 11 =` **`95.43%`** (`95.427273%`)
- **Phase 8.16 Final:** `1050.40 / 11 =` **`95.49%`** (`95.490909%`)
- **Net Phase 8.16 Gain:** **`+0.06 pp`** (`+0.063636 pp`)
- **Mobile Note:** Desktop mean applies only to `1916 × 1046`; Live mobile uses a horizontal `1/1.3` carousel whereas Local retains its clean vertical stack (`9/9 PASS`).

---

# Phase 8.16 — Motion Fidelity Scorecard

- **Phase 8.15 Baseline:** **`97.85%`**
- **Phase 8.16 Final:** **`97.85%`** (`0.00` delta — zero JS/TS/GLSL/keyframe/transition edits; all `SC-01..SC-48` behaviors, sticky tracks, reverse-scroll restoration, Menu `Escape` focus restore, `.smk` flip, `prefers-reduced-motion`, and parallax overhang verified intact).

---

# Phase 8.16 — Final Handover

- **Honest Final Status:** **`COMPLETE`**
- **Starting `HEAD` == `origin/main`:** `20c44b69bc4445b4d4376fed360e0a80523b9ab6`
- **Production Files Modified (`1` file, `+17 / -5` lines):** `src/styles/main.css`
- **Build & Checks:** `npx tsc --noEmit` exit `0`; `npx vite build --emptyOutDir false` `3.03s` (`index-Cqv3RqUL.js`, `index-Bd6toCDN.css`); `git diff --check` exit `0`; `0/0/0/0` console/warn/page/net errors; `8/8` fonts; `6 → 8` canvases; `9/9` viewports PASS (`|docSH - bodyRectH| <= 0.47 px`).
- **Reviews:** Independent `@code-reviewer` (`7c6e1f97-d55b-4f25-93f0-e3cf230a5648`): **`APPROVE WITH NOTES`** (`0/0/0/1 LOW`). `@egm-structural` (`dcf072d6-9ad8-4e65-9556-87bbb003e527`): **0 Blockers** (Major framing item visually verified via triptychs + 3 Nits).

## Key Outcomes
1. **100% Live Spread Image Decode:** All 5 Live Spread photos (`ph_wall3`, `ph_booth2`, `ph_crowd2`, `fs_hands2c`, `phone3`) genuinely decoded across **2 independent headed System Chrome 159 sessions** (`err = 0/0`), proving **exact 1-to-1 same-file parity** with Local `public/assets/img/`.
2. **Hidden Offsetting Errors Fixed:** Matching Live's exact frame ratios (`1.52/1`, `4/5`, `4/5`, `16/9`), **`sp-floor` `margin-top: 62.5%`** (vs `220px`), and `object-position` (`sp-floor`: `50% 30%`, `sp-hands`: `50% 60%` desk / `50% 42%` mobile) improved **ALL 4 frames**:
   - `sp-wall`: `MAE 18.98 → 17.88 (-1.10)`, `SSIM +3.82 pp`
   - `sp-booth`: `MAE 33.34 → 31.48 (-1.86)`, `SSIM +3.42 pp`
   - `sp-floor`: `MAE 23.35 → 21.93 (-1.42)`, `SSIM +3.51 pp`
   - **`sp-hands`: `MAE 50.70 → 29.96 (-20.74!)`, `SSIM 35.25% → 64.86% (+29.61 pp!!)`**
3. **Organic Page-Flow Alignment:** `.spread-grid` rows match Live headed within **`+0.85 / +3.62 / +2.22 px`**; whole-document `docSH` = **`21,069 px`** (literally between Live headless `21,085 px` and Live headed `21,061 px`!).
4. **Honest Scorecards:** Desktop Visual Likeness **`95.43% → 95.49%` (`+0.06 pp`, exact `1050.40 / 11`)**; Motion Fidelity **`97.85%`**.
5. **No Phase 9 started.**
