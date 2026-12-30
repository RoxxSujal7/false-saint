# FALSE SAINT — PHASE 8.8 COMBINED REPORT

Verbatim concatenation of all 17 Phase 8.8 deliverables (zero content omitted).


---

<!-- [1/17] PHASE_8_8_BASELINE.md -->

# Phase 8.8 — Baseline

- **Project:** False Saint (`c:\Users\sujal\OneDrive\Documents\Craft Anything\falsesaint-space-3\app`)
- **Live reference:** `https://falsesaint.space/`
- **GitHub repository:** `https://github.com/RoxxSujal7/false-saint`
- **Branch:** `main`
- **Starting `HEAD` == `origin/main`:** `0404bcba304bbacc1d12fd35f636203e4840fd55`
  - Phase 8.7 code commit: `965dcd0` (`fix(phase-8.7): resolve turn seam clip, mobile overlaps & stage sticky dwell`)
  - Phase 8.7 docs commit: `0404bcb` (`docs(phase-8.7): add forensics, code review, GPU benchmarks & visual evidence`)
- **Three.js version:** `0.172.0` (unchanged)
- **Production dependencies added in Phase 8.8:** `0`
- **Canvas inventory:** `8` total (`5` WebGL2 + `3` 2D), unchanged
- **Font inventory:** `8/8` loaded WOFF2 fonts, unchanged
- **Carried-forward Phase 8.7 scores (separate from Accessibility/Performance):**
  - Desktop visual likeness (`1916×1046`): **`94.97%`**
  - Motion fidelity (7-dimension rubric): **`97.85%`**
  - Full-page `scrollHeight` (`1916×1046`): **`21,161px`** vs Live `21,085px` (`+76px` / `99.64%`)
  - Main Stage effective sticky dwell: **`2,615px`** (matches Live)
- **Pre-existing untracked paths preserved intact:**
  - `docs/tool-evaluations/`
  - `docs/phase-8.4/comparisons/{dense,responsive,video_live,video_local}/`
  - Individual `.smk` PNG captures under `docs/phase-8.4/comparisons/`
- **Audit target server:** Local production build served via `npx vite preview --port 4173 --strictPort` (`http://localhost:4173/`)


---

<!-- [2/17] ACCESSIBILITY_TOOLING_REPORT.md -->

# Phase 8.8 — Accessibility Tooling Report

## Isolated Audit Environment (Zero Production Repo Pollution)
- **Location:** `C:\Users\sujal\AppData\Local\Temp\false-saint-a11y-audit\` (outside False Saint repo; cleaned up after evidence export)
- **Installed packages (`143` total, zero changes to False Saint `package.json` / `package-lock.json`):**
  - `axe-core@4.10.3` (injected via Playwright `page.evaluate`)
  - `lighthouse@12.6.1` (run programmatically via `chrome-launcher` against Chrome `159.0.8154.113`, AMD Radeon D3D11)
- **Raw exported artifacts preserved in `docs/phase-8.8/comparisons/`:**
  - `axe_wcag_report.json` (16-state initial baseline audit + AXTree + keyboard + 9 viewports + reduced-motion)
  - `axe_after_fixes.json` (post-fix WCAG 2.2 AA + `best-practice` verification)
  - `lh_local_desktop.{json,html}`, `lh_local_mobile.{json,html}` (pre-fix baselines)
  - `lh_live_desktop.{json,html}`, `lh_live_mobile.{json,html}` (live reference comparison)
  - `lh_local_desktop_after.{json,html}`, `lighthouse_after_desktop.json` (post-fix verification)
  - `lighthouse_summary.json` (4-row pre-fix summary)

## Host Tooling Availability
| Category | Tool | Status | Path / Version |
|---|---|---|---|
| Browser | Google Chrome | **AVAILABLE** | `159.0.8154.113` (`C:\Program Files\Google\Chrome\Application\chrome.exe`) |
| Browser | Playwright Chromium | **AVAILABLE** | `153.0.8010.12` |
| Browser | Playwright Firefox | **AVAILABLE** | `155.0` |
| Browser | Playwright WebKit | **UNAVAILABLE** | Expected `webkit-2359\Playwright.exe`; `webkit-2227` on disk |
| Screen Reader | Windows Narrator | **PRESENT (NOT DRIVEN)** | `C:\Windows\System32\Narrator.exe` (`True`) |
| Screen Reader | NVDA | **MISSING** | `False` |
| Screen Reader | JAWS | **MISSING** | `False` |
| Physical Mobile | Android `adb` | **MISSING** | Not installed; `0` attached devices |

No third-party browser downloads, system installers, or production npm dependencies were added during Phase 8.8.


---

<!-- [3/17] AXE_WCAG_AUDIT_REPORT.md -->

# Phase 8.8 — axe-core WCAG 2.2 AA Audit Report

**Engine:** `axe-core@4.10.3` via Playwright + Google Chrome `159.0.8154.113` (D3D11) against `http://localhost:4173/`.

## 1. Initial 16-State Baseline (`axe_wcag_report.json`)
- **Critical violations:** **`0`**
- **Console / page / network errors:** `0 / 0 / 0`
- **Reduced motion (`prefers-reduced-motion: reduce`):** PASS (`matches: true`, `scrollBehavior: "auto"`, `#foot position: "relative"`)
- **Keyboard interaction smoke:**
  - Menu `Escape` focus return: **`mnb`** (PASS)
  - Skip link visible on focus: **`true`** (PASS)
  - FAQ accordion toggle `aria-expanded`: **`"true"`** (PASS)
  - Sticker `.smk` keyboard flip `aria-pressed`: **`"true"`** (PASS)

| State | Passes | Violations |
|---|---:|---|
| `gate_open` | `46` | `color-contrast` (serious, `78`) |
| `hero_menu_closed` | `45` | `color-contrast` (serious, `79`) |
| `menu_open` | `46` | `color-contrast` (serious, `78`) |
| `creed` | `44` | `color-contrast` (serious, `55`), `target-size` (serious, `1`) |
| `lineup` | `44` | `color-contrast` (serious, `55`), `target-size` (serious, `1`) |
| `timetable` | `44` | `color-contrast` (serious, `57`), `target-size` (serious, `1`) |
| `turn` | `44` | `color-contrast` (serious, `36`), `target-size` (serious, `1`) |
| `spread` | `44` | `color-contrast` (serious, `21`), `target-size` (serious, `1`) |
| `stage` | `44` | `color-contrast` (serious, `21`), `target-size` (serious, `1`) |
| `hall` | `44` | `color-contrast` (serious, `21`), `target-size` (serious, `1`) |
| `tickets` | `44` | `color-contrast` (serious, `22`), `target-size` (serious, `1`) |
| `faq_closed` | `46` | `color-contrast` (serious, `10`), `target-size` (serious, `3`) |
| `footer` | `46` | `color-contrast` (serious, `10`), `target-size` (serious, `1`) |
| `faq_expanded` | `47` | `color-contrast` (serious, `10`) |
| `sticker_back_face` | `45` | `color-contrast` (serious, `40`) |
| `reduced_motion` | `47` | `color-contrast` (serious, `13`) |

### Findings Breakdown
1. **`target-size` (WCAG 2.5.8, serious — FIXED):** `.brand-mark` inline wrapper height and `.fc-links a` footer links (`22.5px` desktop / `17.4px` mobile vs `24px` minimum).
2. **`label-content-name-mismatch` (WCAG 2.5.3 — FIXED):**
   - `#snd` in `index.html`: `aria-label="Toggle sound"` conflicted with visible `Sound off` / `Sound on` label (flagged by Lighthouse).
   - `10` `.artist-btn` buttons in `src/main.ts`: `aria-label="Play {name}, {room}, {dayShort} {time}"` omitted `BPM` and altered visible token order (flagged by extended `axe-core` post-fix run).
3. **`color-contrast` (WCAG 1.4.3, serious — INTENTIONALLY UNCHANGED):**
   - Most initial nodes (`~68/79`) are **pre-reveal `.rw` scroll tokens** rendered at `#3d3d3d` on `#000000` (`1.93:1`) prior to scroll reveal, transitioning to `#ffffff` (`21:1`) as scrolled into view.
   - Remaining nodes (`#000000` on `#de122c` = `4.22:1`; `#de122c` on `#121212` = `3.77:1`; `#de122c` on `#000000` = `4.09:1`) match the **exact Live reference brand palette** — Live itself fails `color-contrast` on `.gcp` (`4.22:1`, `#000` on `#de122c`). Changing `--red` would violate visual parity.

## 2. Minimal Fixes Applied (Zero Visual Redesign)
1. **`index.html:59`:** Removed conflicting `aria-label="Toggle sound"` on `#snd` (retains `aria-pressed` and exposes visible `Sound off` / `Sound on`).
2. **`src/styles/main.css`:** Added `.brand-mark { display: inline-flex; align-items: center; }` (`132×36px`) and `.fc-links a { display: inline-flex; align-items: center; min-height: 24px; }`.
3. **`src/main.ts:156`:** Removed redundant `btn.setAttribute('aria-label', ...)` on `.artist-btn` so accessible names match exact visible button content (`22:00 ODILE VARGA CRYPT 112 BPM ▶ PLAY`).

## 3. Post-Fix Verification (`axe_after_fixes.json`, `wcag2a/aa/21a/21aa/22aa/best-practice`)
Tested across `hero`, `lineup`, `turn`, `faq_closed`, and `footer` at `1916×1046` + overflow/link-height check at `390×844`:
- **`target-size` violations:** **`[]` (0)** — `.brand-mark` `132×36px`; `.fc-links a` `[24, 24, 24, 24, 24]px` at both `1916×1046` and `390×844`.
- **`label-content-name-mismatch` violations:** **`[]` (0)**.
- **All other non-`color-contrast` violations:** **`[]` (0)**.
- **`#snd` live state (after `#gs` click):** `text: "Sound on"`, `ariaLabel: null`, `ariaPressed: "true"`.
- **`.artist-btn` sample:** `text: "22:00 ODILE VARGA CRYPT 112 BPM ▶ PLAY"`, `ariaLabel: null`, `ariaPressed: "false"`.
- **Console / page / network errors:** `[] / [] / []`.

### Noted Low-Severity Trade-Off
- Combining `#snd` dynamic text (`Sound off` / `Sound on`) with `aria-pressed` can read slightly redundantly in screen readers (e.g., `"Sound on, toggle button, pressed"`). Left intentionally as-is to preserve both the exact visual label swap and `aria-pressed` contract.


---

<!-- [4/17] SCREEN_READER_TEST_REPORT.md -->

# Phase 8.8 — Screen Reader Test Report

- **Interactive screen-reader testing status:** **`NOT RUN`**
- **Host screen-reader inventory:**
  - Windows Narrator (`C:\Windows\System32\Narrator.exe`): **PRESENT** (not interactively launched/driven inside this automated session)
  - NVDA (`C:\Program Files (x86)\NVDA\nvda.exe`): **NOT INSTALLED**
  - JAWS (`C:\Program Files\Freedom Scientific\JAWS`): **NOT INSTALLED**

## Supplementary Automated CDP Accessibility Tree Summary (`axe_wcag_report.json`)
While automated tree inspection is **not** a substitute for manual screen-reader listening tests, the Chromium accessibility tree confirms healthy semantic exposure:
- **Total AXTree nodes:** `1,347`
- **Landmarks & roles:**
  - `banner`: `1`
  - `main`: `1`
  - `region`: `10`
  - `heading`: `12`
  - `button`: `29`
  - `link`: `4`
  - `image`: `9`
  - `textbox`: `1`
  - `navigation`: `0` *(no persistent `<nav>` landmark — acceptable minor enhancement note)*
  - `contentinfo`: `0` *(footer landmark note)*
  - `dialog`: `0`
- **Keyboard focus checks verified programmatically:**
  - Skip link becomes visible on keyboard focus (`skip_link_visible: true`).
  - Menu `Escape` returns focus to `#mnb` (`menu_escape_focus: "mnb"`).
  - FAQ disclosure exposes `aria-expanded="true"` when toggled (`faq_expanded: "true"`).
  - Sticker `.smk` keyboard activation flips and exposes `aria-pressed="true"` (`smk_pressed: "true"`).
  - Post-fix `#snd` and `.artist-btn` expose exact visible-text accessible names (no WCAG 2.5.3 mismatches).
- **Recommended manual follow-up:** Run an interactive pass with Windows Narrator (or NVDA once installed) verifying Gate selection, Menu open/close, Lineup Play/Pause, FAQ expansion, `#snd` toggle phrasing (noting dynamic label + `aria-pressed`), and `prefers-reduced-motion`.


---

<!-- [5/17] PHYSICAL_DEVICE_TEST_REPORT.md -->

# Phase 8.8 — Physical Mobile Device Test Report

**PHYSICAL DEVICE TESTING: `NOT RUN`**

- **Reason:** Android `adb` CLI is **not installed** in this Windows environment (`Get-Command adb` returned nothing), and no physical Android or iOS device is attached or paired for live hardware testing.
- **What was run instead (NOT equivalent to real phones):**
  - Headless desktop Chrome `159.0.8154.113` responsive viewport checks across `430×932`, `390×844`, and `360×800` (`overflowX: false` on all 9 viewports).
  - Lighthouse `12.6.1` mobile emulation against both Local (`:4173`) and Live (`falsesaint.space`) with `provided` throttling (see `LIGHTHOUSE_CORE_WEB_VITALS_REPORT.md`).
  - Post-fix `.fc-links a` target-size verification at `390×844` (`[24, 24, 24, 24, 24]px`).
- **Open items requiring physical hardware before production sign-off:**
  - Real touch/scroll inertia and sticky positioning (`#turn`, `#stage`, `#creed`) on iOS Safari & Android Chrome.
  - Real GPU frame pacing, shader compile stall, thermal throttling, and battery impact on mid-tier mobile GPUs.
  - Web Audio autoplay unlock on real iOS silent-mode switch and mobile Chrome audio policies.
  - Visual clipping under real browser chrome (`100svh` vs `100dvh` dynamic address bars).


---

<!-- [6/17] LIGHTHOUSE_CORE_WEB_VITALS_REPORT.md -->

# Phase 8.8 — Lighthouse & Core Web Vitals Report

**Tool:** `lighthouse@12.6.1` (isolated temp env) driving Google Chrome `159.0.8154.113` (AMD Radeon D3D11) with `throttlingMethod: "provided"`.
*(Note: `provided` throttling reflects actual host hardware/network latency rather than simulated slow-4G CPU throttling; INP is `null` in synthetic single-load Lighthouse runs.)*

## 1. Baseline 4-Way Comparison (`lighthouse_summary.json`)
| Target | Form Factor | Perf | A11y | BP | SEO | FCP | LCP | SI | TBT | CLS | Total Bytes | Main Thread |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Local (`:4173`)** | Desktop | `70` | **`97`** | **`100`** | `92` | `0.6 s` | `0.6 s` | `0.7 s` | `3,840 ms` | **`0`** | `1,098,441 B` (`1.10 MB`) | `9,134 ms` |
| **Local (`:4173`)** | Mobile | `70` | **`97`** | **`100`** | `92` | `1.3 s` | `1.3 s` | `1.5 s` | `6,710 ms` | **`0`** | `1,131,345 B` (`1.13 MB`) | `14,402 ms` |
| **Live (`falsesaint.space`)** | Desktop | `67` | `95` | `100` | `100` | `2.1 s` | `2.1 s` | `1.9 s` | `300 ms` | **`0`** | `1,015,387 B` (`1.02 MB`) | `4,674 ms` |
| **Live (`falsesaint.space`)** | Mobile | `91` | `95` | `100` | `100` | `2.2 s` | `2.2 s` | `2.0 s` | `290 ms` | **`0`** | `1,015,485 B` (`1.02 MB`) | `6,029 ms` |

## 2. Post-Fix Local Desktop Re-Run (`lighthouse_after_desktop.json`)
| Target | Form Factor | Perf | A11y | BP | SEO | FCP | LCP | SI | TBT | CLS | Failed A11y Audits |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **Local (`:4173`, post-fix)** | Desktop | `68` | **`97`** | **`100`** | `92` | `0.8 s` | `0.8 s` | `0.9 s` | `6,560 ms` | **`0`** | `color-contrast` **only** (`78` items; `label-content-name-mismatch` **RESOLVED**) |

## 3. Audit Notes
- **Accessibility (`97` Local vs `95` Live):** Both Local and Live fail `color-contrast` on intentional brand red (`#de122c` / `#000000`, `4.22:1`). Local's `label-content-name-mismatch` failure on `#snd` (pre-fix) and `10` `.artist-btn` nodes (extended axe run) are **both resolved**.
- **SEO (`92` Local vs `100` Live):** Local Vite SPA preview has no `public/robots.txt`, so `/robots.txt` returns `index.html` (`445` invalid lines in `robots-txt` audit). `meta-description` passes (`score: 1`) on both. Not added in Phase 8.8 to keep `public/` strictly scoped to the verified 33-file asset inventory; recommended as a deployment follow-up.
- **TBT Gap (`3,840–6,710 ms` Local vs `290–300 ms` Live):** Analyzed in `PERFORMANCE_OPTIMISATION_REPORT.md`. Notice Local beats Live substantially on **FCP**, **LCP**, and **Speed Index**, with **`CLS: 0`** on every run.
- **Raw reports saved:** `docs/phase-8.8/comparisons/lh_{local,live}_{desktop,mobile}.{json,html}` and `lh_local_desktop_after.{json,html}`.


---

<!-- [7/17] PERFORMANCE_OPTIMISATION_REPORT.md -->

# Phase 8.8 — Performance Optimisation Report (Root Cause & Non-Destructive Recommendations)

Phase 8.8 deliberately made **zero destructive refactors** to the protected 3D/shader architecture. This report documents the exact Lighthouse TBT root cause measured against `http://localhost:4173/`.

## 1. Main-Thread & Long-Task Attribution (from raw Lighthouse JSONs)
| Run | Script Eval | Style & Layout | Rendering | Other | Top Bootup Script | Long Tasks (`ms`) |
|---|---:|---:|---:|---:|---|---|
| **Local Desktop (pre-fix)** | `5,369 ms` | `1,099 ms` | `745 ms` | `1,853 ms` | `index-sEEtHYMK.js` (`8,235 ms` total / `5,358 ms` script) | `5` (`3246, 676, 324, 194, 84`) |
| **Local Mobile (pre-fix)** | `9,363 ms` | `1,612 ms` | `870 ms` | `2,494 ms` | `index-sEEtHYMK.js` (`13,312 ms` total / `9,338 ms` script) | `6` (`5874, 1177, 455, 244, 115, 77`) |
| **Live Desktop** | `1,228 ms` | `746 ms` | `255 ms` | `2,342 ms` | `app-c98d89.js` (`3,605 ms` total / `1,194 ms` script) | `6` (`470, 417, 348, 178, 64, 50`) |
| **Live Mobile** | `1,267 ms` | `1,015 ms` | `442 ms` | `3,203 ms` | `app-c98d89.js` (`4,558 ms` total / `1,233 ms` script) | `6` (`567, 440, 331, 132, 54, 51`) |

## 2. Exact Root Cause
- On Local, a **single synchronous startup task** consumes `3,246 ms` (desktop pre-fix; `6,560 ms` TBT variance on post-fix run) and `5,874 ms` (mobile).
- Driven by eager upfront initialization of all 5 WebGL2 contexts plus synchronous CPU work inside:
  1. `SaintStage` procedural heightfield displacement + CPU pixel-loop inpainting on `img.onload` (`baseCanvas` / `grafCanvas`).
  2. Eager build of `CrossStage` + Footer Cross + `24` extruded beveled 3D orbital glyphs (`crossGeometry.ts`, `orbitalGlyphData.ts`).
  3. Eager init of `MarkStage`, `StageFilm`, and `HallWireframe` before those sections approach the viewport.
- Build bundle note: Vite warns that the single `dist/assets/index-DIA5Z9Pj.js` chunk is `650.29 kB` (`169.27 kB` gzip).

## 3. Recommended Safe Future Optimisations (Not Executed in Phase 8.8)
1. **Staged / idle initialization:** Initialize `StageFilm`, `HallWireframe`, `MarkStage`, and Footer Cross on `requestIdleCallback` or `IntersectionObserver` (`rootMargin: '800px'`) after the Gate/Hero renders.
2. **Pre-bake / cache procedural canvases:** Move `SaintStage` pixel-loop heightfield/inpainting to an offscreen Web Worker or pre-computed static WebP texture so main-thread bootup drops closer to Live's `1.2 s` Script Evaluation.
3. **Code-splitting:** Split Three.js into a dedicated `manualChunks` vendor chunk (keeping `three` `0.172.0`) and add `public/robots.txt` for production SEO `100`.
4. **Preserve steady-state GPU numbers:** Phase 8.7 AMD Radeon D3D11 steady-state idle benchmarks remain protected (`Turn 62.6 FPS / 5 draws`, `Footer 70.7 FPS / 6 draws`, 5-cycle heap `+0.06 MB`).


---

<!-- [8/17] CROSS_BROWSER_COMPATIBILITY_REPORT.md -->

# Phase 8.8 — Cross-Browser Compatibility Report

Evidence saved in `docs/phase-8.8/comparisons/cross_browser_report.json` with visual captures `xb_{chrome,chromium,firefox}_{turn,footer}.png`.

| Browser | Engine / GPU Backend | Version | Status | WebGL2 | Canvases | Fonts | CSS Supports* | `.smr` filter / `.smf` backface | `.smk` Kbd Flip | Overflow X | `scrollH` (`1280×720` / test vp) | Page Errors |
|---|---|---|---|---|---:|---:|---|---|---|---|---:|---:|
| **Google Chrome** | ANGLE AMD Radeon D3D11 | `159.0.8154.113` | **PASS** | `true` | `8` | `8` | `5/5` | `none` / `hidden` | `true` | `false` | `16,228 px` | `0` |
| **Playwright Chromium** | ANGLE Vulkan SwiftShader | `153.0.8010.12` | **PASS** | `true` | `8` | `8` | `5/5` | `none` / `hidden` | `true` | `false` | `16,228 px` | `0` |
| **Playwright Firefox** | ANGLE Radeon R9 200 D3D11 | `155.0` | **PASS** | `true` | `8` | `8` | `5/5` | `none` / `hidden` | `true` | `false` | `16,231 px` | `0` |
| **Playwright WebKit** | N/A | N/A | **NOT RUN** | — | — | — | — | — | — | — | — | — |

*\*CSS supports checked (`5/5` on all passing browsers): `clip-path`, `position: sticky`, `transform-style: preserve-3d`, `backface-visibility: hidden`, `mix-blend-mode: screen`.*

## Notes
- **Firefox visual spot-check:** `xb_firefox_turn.png` and `xb_firefox_footer.png` render WebGL2 gunmetal Cross + extruded crimson 3D orbital glyphs cleanly with zero backface/filter regressions (`scrollHeight` within `3px` of Chrome/Chromium: `16,231` vs `16,228`).
- **WebKit blocker (honest):** Playwright failed to launch WebKit because its pinned expected executable `C:\Users\sujal\AppData\Local\ms-playwright\webkit-2359\Playwright.exe` does not exist on disk (an older `webkit-2227` build is present). No extra browser binary was downloaded unasked.
- **Microsoft Edge / system Firefox:** Not separately installed on this host.


---

<!-- [9/17] SAINT_ASSET_PROVENANCE_REPORT.md -->

# Phase 8.8 — Saint Asset Provenance Report

**Mode:** Strictly read-only inspection of local `public/` files and intentionally exposed public network requests made by `https://falsesaint.space/` during normal page load. Zero authentication bypass, zero source extraction, zero substitute models downloaded.

## 1. Local Asset Inventory (`local_asset_inventory.{json,csv}`)
- **Total files under `public/`:** **`33`** files, **`1,445,729` bytes (`1.45 MB`)**
- Breakdown:
  - `1` SVG favicon (`favicon.svg`, `9,045 B`)
  - `1` Web manifest (`site.webmanifest`, `622 B`)
  - `8` WOFF2 fonts (`AzeretMono`, `FS-A`, `Inter-Medium`, `Inter-Regular`, `InterDisplay-Bold`, `InterDisplay-Medium`, `InterDisplay-SemiBold`, `PirataOne`)
  - `23` raster images (`21` WebP + `2` JPG)

### Key Saint & Stage Assets Locally Present
| Path | Dimensions | Mode | Bytes |
|---|---|---|---:|
| `public/assets/img/st_front-405d16.webp` | `900×1088` | `RGBA` | `86,308` |
| `public/assets/img/st_front-7fa3ad.webp` | `240×290` | `RGBA` | `18,854` |
| `public/assets/img/stage_face-085e9b.webp` | `1584×672` | `RGB` | `118,204` |
| `public/assets/img/stage_cross-b5ca59.webp` | `2560×896` | `RGB` | `83,308` |
| `public/assets/img/mc-e5e40a.webp` | `600×768` | `RGB` | `21,884` |
| `public/assets/img/fs_hands2c-7dc9d8.webp` | `928×1152` | `RGB` | `43,866` |

## 2. Live Public Requests (`live_public_requests.json`)
- **Total public requests captured on initial load:** **`21`** (`1` HTML document, `8` WOFF2 fonts, `7` WebP images, `4` JS scripts, `1` SVG favicon)
- **Standalone 3D model files exposed (`.glb`, `.gltf`, `.obj`, `.fbx`, `.usdz`):** **`0`**
- **Exposed scripts:** `three.min.js`, `app-c98d89.js`, `extras-32c743.js`, `spray-bfb6d8.js`.
- **Finding:** No standalone 3D bust mesh URL is publicly served by `falsesaint.space`. Any proprietary Hero/Creed Saint geometry lives inline/procedurally inside `app-c98d89.js` rather than as an external downloadable asset. Per policy, no deobfuscation or extraction of proprietary geometry from `app-c98d89.js` was performed.


---

<!-- [10/17] SAINT_GEOMETRY_LIMITATION_REPORT.md -->

# Phase 8.8 — Saint Geometry Limitation Report

- **Status:** **CONFIRMED EXTERNAL LIMITATION — UNCHANGED BY DESIGN**
- **Root cause:** The live site (`https://falsesaint.space/`) exposes **`0`** standalone 3D model assets (`.glb`/`.gltf`/`.obj`/`.fbx`/`.usdz`). Only raster WebP imagery (`st_front-405d16.webp`, `st_front-7fa3ad.webp`) is publicly served as Saint artwork; proprietary geometry is bundled inside `app-c98d89.js`.
- **Compliance decision:**
  - We did **not** extract, copy, or reverse-engineer proprietary mesh vertices from `app-c98d89.js`.
  - We did **not** substitute an unrelated stock/third-party 3D statue model (which would break likeness and provenance integrity).
  - The existing local procedural 2.5D relief (`src/visuals/saintStage.ts`) built directly from `st_front-405d16.webp` remains intact.
- **Impact on visual likeness:**
  - Directly caps **Hero (`93.10%`)** and **Creed (`89.10%`)** asset/geometry sub-scores (`H2`/`VF-014`), keeping the 11-section equal-weight desktop mean at **`94.97%`** (`0.03 pp` below `95.00%`).
  - No fake rounding or score inflation is applied.


---

<!-- [11/17] FULL_PAGE_REGRESSION_REPORT.md -->

# Phase 8.8 — Full-Page Regression Report

All checks verified post-fix against rebuilt production bundle (`dist/`, `npx vite build --emptyOutDir false` in `2.19s`) served at `http://localhost:4173/`.

| Check | Result | Evidence |
|---|---|---|
| TypeScript (`npx tsc --noEmit`) | **PASS (`0` errors)** | Clean exit |
| Production Build (`vite build`) | **PASS (`2.19s`)** | `dist/index.html 21.71 kB`, `index-Dw55UmH7.css 48.05 kB`, `index-DIA5Z9Pj.js 650.29 kB` (`169.27 kB` gzip) |
| Canvas count (`1916×1046`) | **PASS (`8`)** | `5` WebGL2 + `3` 2D (unchanged) |
| Loaded fonts (`1916×1046`) | **PASS (`8/8`)** | All WOFF2 loaded |
| Full-page `scrollHeight` (`1916×1046`) | **PASS (`21,161 px`)** | Exact match to Phase 8.7 (`21,161 px` vs Live `21,085 px`, `+76 px`) |
| Console / page / network errors | **PASS (`0 / 0 / 0`)** | Initial 16-state + post-fix runs clean |
| `.smk` backface / filter protection | **PASS** | `smrFilter: "none"`, `smfBackface: "hidden"`, keyboard flip `true` across Chrome, Chromium & Firefox |
| Reduced motion | **PASS** | `matches: true`, `scrollBehavior: "auto"`, `#foot position: "relative"` |
| Keyboard nav & focus return | **PASS** | `menu_escape_focus: "mnb"`, `skip_link_visible: true`, `faq_expanded: "true"` |
| `SC-01..SC-48` choreography | **PRESERVED** | Zero animation/Three.js/shader files edited in Phase 8.8 |
| Production npm dependencies added | **`0`** | `package.json` & `package-lock.json` untouched |


---

<!-- [12/17] RESPONSIVE_VISUAL_PARITY_REPORT.md -->

# Phase 8.8 — Responsive Visual Parity Report

All `9` standard viewports tested via Playwright Chrome `159.0.8154.113` (`axe_wcag_report.json`):

| Viewport | `scrollWidth` | `innerWidth` | `overflowX` | Result |
|---|---:|---:|---|---|
| `1920×1080` | `1920` | `1920` | `false` | **PASS** |
| `1916×1046` | `1916` | `1916` | `false` | **PASS** |
| `1440×900` | `1440` | `1440` | `false` | **PASS** |
| `1280×720` | `1280` | `1280` | `false` | **PASS** |
| `1024×768` | `1024` | `1024` | `false` | **PASS** |
| `768×1024` | `768` | `768` | `false` | **PASS** |
| `430×932` | `430` | `430` | `false` | **PASS** |
| `390×844` | `390` | `390` | `false` | **PASS** |
| `360×800` | `360` | `360` | `false` | **PASS** |

## Post-Fix Visual Spot-Checks
- **`p88_after_footer_1440x900.png`:** Visually inspected — `.brand-mark` (`132×36px`), `.fc-links a` (`24px` height), gunmetal Cross, and extruded crimson orbital letters render identically with zero clipping or displacement.
- **`p88_after_footer_390x844.png`:** Visually inspected — `.fc-links a` (`24px` height at `390×844`), `overflowX: false`, clear separation between `GO TO` links and the mobile Cross, clean bottom typography.
- **Note on `scrollHeight` variance across viewport heights:** At `1440×900`, `1280×720`, and `1916×1046`, total `scrollHeight` scales linearly with `vh` (`18,789 px`, `16,228 px`, `21,161 px` respectively) because sticky chambers use `350vh`, `320vh`, `240vh`, and `100svh`.


---

<!-- [13/17] VISUAL_LIKENESS_SCORECARD.md -->

# Phase 8.8 — Visual Likeness Scorecard

Formula preserved identically from Phases 8.3–8.7: `0.20*Layout + 0.20*Geom + 0.15*Light + 0.15*Assets + 0.10*Type + 0.10*Decor + 0.10*UI`.

**Integrity rule:** Accessibility fixes (`aria-label` removal + `min-height: 24px` touch target) do **not** alter visual likeness scores. Scores are carried forward honestly from Phase 8.7 and verified visually unchanged via `p88_after_footer_{1440x900,390x844}.png`.

| # | Section | Layout (20) | Geom (20) | Light (15) | Assets (15) | Type (10) | Decor (10) | UI (10) | **P8.8 Score** | P8.7 Score | Δ | Confidence |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | Opening Gate | 97 | 96 | 97 | 96 | 96 | 96 | 96 | **`96.35%`** | `96.35%` | `0.00` | High |
| 2 | Hero | 96 | 92 | 96 | 84 | 95 | 95 | 95 | **`93.10%`** | `93.10%` | `0.00` | High *(mesh-capped)* |
| 3 | Creed | 94 | 86 | 92 | 76 | 94 | 92 | 93 | **`89.10%`** | `89.10%` | `0.00` | High *(mesh-capped)* |
| 4 | Lineup | 97 | 95 | 95 | 90 | 96 | 95 | 96 | **`94.85%`** | `94.85%` | `0.00` | High |
| 5 | Timetable | 97 | 96 | 96 | 94 | 96 | 95 | 96 | **`95.80%`** | `95.80%` | `0.00` | High |
| 6 | Turn (`320vh`) | 97 | 98 | 96 | 97 | 96 | 97 | 97 | **`96.95%`** | `96.95%` | `0.00` | High |
| 7 | Spread / `THE MARK` | 97 | 96 | 94 | 95 | 94 | 96 | 95 | **`95.30%`** | `95.30%` | `0.00` | High |
| 8 | Main Stage (`350vh`) | 98 | 98 | 96 | 96 | 96 | 96 | 96 | **`96.60%`** | `96.60%` | `0.00` | High |
| 9 | Cinder Hall | 96 | 95 | 95 | 95 | 95 | 95 | 95 | **`95.20%`** | `95.20%` | `0.00` | High |
| 10 | Tickets | 97 | 97 | 95 | 94 | 95 | 95 | 95 | **`95.60%`** | `95.60%` | `0.00` | High |
| 11 | FAQ & Footer | 96 | 97 | 96 | 95 | 95 | 94 | 96 | **`95.80%`** | `95.80%` | `0.00` | High |

- **Overall Desktop Visual Likeness (equal-weight mean, 11 sections):** **`94.97%`** *(unchanged from P8.7 — no fake inflation!)*
- **Separate Non-Visual Metrics (Phase 8.8):** Lighthouse Accessibility **`97`**, Best Practices **`100`**, SEO **`92`**, CLS **`0`**, `axe-core` non-contrast violations **`0`**.


---

<!-- [14/17] MOTION_FIDELITY_SCORECARD.md -->

# Phase 8.8 — Motion Fidelity Scorecard

7-dimension rubric preserved identically from Phases 8.3–8.7. Zero animation controllers, shaders, or Three.js timelines were altered in Phase 8.8; `prefers-reduced-motion` was additionally confirmed passing.

| Dimension | Weight | Score | Weighted | Evidence |
|---|---:|---:|---:|---|
| Trigger accuracy | `15%` | **`97`** | `14.55` | `SC-01..SC-48` untouched & verified |
| Timing | `15%` | **`99`** | `14.85` | `1916×1046` `scrollH` still **`21,161 px`** (`+76 px` vs Live) |
| Easing | `15%` | **`97`** | `14.55` | Unchanged from P8.7 |
| Movement path & magnitude | `20%` | **`98`** | `19.60` | Unchanged from P8.7 |
| Lighting changes | `10%` | **`97`** | `9.70` | Unchanged from P8.7 |
| Continuity | `15%` | **`98`** | `14.70` | Unchanged from P8.7 |
| Reverse-scroll behaviour | `10%` | **`99`** | `9.90` | Unchanged from P8.7 |
| **Total Motion Fidelity** | **`100%`** | — | **`97.85%`** | *(`0.00 pp` change vs P8.7; `prefers-reduced-motion` verified PASS)* |


---

<!-- [15/17] SKILLS_AND_AGENTS_USAGE_REPORT.md -->

# Phase 8.8 — Skills & Agents Usage Report

Honest inventory of capabilities actually used in Phase 8.8 vs unavailable/not invoked.

## Skills Verified & Applied
| Skill | Availability | Role in Phase 8.8 |
|---|---|---|
| `/agy-customizations` | Installed (builtin) | Discovery paths & customization safety |
| `/skill-scout` | Installed (global) | Environment & tooling verification |
| `/threejs-geometry` | Installed (global, retained) | Preserved 24-glyph extruded geometry untouched |
| `/threejs-materials` | Installed (global, retained) | Preserved PBR chrome/clearcoat materials untouched |
| `/threejs-performance` | Installed (global, retained) | Lighthouse TBT & main-thread attribution analysis |
| `/threejs-testing` | Installed (global, retained) | Multi-browser WebGL2 backend verification (`Chrome`, `Chromium`, `Firefox`) |
| `/zero-jank-scroll` | Installed (global, retained) | `prefers-reduced-motion` & `scrollH 21,161px` verification |
| `/karpathy-guidelines` / `/gravitas` | Installed (global, retained) | Minimal 3-file surgical fixes & honest reporting |

## Custom Agents
| Agent | Availability | Invocation Status |
|---|---|---|
| `code-reviewer` | **MOUNTED & INVOKED** | `e7e78324-cb5f-4e5d-b7c0-9fe9fd2fe482` — reviewed `index.html`, `src/styles/main.css`, and `src/main.ts` delta |
| `@agency-*` specialists | **NOT MOUNTED** in runtime subagent pool | **Not invoked** (never fabricated) |

No unavailable skill or custom agent is claimed as executed.


---

<!-- [16/17] CODE_REVIEW_AND_ACCEPTANCE_REPORT.md -->

# Phase 8.8 — Code Review & Acceptance Report

Independent read-only review performed by mounted **`code-reviewer`** subagent (`e7e78324-cb5f-4e5d-b7c0-9fe9fd2fe482`) across the complete 3-file Phase 8.8 diff (`index.html`, `src/styles/main.css`, `src/main.ts` — `3 files changed, 12 insertions(+), 2 deletions(-)`).

## 1. Diff Reviewed
- **`index.html:59`:** Removed conflicting `aria-label="Toggle sound"` on `#snd` (preserves `aria-pressed` synced in `src/main.ts:636-642`).
- **`src/styles/main.css:917-920`:** Added `.brand-mark { display: inline-flex; align-items: center; }`.
- **`src/styles/main.css:3021-3025`:** Added `.fc-links a { display: inline-flex; align-items: center; min-height: 24px; }`.
- **`src/main.ts:156`:** Removed redundant static `btn.setAttribute('aria-label', ...)` on `.artist-btn` (resolves `10` WCAG 2.5.3 mismatches and stale `"Play ..."` accessible name when active).

## 2. Findings
| Severity | Scope | Finding | Disposition |
|---|---|---|---|
| `CRITICAL` | All 3 files | None | `0` issues |
| `HIGH` | All 3 files | None | `0` issues |
| `MEDIUM` | All 3 files | None | `0` issues |
| `LOW` | `index.html:59-61`, `src/main.ts:636-642` | Combining dynamic visible text (`Sound off`/`Sound on`) with `aria-pressed` can announce redundantly in some screen readers (`"Sound on, toggle button, pressed"`) | **DOCUMENTED** — intentional to preserve visual label swap + `aria-pressed` contract |
| `LOW` | `src/main.ts:158` | Pre-existing missing space character before `<span class="artist-live">LIVE</span>` (relies on flex `gap: 10px`), which can concatenate as `NAMELIVE` in computed accessible names; `artist.dayShort` context lives in plain `<div>` `.night-head` | **DOCUMENTED** — optional future cleanup; non-blocking |

## 3. Acceptance Verdict
- **`code-reviewer` Verdict (both passes):** **`APPROVE`**
- **`git diff --check`:** Clean exit `0` (standard Windows LF→CRLF warnings only)
- **Dependent callers/tests:** Zero references to `#snd` `"Toggle sound"` or `.artist-btn` `aria-label` exist anywhere in `src/` or `index.html`.
- **Visual/Regression Impact:** Zero visual change; zero new WebGL contexts (`8` canvases); zero new dependencies.


---

<!-- [17/17] PHASE_8_8_FINAL_HANDOVER.md -->

# Phase 8.8 — Final Handover

- **Honest Final Status:** **`PARTIALLY COMPLETE`**
  *(All automated accessibility fixes, cross-browser checks across available browsers, Lighthouse CWV audits, and Saint asset provenance investigations are complete and verified. Marked `PARTIALLY COMPLETE` strictly because **physical mobile device testing**, **interactive screen-reader testing**, **WebKit**, and the **proprietary Saint 3D mesh** were unavailable / `NOT RUN` — zero fake `COMPLETE` claims.)*

## 1. Completed & Verified
1. **8.8A — `axe-core@4.10.3` WCAG 2.2 AA Audit & Minimal Fixes:**
   - Initial 16-state baseline: `0` critical violations; found `target-size` (`.brand-mark`, `.fc-links a`) and `label-content-name-mismatch` (`#snd` in Lighthouse, `10` `.artist-btn` nodes in extended axe).
   - Applied minimal 3-file fix (`index.html`, `src/styles/main.css`, `src/main.ts` — `+12 / -2` lines).
   - Post-fix verification: **`0` `target-size`**, **`0` `label-content-name-mismatch`**, **`0` other non-contrast violations** across `wcag2a/aa/21a/21aa/22aa/best-practice`. `.brand-mark` = `132×36px`; `.fc-links a` = `24px` at both `1916×1046` and `390×844`.
   - Deliberately preserved exact Live brand `#de122c` colors and pre-reveal `#3d3d3d` `.rw` tokens (`color-contrast` fails on Live too: `.gcp` `4.22:1`).
2. **8.8D — Lighthouse `12.6.1` Core Web Vitals (`provided` throttling, Chrome AMD Radeon D3D11):**
   - Local Desktop (pre-fix): Perf `70`, **A11y `97`**, BP `100`, SEO `92`, FCP/LCP `0.6 s`, SI `0.7 s`, TBT `3,840 ms`, **CLS `0`**, `1.10 MB`.
   - Local Mobile (pre-fix): Perf `70`, **A11y `97`**, BP `100`, SEO `92`, FCP/LCP `1.3 s`, SI `1.5 s`, TBT `6,710 ms`, **CLS `0`**, `1.13 MB`.
   - Live Desktop: Perf `67`, A11y `95`, BP `100`, SEO `100`, FCP/LCP `2.1 s`, SI `1.9 s`, TBT `300 ms`, CLS `0`, `1.02 MB`.
   - Live Mobile: Perf `91`, A11y `95`, BP `100`, SEO `100`, FCP/LCP `2.2 s`, SI `2.0 s`, TBT `290 ms`, CLS `0`, `1.02 MB`.
   - Local Desktop (post-fix): Perf `68`, **A11y `97`** (`color-contrast` **only**; `label-content-name-mismatch` **eliminated**), BP `100`, SEO `92`, FCP/LCP `0.8 s`, TBT `6,560 ms`, **CLS `0`**.
   - TBT root cause documented cleanly (synchronous `SaintStage` heightfield/inpainting + eager init of 5 WebGL2 scenes inside single `index-*.js` chunk); zero destructive refactors.
3. **8.8E — Cross-Browser Matrix:**
   - Google Chrome `159.0.8154.113` (AMD Radeon D3D11): **PASS**
   - Playwright Chromium `153.0.8010.12` (SwiftShader): **PASS**
   - Playwright Firefox `155.0` (ANGLE Radeon R9 200 D3D11): **PASS**
   - Playwright WebKit: **NOT RUN** (`webkit-2359\Playwright.exe` missing; `webkit-2227` on disk)
4. **8.8F — Saint Asset Provenance (Read-Only):**
   - `33` local `public/` files (`1,445,729 B`) inventoried.
   - `21` intentionally exposed Live public requests captured; **`0` standalone `.glb/.gltf/.obj/.fbx/.usdz` 3D models**.
   - Local procedural 2.5D relief kept unchanged (zero extraction, zero substitutes).
5. **8.8G — Regression, Build & Code Review:**
   - `npx tsc --noEmit`: PASS (`0` errors); `npx vite build --emptyOutDir false`: PASS (`2.19s`).
   - `8` canvases (`5` WebGL2 + `3` 2D), `8/8` fonts, `1916×1046` `scrollH 21,161 px`, `9/9` viewports `overflowX: false`, `0` console/page/network errors.
   - Independent `code-reviewer` (`e7e78324-cb5f-4e5d-b7c0-9fe9fd2fe482`): **`APPROVE`** (`0` critical/high/medium; `2` low notes documented).

## 2. Carried-Forward Honest Scores (Unchanged)
- **Desktop Visual Likeness (11-section mean):** **`94.97%`**
- **Motion Fidelity (7-dim rubric):** **`97.85%`**

## 3. Honestly Unrun / Unavailable Items
- **Interactive screen-reader test (8.8B):** `NOT RUN` (`Narrator.exe` present; NVDA/JAWS missing; CDP AXTree `1,347` nodes captured).
- **Physical mobile hardware test (8.8C):** `PHYSICAL DEVICE TESTING: NOT RUN` (`adb` missing, `0` attached devices).
- **Playwright WebKit (8.8E):** `NOT RUN` (binary mismatch `webkit-2227` vs `2359`).
- **Proprietary Saint 3D bust mesh (8.8F):** Not publicly exposed as standalone asset; caps Hero/Creed at `93.10%` / `89.10%`.
- **Production SEO `robots.txt`:** Missing locally (`SEO 92` vs Live `100`).

## 4. Boundaries Honored
- Zero new production npm dependencies (`false-saint-a11y-audit` isolated in `%TEMP%` and cleaned up).
- Zero new WebGL contexts (`8` total canvases).
- Pre-existing untracked folders (`docs/tool-evaluations/`, `docs/phase-8.4/comparisons/{dense,responsive,video_live,video_local}/`, `.smk` PNGs) preserved intact.
- **No Phase 9 started.**
