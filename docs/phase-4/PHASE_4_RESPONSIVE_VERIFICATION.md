# Phase 4 — Responsive Verification Matrix (8 Viewports)

Tested on `http://localhost:5173/` after dismissing `#gate` silently via `#gq`.

| Viewport | Device Class | `#turn` Overflow-X | `#turn` Canvas | `#markStage` Overflow-X | `#markStage` Canvas | Camera Z (`#turn`) |
|---|---|---|---|---|---|---:|
| `1440 × 900` | Desktop | `false` | `1425 × 900` | `false` | `443 × 554` | `8.8` |
| `1280 × 800` | Desktop | `false` | `1265 × 800` | `false` | `390 × 487` | `8.8` |
| `1024 × 768` | Desktop | `false` | `1009 × 768` | `false` | `304 × 380` | `8.8` |
| `820 × 1180` | Tablet | `false` | `805 × 1180` | `false` | `242 × 302` | `8.8` |
| `768 × 1024` | Tablet | `false` | `753 × 1024` | `false` | `224 × 280` | `8.8` |
| `430 × 932` | Mobile | `false` | `415 × 932` | `false` | `383 × 479` | `13.4` |
| `390 × 844` | Mobile | `false` | `375 × 844` | `false` | `343 × 429` | `13.4` |
| `375 × 812` | Mobile | `false` | `360 × 812` | `false` | `328 × 410` | `13.4` |

## Visual Fixes Applied During Responsive QA
- Narrow mobile (`w < 560`) `#turn` camera pulled back from `10.6 → 13.4` after `p4-resp-390-turn-settled.png` revealed the cross arm tips touching the viewport edges. Re-verified cleanly in `p4-resp-390-turn-v2.png`.
- Note on `p4-resp-768-turn.png` / `p4-resp-390-turn.png` first pass: rapid `setViewportSize` + instant jump settled before `rAF` ran; dedicated settled captures (`p4-resp-768-turn-settled.png`, `p4-resp-390-turn-v2.png`) confirmed full sharp gunmetal rendering.

## Evidence
- [p4-resp-768-turn-settled.png](screenshots/p4-resp-768-turn-settled.png)
- [p4-resp-390-turn-v2.png](screenshots/p4-resp-390-turn-v2.png)
- [p4-resp-768-mark.png](screenshots/p4-resp-768-mark.png)
- [p4-resp-390-mark.png](screenshots/p4-resp-390-mark.png)
