# Phase 8.9 — Full-Page Visual Regression Report

Captured at `1916×1046` (and `390×844` mobile) against `http://localhost:4173/` (`docs/phase-8.9/comparisons/p89_after_*.png`).

| Section | Screenshot | Result |
|---|---|---|
| Hero (mid-sweep `1.6s`) | `p89_after_hero.png` | **PASS** — velvet chiaroscuro, crimson halftone flare, `"pray l..."` sweep on schedule |
| Hero (after full reverse) | `p89_after_hero_after_reverse.png` | **PASS** — complete `"pray louder"` white brush sweep, zero artifacts |
| Creed | `p89_after_creed.png` | **PASS** |
| Lineup | `p89_after_lineup.png` | **PASS** |
| Timetable | `p89_after_timetable.png` | **PASS** |
| Turn (`tp=0.56`) | `p89_after_turn_tp56.png` | **PASS** — unclipped gunmetal Cross + extruded crimson 3D orbital glyphs |
| Spread / `THE MARK` | `p89_after_spread.png` | **PASS** — WebGL2 `THE MARK` active (`markGlActive: true`) + crimson smoke |
| Main Stage (`sp=0.35`) | `p89_after_stage_mid.png` | **PASS** — LED film + crisp foreground trusses/DJ/crowd occlusion |
| Cinder Hall | `p89_after_hall.png` | **PASS** — isometric wireframe + `1884` rail + red glow |
| Tickets | `p89_after_tickets.png` | **PASS** |
| FAQ | `p89_after_faq.png` | **PASS** |
| Footer (`1916×1046`) | `p89_after_footer.png` | **PASS** — lazy Footer Cross + orbital ring fully visible |
| Footer (`390×844`) | `p89_after_footer_390x844.png` | **PASS** — clear `GO TO` spacing, centered mobile Cross |
| Menu Overlay | `p89_after_menu.png` | **PASS** — crisp 3D extruded cross rig & halftone preview |

- **Console / page / network errors:** **`0 / 0 / 0`**
- **Rapid `[data-go="hall"]` jump:** `hallCanvasReady: true` (zero blank frame)
- **Protected `1916×1046` section heights:** `scrollHeight: 21,161 px`, `hero: 1,046`, `creed: 2,510 (240vh)`, `lineup: 1,614`, `nights2: 1,086`, `turn: 3,347 (320vh)`, `spread: 2,910`, `stage: 3,661 (350vh)`, **`stageDwell: 2,615`**, `hall: 3,389`, `tickets: 1,211`, `faq: 310`, `foot: 1,046 (100svh)` — **0 px delta vs Phase 8.7/8.8.**
