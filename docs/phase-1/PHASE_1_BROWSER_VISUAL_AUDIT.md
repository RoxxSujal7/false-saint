# Phase 1 — Live Reference Browser, Visual & Responsive Audit

**Live Reference:** `https://falsesaint.space/` (`roxx-engineering_playwright` Chromium, `1440×900`)  
**Local Build Audited:** `http://localhost:4173/` (`npx vite preview --port 4173 --strictPort`)  
**Console / Network Status:**
- Live reference: **`0 errors, 0 warnings`**, 33 GET requests (all HTTP `200`).
- Local preview: **`0 errors, 0 warnings`**, 20+ static requests (all loaded locally).

---

## 1. Side-by-Side State Matrix (All 19 Requested States)

| # | State | Live Reference Capture | Local Capture | Fidelity Verdict & Key Difference |
|---|---|---|---|---|
| 1 | Entry overlay | `ref/01-gate.png` | `local/local-01-gate.png` | **MINOR GAP:** Layout/colors/typography match closely. Local shows a **white vertical scrollbar gutter** on the right even with `body.gate-lock`! |
| 2 | Enter with sound | UNTESTED (no audio playback capture) | UNTESTED (sound click only verified via artist play) | Marked `UNVERIFIED` for audible output quality in headless browser. |
| 3 | Enter silent | Verified (`#gq` clicked → `#hero`) | Verified (`#gq` clicked → `#hero`, `gate.hidden=true`, `display:none`) | Gate dismisses, **but** local leaves **stuck `"ENTER"` red cursor pill** across the entire page (`local-02`–`local-11`). |
| 4 | Hero | `ref/02-hero.png` | `local/local-02-hero.png` | **FAIL (P0/P1):** Live has NO Hold button, hot-white `"pray louder"`, horizontal crimson/white wing streak, full unclipped left wing, overlapping wings over wordmark, burgundy atmospheric haze. Local clips left wing tip, crushes `"pray louder"` dark red, adds unrequested Hold button, separates wordmark wide, flat `#000` background. |
| 5 | Saint lighting interaction | Not present on live hero (`#hero` has 0 buttons) | Counter flashed **`019`** passively on mobile/tablet after closing player | **FAIL (P1):** Fabricated Hold button collides with metadata at `768×1024` & `375×812`; counter leaks fake `syntheticBeat` energy. |
| 6 | Full-screen navigation | `ref/03-menu.png` | Code-verified (`#mnb`), screenshot skipped in pass | Structure matches (nav links + halftone preview + footer meta). Live preview renders sharper red dot-matrix grid on black. |
| 7 | Lineup | `ref/09-lineup.png` | `local/local-04-lineup.png` | **FAIL (P1):** Live dissolves Saint into horizontal red scanlines above artist rows; `"Ten artists, two nights"` is 1 line. Local keeps bright full red Saint face behind `CRYPT`/`NAVE`/`BPM`/`▶ PLAY` and wraps heading to 2 lines. |
| 8 | Artist selection / player | Observed structure | Verified via JS (`Odile Varga`, `112 BPM`, `sndPressed=true`, `pwc 831×40`, close works) | Functional! **Performance bug:** ~60Hz `innerHTML` rewrite of all 10 buttons while playing. |
| 9 | Timetable Friday | `ref/10-timetable.png` | `local/local-05-timetable.png` | **MINOR GAP:** Solid match on colors/cards/thumbs. Live spray oval excludes `LIVE` label cleanly to the right and frames `04:00 KESSLER DRAY` tightly; local encloses `LIVE` inside oval and clips `04:00` edge slightly. |
| 10 | Timetable Saturday | Observed day tab | Verified via JS (`Room 31` rendered, `aria-selected=true`) | Functional; swaps abruptly without transition. |
| 11 | Turn cross | `ref/11-turn-early.png`, `ref/05-turn.png`, `ref/08-turn-full.png` | `local/local-06-turn.png` | **FAIL (P0):** Live morphs Saint horizontally into dark gunmetal/chrome cross (no ring). Local shows flat red plastic extrusion with **checkerboard UV seams**, wrong orbiting ring, abrupt 68% bottom cutoff, monospace `.turn-cap`, and **frozen `12/22` word reveal**. |
| 12 | Photography spread | `ref/12-spread.png` | `local/local-07-spread.png` | **FAIL (P0):** Live `THE MARK` card is a live **`400×500` WebGL canvas** with gunmetal cross, red smoke swirls, and orbiting metallic `"FALSE SAINT"` text ring! Local is a static `mc-e5e40a.webp` image. |
| 13 | Main-stage film | `ref/06-stage.png` | `local/local-08-stage.png` | **FAIL (P0):** Live shows cracked-stone closed-eyes Saint (`stage_face`) **behind** lights/cables/DJ/hands/beams with physical LED seams (`#wallc`, `#wallc2`). Local smears semi-transparent red shader *over* lights/DJ/beams with horizontal forehead clamp artifact. |
| 14 | Cinder Hall | `ref/07-hall.png` | `local/local-09-hall.png` | **FAIL (P1):** Live is true orthographic isometric with 5 windows, white courtyard wall, clean chimney behind roof, in-canvas labels (`NAVE`, `CRYPT`, `COURTYARD`), Inter copy. Local is perspective, 6 windows, missing courtyard wall, colliding chimney, detached red pills, monospace copy, white hovered `1884`. |
| 15 | Venue selection | Area labels in live diagram | Local area buttons (`Nave/Crypt/Courtyard/Entrance`) | Works on click, **permanently disables scroll-sync milestones** (`manualAreaOverride = true`). |
| 16 | Historical timeline | `1884` red active bar + stacked `1974/1994/NOW` | Same layout, **but** `:hover` overrides active `1884` red → white | Verified in `local-09-hall.png`. |
| 17 | Tickets | `ref/13-tickets.png` | `local/local-10-tickets.png` | **MAJOR GAP (P2):** Local halftone numbers `01/02/03` visually faint/nearly invisible (`opacity: 0.14`); spray ring sparse & clipped inside `.pass { overflow: hidden }`; countdown off by ~5h28m (`61D 18H` vs `61D 12H`); invalid email validation verified working (`"Enter a valid email address."`). |
| 18 | FAQ | `ref/15-faq.png` | Verified accordion open/close (`aria-expanded=true`) | Live places red `+` on **left** with no divider borders; local puts `+` on **right** with hairline dividers. |
| 19 | Footer | `ref/14-footer.png` | `local/local-11-faq-foot.png` | Live is a `900px` fixed curtain reveal (`"Design and build: Chiba Creative Lab"`, `"18 and over"`). Local is normal-flow `702px` (`"False Saint — Concept festival recreation"`, `"18+"`). |

---

## 2. Independent `/impeccable` Design Critique

- **Strongest preserved craft:** The brutalist underground typography stack (all 8 original `.woff2` fonts loaded cleanly), split red/black entry gate, dual Nave/Crypt color block timetable, and three-pass perforated ticket cards preserve strong brand DNA.
- **Most severe craft failures:**
  1. **Stuck `"ENTER"` cursor pill** visually vandalizes every single section capture (`local-02`–`local-11`).
  2. **Baked-lighting / missing-mask compositing** destroys photographic realism in Hero (muddy red `"pray louder"`) and Main Stage (red wash covering crisp white beams and DJ silhouette).
  3. **Checkerboard UV seam on the red extruded cross** immediately reads as broken 3D prototyping rather than award-level steel craft.
  4. **Monospace body copy leakage:** Because `body` sets `font-family: 'M'` (Azeret Mono), `.turn-cap`, `.hm-detail p`, `.pass-desc`, `.faq-a p`, and `.fc p` accidentally inherit wide monospace instead of crisp Inter (`I`) sans-serif.

---

## 3. 8-Viewport Responsive Audit Matrix (Local Build — Measured in Chromium)

| Viewport | Class | `scrollW` | Horizontal Overflow | `#gl` Canvas | `#hdc` Canvas | `#stageCanvas` | `.turn-bg` Height | Verified Layout / Framing Findings |
|---|---|---|---|---|---|---|---|---|
| `1440×900` | Desktop | `1425` | No | `1440×900` | `750×520` | `1425×900` | `612px` | Left wing tip clipped; stuck `"ENTER"` pill; white scrollbar gutter visible. |
| `1280×800` | Desktop | `1265` | No | `1280×800` | `666×496` | `1265×800` | `544px` | Clean scaling; same 3D & cursor defects. |
| `1024×768` | Desktop | `1009` | No | `1024×768` | `531×476` | `1009×768` | `522px` | Right at `@media (max-width: 1023px)` breakpoint edge. |
| `820×1180` | Tablet | `805` | No | `820×1180` | `444×360` | — | `802px` | **FAIL:** `.hall-scroll` collapses to `min-height: 0px`, `.hall-stick` becomes `position: relative` (scroll sync dead). `max-width: 476px` leaves ~330px empty right gutter. |
| `768×1024` | Tablet | `753` | No | `768×1024` | `444×360` | — | — | **FAIL (P1) (`local-resp-768-hero.png`):** `"019 Hold to raise the light"` **directly collides** on top of `"Tickets from €48"`! Both wing tips clipped at edges. |
| `430×932` | Mobile | `415` | No | `430×932` | `383×360` | `415×932` | — | Hold button clears `.hero-bottom` by `19px` (`776` vs `795`). Wordmark stacking trap persists. |
| `390×844` | Mobile | `375` | No | `390×844` | `343×360` | — | — | **FAIL (P1) (`local-resp-390-hero.png`):** Stacked `"False / Saint"` wordmark renders **right on top of the Saint's eyes & nose** (`z-index: -2` stacking context trap). Both wing tips cropped. Hold button clears by `19px` (`688` vs `707`). |
| `375×812` | Mobile | `360` | No | `375×812` | `328×360` | — | — | **FAIL (P1) (`local-resp-375-hero.png`):** **`20px` direct vertical collision** — `Hold to raise the light` (`bottom: 656px`) slices straight through `"20/21 Aug 2027"` (`top: 636px`)! Wordmark covers face. |

*(Screenshot evidence saved under `docs/phase-1/screenshots/ref/` and `docs/phase-1/screenshots/local/`.)*
