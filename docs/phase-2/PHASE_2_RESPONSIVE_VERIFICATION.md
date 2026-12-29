# Phase 2 — Responsive Verification (8-Viewport Matrix)

All 8 required viewports were tested against the freshly rebuilt production bundle (`dist/`) served via `vite preview --port 4173 --strictPort` in Chromium via Playwright MCP.

| Viewport | Class | `scrollW` | Horizontal Overflow | `#gl` Canvas | Hold Button | Wordmark Layering & Collision Check |
|---|---|---|---|---|---|---|
| `1440×900` | Desktop | `1425` | No | `1440×900` | Removed | **PASS** — `"False"` and `"Saint"` cleanly behind `#gl` (`z-index: 0 < 1`); zero stuck cursor (`p2-02-hero.png`). |
| `1280×800` | Desktop | `1265` | No | `1280×800` | Removed | **PASS** — Clean scaling, zero collisions. |
| `1024×768` | Desktop | `1009` | No | `1024×768` | Removed | **PASS** — Clean scaling, zero collisions. |
| `820×1180` | Tablet | `805` | No | `820×1180` | Removed | **PASS** — Zero overflow or hero collisions. |
| `768×1024` | Tablet | `753` | No | `768×1024` | Removed | **PASS** — Previous `Tickets from €48` collision completely eliminated; crisp wordmark behind Saint (`p2-resp-768.png`). |
| `430×932` | Mobile | `415` | No | `430×932` | Removed | **PASS** — Wordmark framed above crown; zero collisions. |
| `390×844` | Mobile | `375` | No | `390×844` | Removed | **PASS** — Wordmark lifted above Saint crown (`top: 11%`); zero face overlap; zero bottom collision (`p2-resp-390-v2.png`). |
| `375×812` | Mobile | `360` | No | `375×812` | Removed | **PASS** — Previous `20px` collision on `20/21 Aug 2027` completely eliminated; wordmark crisp above crown (`p2-resp-375-v2.png`). |

## Observed Mobile Follow-Up (Minor P3, Not Expanded in Phase 2)
- At `375×812` (`p2-resp-375-v2.png`), the header `"Sound off"` text wraps onto two lines (`Sound / off`) — add `white-space: nowrap` in Phase 6 polish.
- Tablet container `max-width: 476px` right-gutter polish (`FS-025`) remains scheduled for Phase 3/6.
- Saint upper wing framing on desktop/mobile (`FS-004`) belongs to Phase 5.

## Screenshots Archived (`docs/phase-2/screenshots/`)
- `p2-01-gate.png` — Entry gate (zero white scrollbar gutter!)
- `p2-02-hero.png` — Desktop `1440×900` hero (zero Hold button, zero stuck `"ENTER"` pill)
- `p2-06-turn-mid.png` — `#turnCrossText` at `50%` (`11/22` lit words)
- `p2-resp-768.png` — Tablet `768×1024` hero (clean, zero collision)
- `p2-resp-390.png` / `p2-resp-390-v2.png` — Mobile before/after crown lift
- `p2-resp-375.png` / `p2-resp-375-v2.png` — Mobile `375×812` before/after crown lift
