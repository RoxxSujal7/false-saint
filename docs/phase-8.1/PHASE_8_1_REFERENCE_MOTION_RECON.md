# Phase 8.1 — Reference Motion Reconnaissance

Live reference `https://falsesaint.space/` was inspected directly in Playwright at `1916×1046` (raw DOM/CSS captures preserved in conversation session outputs `steps/2207/output.txt` and `steps/2215/output.txt`), alongside the original MP4 recording (`Screen Recording 2026-12-30 103811.mp4`, `1916×1046`, `30 FPS`, `2,740` frames, `91.333s`, chrome crop `y = 48`).

## Live Site Motion Architecture Discovered
- **Framework:** Pure CSS transitions/keyframes + `IntersectionObserver` toggling `.in` classes under `html.rv` + CSS `position: sticky` chambers + inline custom properties (`--i`, `--tin`, `--tout`, `--py`, `--dk`, `--k`, `--tpy`).
- **No GSAP / ScrollTrigger / Lenis** present in the live site's stylesheets or runtime scroll mechanics.

## Live Section Geometry (`1916×1046`, Total `scrollH = 21,061px`)
| Section | Live Height | Positioning | Local Height (`p81`) | Notes |
|---|---:|---|---:|---|
| `#hero` | `1046px` | `relative`, `overflow: hidden` | `1046px` | Exact match |
| `#creed` | `2510px` | `relative`, sticky child `1046px` | `2510px` | Exact match (`240vh`) |
| `#lineup` | `1615px` | `relative` | `1280px` | Local denser row height |
| `#nights2` | `1092px` | `relative` | `1068px` | `-24px` |
| `#turn` | `3347px` | `relative`, sticky child `1046px` | `3347px` | Exact match (`320vh`) |
| `#spread` | `2876px` | `relative` | `3158px` | `+282px` |
| `#stage` | `1046px` | `sticky`, `overflow: hidden` | `1935px` | Local scroll chamber |
| `#hall` | `3395px` | `relative`, sticky child `807px` | `2368px` | Local shorter timeline |
| `#tickets` | `1221px` | `relative` | `1090px` | `-131px` |
| `#faq` | `298px` | `relative` | `352px` | `+54px` |
| `#foot` | `1046px` | `sticky`, `bottom: 0`, `visibility: hidden` | **`1046px`** *(fixed from `858px`)* | Exact match (`100svh`) |

## All 18 Live `@keyframes` Extracted (`steps/2215/output.txt`)
1. `eq` — Header equalizer bar pulse (`scaleY(0.25) → scaleY(1)`).
2. `blk` — Active lineup square blink (`50% { opacity: 0.25 }`, `1s steps(2, jump-none) infinite`).
3. `hzz` — Hall red atmospheric haze drift (`translateX(-2% → 2%)`, `opacity 0.25 → 0.8`, `11s alternate`).
4. `mxs` — Menu/cross idle Y-rotation (`rotateY(-34deg → 34deg)`).
5. `svg1` — Background-position sweep (`100% → 0px`).
6. `mgl` — Multi-step `clip-path` + `translateX` glitch reveal.
7. `smsh` — Shimmer mask sweep across element (`160% → -60%`).
8. `smsa` — Delayed ambient shimmer sweep (`78%..100%`).
9. `gplt` — 3D flip-plate rotation (`rotateX(0 → 90deg → 0)`).
10. `mgl2` — Secondary micro-glitch clip-path reveal (`inset(30% 0 34%) → inset(0)`).
11. `curb` — Custom cursor idle breathe (`scale(1) → scale(1.7)`).
12. `smIn` — 3D card/element flip-in (`rotateY(88 → 180deg)`).
13. `smOut` — 3D card/element flip-out (`rotateY(180 → 92deg)`).
14. `smIn2` — Translated 3D flip-in variant (`cubic-bezier(0.5,0,0.8,0.6)`).
15. `smOut2` — Translated 3D flip-out variant.
16. `htl` — Diagonal atmospheric layer drift (`translate3d(5%,-3%,0) → (-7%,5%,0)`).
17. `ndg` — Horizontal nudge (`translate3d(0 → -60px → 0)`).
18. `fsw` — Vertical float bounce (`translateY(0 → -0.1em → 0)`).

## Live DOM Reveal & Overlay Rules Extracted
- `html.rv .rvl` / `.rvl.on`: image clip-path curtain reveal.
- `.fss.in` (Creed seal): `opacity: 0; transform: scale(1.5)` → `opacity: 0.86; transform: scale(1)` (`0.12s` / `0.2s cubic-bezier(0.2,0.9,0.3,1)`).
- `#lineup` active row `.row.on:not(.ps) .nm::before`: red square blinking via `blk 1s steps(2, jump-none) infinite`.
- `.tt.in .tq li` (Timetable): `translateY(18px) → 0`, `opacity 0 → 1`, staggered `calc(var(--i)*60ms + 120ms)`.
- `#spread figure.in figcaption`: `translateY(8px) → 0`, `opacity 0 → 1`, delayed reveal.
- `.passes.in .pass` (Tickets): `translateY(46px) → 0`, `.p2` `0.12s`, `.p3` `0.24s`; inactive `.p1`/`.p3` hover `filter: brightness(0.82)`.
- `#menu.op`: `clip-path: inset(0px)` wipe (`cubic-bezier(0.7,0,0.15,1)`) + link stagger `--i: 0..4`.
- `footer`: `position: sticky; bottom: 0; z-index: 0; height: 100svh; visibility: hidden; overflow: hidden;` (revealed underneath `#faq` as page scrolls to bottom).
