# Phase 8.1 — Browser QA & Responsive Verification

All checks executed via `roxx-engineering_playwright` (`browser_run_code_unsafe`) against live dev server `http://localhost:5173/`.

## 1. Functional & Motion QA (`reducedMotion: 'no-preference'`, `1916×1046`, `steps/2291`)
| Test Case | Expected | Actual | Result |
|---|---|---|---|
| Pre-gate `html.rv` arming | `rv: true`, `footVis: hidden`, `lineupRow0Op: 0` | `rv: true`, `footVis: hidden`, `lineupRow0Op: "0"` | **PASS** |
| Hero initial `#foot` & `#creedSeal` | Hidden / un-entered (`scale(1.5)`, `op: 0`) | `footVisibility: "hidden"`, `sealIn: false`, `sealTf: matrix(1.5,0,0,1.5,0,0)` | **PASS** |
| Creed `#creedSeal.in` stamp slam | Animates `opacity` + `transform` to `0.88`, `scale(1)` | `sealAnims: ["opacity","transform"]`, settled `op: "0.88"`, `matrix(1,0,0,1,0,0)` | **PASS** |
| Reverse scroll `#creed` → `#hero` | Removes `.in` (re-arms) | `sealIn: false` | **PASS** |
| Lineup stagger + zero footer bleed | `in: true`, row anims, `footVis: hidden` | `row0Anims: ["opacity","transform"]`, `10/10` rows `op: 1`, `footVisibility: "hidden"` | **PASS** |
| Lineup active artist blink | `blk` `1s` on `.artist-row.on .artist-name::before` | `activeRow: true`, `blinkAnimName: "blk"`, `blinkDuration: "1s"` | **PASS** |
| Timetable slot stagger | `in: true`, staggered delays, `12/12` `op: 1` | `delays: 0.1s..0.375s`, `12/12` `op: 1`, `footVisibility: "hidden"` | **PASS** |
| Photo Spread + `THE MARK` | Fig `.in`, caption delay `0.28s`, WebGL rendered | `in: true`, `capDelay: "0.28s"`, `.mark-gl` `602×752`, `p81m-spread-mark.png` | **PASS** |
| Tickets 3-card stagger | Delays `0s, 0.12s, 0.24s`, `3/3` `op: 1` | `delays: ["0s, 0s, 0s", "0.12s", "0.24s"]`, `opacities: ["1","1","1"]` | **PASS** |
| FAQ stagger + footer curtain trigger | `item0..5` stagger, `#foot.vis` turns `visible` | `item0Delay: "0s, 0s"`, `item5Delay: "0.225s, 0.225s"`, `footVis: "visible"` | **PASS** |
| Footer `100svh` bottom scroll (post-fix) | `footH: 1046`, zero FAQ/header overlap | `footH: 1046`, `faqBottom: -50`, `footVisClass: true`, `footVis: "visible"` | **PASS** |
| `#menu.open` wipe + link stagger | `clip-path` + `opacity`, delays `0.1s..0.32s`, focus first link | `menuAnims: ["clip-path","opacity"]`, settled `inset(0px)`, `activeHref: "#lineup"` | **PASS** |
| `#menu` `Escape` close & focus return | Closes menu, returns focus to `#mnb` | `openClass: false`, `activeId: "mnb"`, `mnbLabel: "Menu"` | **PASS** |
| Console / Page errors | `0` / `0` | `[]` / `[]` | **PASS** |

## 2. `prefers-reduced-motion: reduce` Verification (`steps/2281`)
| Check | Actual | Result |
|---|---|---|
| `html.rv` added | `false` | **PASS** |
| Initial visibility of all sections | `opacity: 1`, `transform: none` | **PASS** |
| `#foot` layout | `position: relative`, `visibility: visible` | **PASS** |
| `#menu.open` | `clipPath: "none"`, `linkDelays: ["0s",...]`, `opacity: "1"` | **PASS** |
| Active artist `blk` blink | `blinkAnimName: "none"` | **PASS** |
| Console / Page errors | `0` / `0` | **PASS** |

## 3. 9-Viewport Responsive Overflow Matrix (`steps/2291`)
| Viewport | `scrollWidth` | `innerWidth` | Horizontal Overflow | Result |
|---|---:|---:|---|---|
| `1920×1080` | `1905` | `1920` | `false` | **PASS** |
| `1916×1046` | `1901` | `1916` | `false` | **PASS** |
| `1440×900` | `1425` | `1440` | `false` | **PASS** |
| `1280×720` | `1265` | `1280` | `false` | **PASS** |
| `1024×768` | `1009` | `1024` | `false` | **PASS** |
| `768×1024` | `753` | `768` | `false` | **PASS** |
| `430×932` | `415` | `430` | `false` | **PASS** |
| `390×844` | `375` | `390` | `false` | **PASS** |
| `360×800` | `345` | `360` | `false` | **PASS** |

## 4. Bugs Caught & Fixed During Phase 8.1 Visual QA
1. **Footer bleeding behind transparent `#lineup` (`p81-lineup-in.png`):** Fixed via `visibility: hidden; pointer-events: none;` + `#foot.vis` gating in `loop()` + opaque `#tickets, #faq { z-index: 2; background: #000; }`.
2. **Inner sticky `#creedSeal` missed observer:** Fixed by observing outer `#creed`.
3. **Footer `82svh` caused `#faq` last row to overlap fixed header at scroll bottom (`p81f-footer.png`):** Fixed by setting `#foot { min-height: 100svh; padding-top: 108px; }` matching live `1046px`.
4. **Hero `p81m-hero.png` captured before WebGL `rAF` repaint:** Re-captured after 4 `rAF`s (`p81_cmp_hero_y48.jpg`).

## Not Run / Unavailable
- `axe-core` automated accessibility scan (not installed).
- Real physical iOS/Android touch testing.
- `lighthouse` CLI performance/a11y score.
