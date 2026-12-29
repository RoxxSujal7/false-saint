# Phase 4 — Reference Capture Index

Direct live-browser captures taken from `https://falsesaint.space/` beyond the initial entry overlay (compared against corresponding local build captures):

| State | Viewport | Entry / Interaction | Reference Snapshot | Recreation Snapshot |
|---|---|---|---|---|
| Opening entry gate | 1440×900 | Initial split screen | `capture/states/state-1.png` | `verify-01-gate.png` |
| Opening entry gate (mobile) | 390×844 | Stacked crimson/black + seam badge | `capture/states-390/state-1.png` | `verify-07-mobile-gate.png` |
| Hero (after transition) | 1440×900 | Entered silent | `14-hero-revisited.png` | `p3-01-hero.png` |
| Hero (mobile) | 390×844 | Entered silent | `verify-09-mobile-hero.png` | `verify-09-mobile-hero.png` |
| Creed statement + seal | 1440×900 | Scrolled to `#creed` | `02-creed.png` | `build-03-creed.png` |
| Lineup (10 artists) | 1440×900 | Scrolled to `#lineup` | `03-lineup.png` | `build-04-lineup.png` |
| Docked waveform player | 1440×900 | Selected `Odile Varga` | `18-player.png` | Verified via DOM/state check |
| Timetable Friday / Saturday | 1440×900 | Default & tab switch | `04-nights2.png` | `verify-04-nights2.png` |
| Full-screen Menu + halftone | 1440×900 | Menu opened | `15-menu.png` | Verified via DOM/state check |
| Turn 3D metallic cross | 1440×900 | Scrolled to `#turn` | `05-turn.png` | `p3-02-cross.png` |
| Inside photography spread | 1440×900 | Scrolled across `#spread` | `06-spread.png`, `16-spread-floor.png`, `17-spread-rule.png` | `build-07-spread.png` |
| Main-stage film | 1440×900 | Scrolled to `#stage` | `07-spread2.png`, `08-spread3.png` | `p3-03-stage.png` |
| Cinder Hall 3D + timeline | 1440×900 | Scrolled to `#hall` | `09-hall.png` | `p3-04-hall.png` |
| Tickets (3 releases + form) | 1440×900 | Scrolled to `#tickets` | `10-tickets.png` | `build-10-tickets.png` |
| FAQ + monumental footer | 1440×900 | Scrolled to `#faq`/`#foot` | `11-faq.png`, `12-foot.png` | `build-11-faq-foot.png` |
| Custom cursor `#cur` | 1440×900 | Live CSS/DOM inspection | Verified live (`10×10` crimson square, `#000` on `#gs`, `2.4s` idle breathe `1→1.7×`, `32px` label badge `Enter`/`Hold`/`Play`/`Turn`) | Implemented in Phase 4 |

*Note: Intermediate screenshots at `1280×800`, `1024×768`, `820×1180`, `430×932`, and `375×812` were not separately captured in this pass; responsive testing was completed across `1440×900`, `768×900`, and `390×844` plus automated resize checks.*
