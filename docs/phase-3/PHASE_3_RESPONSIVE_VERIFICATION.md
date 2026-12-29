# Phase 3 — Responsive Verification Matrix (8 Viewports)

Tested against the live Vite production preview (`http://localhost:4173/`, built bundle `dist/assets/index-Bv9Tl6Es.js` & `index-z46YqZPj.css`) after dismissing `#gate` silently via `#gq`.

## Full 8-Viewport Measurements (`#stage` & `#hall`)

| Viewport | Device Class | Stage Overflow-X | Stage Canvas (CSS / Buffer) | Hall Overflow-X | Hall Canvas `#hdc` (CSS / Buffer) | Hall Header Width | 4 Area Buttons |
|---|---|---|---|---|---|---|---|
| `1440 × 900` | Desktop | `false` (`1425`) | `1425 × 900` / `1425 × 900` | `false` (`1425`) | `750 × 520` / `750 × 520` | `832px` | `true` |
| `1280 × 800` | Desktop | `false` (`1265`) | `1265 × 800` / `1265 × 800` | `false` (`1265`) | `666 × 496` / `666 × 496` | `832px` | `true` |
| `1024 × 768` | Desktop | `false` (`1009`) | `1009 × 768` / `1009 × 768` | `false` (`1009`) | `531 × 476` / `531 × 476` | `832px` | `true` |
| `820 × 1180` | Tablet | `false` (`805`) | `805 × 1180` / `805 × 1180` | `false` (`805`) | `773 × 460` / `773 × 460` | `805px` | `true` |
| `768 × 1024` | Tablet | `false` (`753`) | `753 × 1024` / `753 × 1024` | `false` (`753`) | `721 × 460` / `721 × 460` | `753px` | `true` |
| `430 × 932` | Mobile | `false` (`415`) | `415 × 932` / `415 × 932` | `false` (`415`) | `383 × 460` / `383 × 460` | `415px` | `true` |
| `390 × 844` | Mobile | `false` (`375`) | `375 × 844` / `375 × 844` | `false` (`375`) | `343 × 460` / `343 × 460` | `375px` | `true` |
| `375 × 812` | Mobile | `false` (`360`) | `360 × 812` / `360 × 812` | `false` (`360`) | `328 × 455` / `328 × 455` | `360px` | `true` |

*Note: `scrollWidth` is 15px narrower than `innerWidth` on Windows Chromium due to the classic vertical scrollbar gutter.*

## Visual Inspection Notes
- **`#stage` (`1440×900`, `768×1024`, `390×844`):** Settled captures confirm crisp LED cabinet seams, white beams aligned over the marble face, clean DJ/crowd occlusion, and zero aspect distortion on portrait screens. Note: rapid programmatic viewport resizing while `#stage` is offscreen briefly showed the bare `hall_base4-fc3708.webp` photo for a single frame before `IntersectionObserver` ticked `stageActive` and rendered the resized WebGL buffer; once settled (`800ms`), `#stageCanvas` rendered cleanly (`hasGl: true`, `lost: false`) on both `768×1024` and `390×844`.
- **`#hall` (`1280×800`, `768×1024`, `390×844`):** Full orthographic brickworks silhouette, 5 arched windows, white courtyard wall + 3 benches, threshold step pad, crimson gable cross, tall chimney, and all 4 crisp in-canvas labels fit cleanly inside the canvas across desktop, tablet, and mobile with zero horizontal overflow. Minor visual note: at `768×1024`, the very top tip of the chimney brushes the fixed `Sound off` header when `#hallScroll` is aligned to `block: 'start'`.

## Screenshots
- Stage: [p3-resp-1440-stage.png](screenshots/p3-resp-1440-stage.png), [p3-resp-768-stage.png](screenshots/p3-resp-768-stage.png), [p3-resp-390-stage.png](screenshots/p3-resp-390-stage.png)
- Hall: [p3-resp-1280-hall.png](screenshots/p3-resp-1280-hall.png), [p3-resp-768-hall.png](screenshots/p3-resp-768-hall.png), [p3-resp-390-hall.png](screenshots/p3-resp-390-hall.png)
