# Phase 1 — Complete Animation & Motion Forensic Audit

**Methodologies Applied:** `/improve-animations` (read-only audit against `AUDIT.md` 8 categories) + `/review-animations` (`Before | After | Why` findings table + tiered `Block` verdict)  
**Motion Stack:** Vanilla CSS transitions & `@keyframes` + Three.js render loop (`requestAnimationFrame`) + `window.setInterval` + native `scrollIntoView({ behavior: 'smooth' })`. Zero GSAP / Framer Motion / Lenis / WAAPI.  
**CSS Easing Tokens (`src/styles/main.css:70–73`):** `--e: cubic-bezier(0.2, 0.7, 0.2, 1)`, `--d1: 0.16s`, `--d2: 0.32s`, `--d3: 0.6s` (note: `--d1`, `--d2`, `--d3` are **dead unused tokens** — never referenced anywhere in `main.css`!).

---

## 1. Complete Animation Inventory (All 10 Site Areas)

| Section / Element | Source | Trigger | Start → End | Duration / Easing | Scroll / Cleanup / Failure |
|---|---|---|---|---|---|
| **Entry Gate** (`#gate`) | `main.css:382–485`, `main.ts:340–353` | Click `#gs`/`#gq` | Halves `translateX(±101%)` (desktop) / `translateY(±101%)` (mobile), badge `opacity 1→0` | `0.72s cubic-bezier(0.76,0,0.24,1)` + `680ms` timeout | **BUG:** `setTimeout(680ms)` cuts off `.gate-half` **40ms BEFORE** its `720ms` transform completes! Also leaves **stuck `"ENTER"` custom cursor pill** (`#cur.big`) across the entire site until mouse moves! |
| **Entry EQ Bars** (`.gate-eq b`) | `main.css:445–456, 487–490` | Ambient | `scaleY(0.55) ↔ scaleY(1.1)` | `0.9s infinite ease-in-out` | Continuous GPU `transform`, paused under `prefers-reduced-motion`. Stays animated even while off-screen until `display: none`. |
| **Cycling Badge** (`#gateBadge`, `#headerBadge`) | `main.ts:20–39`, `main.css:322–380` | `setInterval(2600ms)` | Hard `opacity`/`visibility` flip across 4 items | Instant (no opacity transition!) | **BUG:** Two `setInterval` timers are **never cleared** on `pagehide`. Badge `background` fades `0.25s ease` while inner text snaps instantly — jarring crossfade. |
| **Custom Cursor** (`#cur`) | `main.css:235–290`, `main.ts:524–557` | `pointermove` + `1200ms` idle | `10×10px` square → `auto×32px` label pill; idle `scale(1↔1.7)` | `width/height/padding 0.16s var(--e)`; idle `2.4s ease-in-out` | **HIGH BUG 1:** Animates **layout properties** (`width`, `height`, `padding`) + `left`/`top` on every `pointermove` instead of `transform: translate3d()`. **HIGH BUG 2:** Label never clears when hovered element becomes `display: none` (`#gate`), causing stuck `"ENTER"` pill (`local-02` through `local-11`). |
| **Full-Screen Menu** (`#menu`) | `main.css:577–660`, `main.ts:363–392` | Click `#mnb` / `Esc` | `opacity 0→1`, `visibility`, icon bars rotate `±45°`, links `translateX(8px)` | `0.32s var(--e)`; icon `top/transform 0.25s` | **BUG:** `.mnb-icon b` animates layout property `top` instead of `transform: translateY()`. Menu preview image swaps `src` abruptly with no crossfade despite CSS `transition: opacity 0.25s ease`. |
| **Hero Saint & Embers** (`saintStage.ts`) | `saintStage.ts:357–436` | `rAF` + scroll + `pointermove` | Shift `x: 0→1.72`, `rotY: 0→-0.34`, embers `rotY`, light intensity | Continuous damped `0.06` lerp | **BUG:** No lineup horizontal scanline dissolve. `embers` snap off at `alpha <= 0.01`. Uses `pointermove` without checking coarse pointer. |
| **Hero Hold-to-Raise** (`#holdLight`) | `main.ts:474–499`, `main.css:747–778` | `pointerdown`/`keyup` | `holdLevel` ramps `+0.65/s`, decays `-0.42/s` | Asymmetric ramp/decay (good concept) | **BUG:** Counter flashes `019` at rest from fake `syntheticBeat` energy; **button does not exist on live reference** and collides with hero metadata at `768×1024` & `375×812`. |
| **Word-by-Word Reveals** (`.reveal-words .rw`) | `main.css:930–942`, `main.ts:69–91` | Global `rAF` loop | `color: var(--dim)` / `#4a2a2e` → `#fff` | `0.16s linear` | **P0 BUG:** Measures `getBoundingClientRect().top` inside sticky parents! `#turnCrossText` stays **frozen at `12/22` lit words** across the entire `#turn` scroll range. |
| **Creed Seal** (`.seal-spin`) | `main.css:876–883` | Ambient | `rotate(0deg → 360deg)` | `22s linear infinite` | Clean GPU transform; honors `prefers-reduced-motion`. |
| **Lineup Hover & Player** (`#nights`, `#plr`) | `main.css:281–283, 1004–1065, 1814–1896`, `main.ts:396–434` | Hover / click artist | Sibling rows `opacity: 0.34`; `#plr` `translateY(105% → 0)` | `0.2s ease` / `0.3s var(--e)` | **HIGH BUG:** `audio.subscribe()` triggers at ~60Hz during playback, rewriting `innerHTML` of all 10 artist buttons + redrawing waveform every frame! |
| **Timetable Switching & Spray** (`#nights2`) | `main.ts:138–186, 420–434` | Click day tab | Instant DOM rebuild (`innerHTML = ''`) + `rAF` `drawSprayOval()` | None on panel swap | Abrupt content pop on tab switch; misses brief fade/crossfade transition. |
| **Turn Cross** (`#turn`, `crossStage.ts`) | `crossStage.ts:261–286` | `sectionProgress(#turn)` | `rotY: -0.35→0.65 * 1.45π`, `ring.rotY`, bass `scale: 1 + bass*0.065` | Continuous rAF | Wrong section placement for orbiting ring; no drag-to-turn despite `data-cur="Turn"`; missing horizontal Saint→Cross glitch wipe. |
| **Spread Photos** (`#spread`) | `main.css:1343–1348` | `:hover` | `img transform: scale(1.03)` | `0.6s var(--e)` | **Ungated `:hover`** (fires sticky hover on mobile tap); `0.6s` is slow for a simple hover zoom; no scroll parallax. |
| **Stage Film** (`stageFilm.ts`) | `stageFilm.ts:165–171` | `rAF` + `sectionProgress(#stage)` | Continuous `uTime`, `uProgress`, `uBass` shader | Continuous WebGL | Smooth shader, but wrong textures & missing occlusion masks (`hall_fr6`, `hall_m6`, `hall_bm6`). |
| **Cinder Hall** (`hallWireframe.ts`, `.hm-detail`) | `hallWireframe.ts:290–320`, `main.css:1503–1530` | Scroll / click area or milestone | `orbitAngle` & `currentHeight` lerp `0.08`; `.hm-detail` `max-height: 0→180px` | Continuous lerp / `0.35s var(--e)` | **BUG 1:** `.hm-detail` animates layout property **`max-height`** instead of `grid-template-rows: 0fr→1fr` (which FAQ already does right!). **BUG 2:** `manualAreaOverride` kills scroll sync permanently. |
| **Tickets & Countdown** (`#tickets`) | `main.ts:265–278` | `setInterval(1000ms)` | Text tick `DD HH MM SS` | None | Uncleaned `setInterval`; `.pass { overflow: hidden }` clips spray ring drips; ~5h28m timezone mismatch vs. live. |
| **FAQ Accordion** (`#faq`) | `main.css:1716–1733` | Click `.faq-q` | `grid-template-rows: 0fr→1fr`; icon `rotate(45deg)` | `0.28s var(--e)` / `0.25s var(--e)` | Good modern CSS accordion pattern; still slightly under-smoothed on fast toggles (acceptable). |
| **Anchor Navigation** | `main.ts:283–295` | Click `[data-go]` | `scrollIntoView({ behavior: 'smooth' })` | Browser default | **BUG:** Ignores `prefers-reduced-motion: reduce` in JS (CSS only sets `html { scroll-behavior: auto }`, which `scrollIntoView({ behavior: 'smooth' })` overrides!). |

---

## 2. `/review-animations` — Required Output

### Part 1 — Findings Table

| Before | After | Why |
| --- | --- | --- |
| `#cur { transition: width 0.16s, height 0.16s, padding 0.16s; }` + `left`/`top` on `pointermove` (`main.css:248–260`, `main.ts:529–530`) | Drive position via `transform: translate3d(x, y, 0)` only; use fixed-size pill or `scaleX`/opacity fade; clear label on click/DOM-hide (`#gate`) | Animating `left`/`top`/`width`/`height`/`padding` triggers layout + paint on every pointer frame; hidden `#gate` leaves stuck `"ENTER"` pill globally. |
| `updateRevealWords()` reads `el.getBoundingClientRect().top` for `#turnCrossText` (`main.ts:69–91`) | Compute progress from `sectionProgress(document.getElementById('turn'))` (same for `#creedh` and `#stageTitle` inside sticky containers) | Sticky elements have constant `getBoundingClientRect().top`, freezing `#turnCrossText` at `12/22` words across 0%–100% of `#turn`. |
| `.gate-half { transition: transform 0.72s }` with `setTimeout(..., 680)` (`main.css:407`, `main.ts:346–350`) | Use `transitionend` event (with `760ms` safety fallback) | Hardcoded `680ms` hides `#gate` via `display: none` 40ms before the `720ms` slide completes, causing a visible clip pop. |
| `.hm-detail { max-height: 0; transition: max-height 0.35s var(--e), opacity 0.28s ease; }` (`main.css:1517–1525`) | `display: grid; grid-template-rows: 0fr;` → `.hm-item.active .hm-detail { grid-template-rows: 1fr; }` (matching `.faq-a`) | `max-height` triggers continuous layout recalculation and uses an arbitrary `180px` cap that eases unevenly if copy length changes. |
| `.mnb-icon b { transition: transform 0.25s, top 0.25s; }` (`main.css:565–572`) | Animate `transform: translateY(±3.5px) rotate(±45deg)` only | Animating `top` forces layout/paint; `translateY` runs purely on the GPU compositor. |
| `.sp-fig:hover .sp-frame img { transform: scale(1.03); transition: transform 0.6s var(--e); }` (`main.css:1343–1348`) | Wrap in `@media (hover: hover) and (pointer: fine)` and tighten to `0.28s cubic-bezier(0.23, 1, 0.32, 1)` | Ungated `:hover` triggers sticky zoom on touch taps; `600ms` feels sluggish for a subtle card hover. |
| `scrollIntoView({ behavior: 'smooth' })` (`main.ts:292`) | `scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' })` | Explicit JS `behavior: 'smooth'` bypasses CSS `html { scroll-behavior: auto }` under `prefers-reduced-motion: reduce`. |
| `.reveal-words .rw { transition: color 0.16s linear; }` & dead `--d1`/`--d2`/`--d3` tokens (`main.css:70–73, 932`) | Remove unused tokens; use shared motion tokens with `cubic-bezier(0.23, 1, 0.32, 1)` where UI-facing; add subtle `opacity` fade under `prefers-reduced-motion` | Keeps reduced motion gentler rather than abruptly flipping `.reveal-words` to static `#fff`, and removes dead token drift. |
| `audio.subscribe()` rewrites `playLabel.innerHTML` for all 10 artist buttons at ~60Hz (`main.ts:408–418`) | Diff only on `artistId`/`playing` state change; update progress canvas independently | Eliminates ~600 DOM `innerHTML` mutations per second during audio preview playback. |
| `.hm-item:hover .hm-year { color: #fff; }` after `.hm-item.active .hm-year { color: var(--red); }` (`main.css:1511–1516`) | Gate hover to `@media (hover: hover) and (pointer: fine)` and scope `:not(.active):hover` | Currently hovering the active milestone overwrites its signature `#de122c` red year with `#fff` (verified in `local-09-hall.png`). |

### Part 2 — Verdict

1. **Feel-breaking regressions**
   - `#turnCrossText` is **frozen at `12/22` lit words** across the full sticky scroll (`main.ts:69–91`).
   - Stuck `"ENTER"` custom cursor pill floats over the entire page after clicking `#gq`/`#gs` (`main.ts:536–547`).
   - Entry gate `setTimeout(680)` clips the `720ms` door animation short by `40ms`.
2. **Performance**
   - `#cur` animates `left`, `top`, `width`, `height`, `padding` on every `pointermove`.
   - `audio.subscribe()` causes ~60Hz `innerHTML` DOM thrashing across all 10 lineup rows during playback.
   - `.hm-detail` animates `max-height`; `.mnb-icon b` animates `top`.
   - Duplicate `requestAnimationFrame` loops + uncleaned `setInterval` timers.
3. **Interruptibility & timing**
   - Cycling badge swaps items instantly with no crossfade while its background color transitions `250ms`.
   - Dead unused CSS tokens `--d1`/`--d2`/`--d3`.
4. **Origin, physicality & cohesion**
   - Timetable tab switches pop instantly without a brief `opacity` transition.
   - Menu preview image swaps `src` abruptly with zero fade despite CSS rule.
5. **Accessibility**
   - Only 2 of 10+ hover states are gated behind `@media (hover: hover) and (pointer: fine)`.
   - `scrollIntoView({ behavior: 'smooth' })` ignores `prefers-reduced-motion`.
   - Visual classes cache `prefers-reduced-motion` once at boot and ignore live OS setting changes.

**DECISION: `BLOCK`** — Feel-breaking sticky scroll freeze, stuck `"ENTER"` cursor pill, 40ms gate clip, ~60Hz `innerHTML` thrashing, off-GPU cursor/icon/accordion animations, and bypassed `prefers-reduced-motion` JS scroll behavior must be resolved in Phase 2+.

---

## 3. Missed Opportunities (Additive, `/improve-animations` Category 8)

1. **Lineup scanline dissolve transition:** Match live `ref-09-lineup.png` horizontal scanline strips as the Saint exits behind the Lineup header.
2. **Timetable day switch:** Brief `160ms` `opacity` fade when switching Friday ↔ Saturday cards (currently teleports).
3. **Menu preview crossfade:** Double-buffered image fade on link hover instead of instant `src` swap.
4. **Cycling badge vertical tick:** Subtle `180ms` vertical `translateY` + `opacity` crossfade matching a brutalist club signage board.
