# Phase 8.1 — Complete Website Animation Inventory

All identified webpage, DOM, CSS, and WebGL motion behaviors across False Saint (18 live `@keyframes` + 14 interactive/scroll/3D systems = **32 tracked entries**; **22 core functional/visual website animations** counted for Coverage denominator below).

| ID | Animation / Mechanism | Section | Driver | Status in Phase 8.1 | Evidence |
|---|---|---|---|---|---|
| `AM-01` | Opening Gate 50/50 split exit + EQ pulse | `#gate` | CSS `transform` + `eq` | **Verified (preserved)** | `transitionend` guard |
| `AM-02` | Header cycling badge (`False Saint` / `Cinder Hall` / date / tag) | `header` | JS interval + CSS fade | **Verified (preserved)** | `mountCyclingBadge` |
| `AM-03` | Header equalizer pulse (`eq`) | `header` | CSS `@keyframes eqPulse` | **Verified (preserved)** | `main.css:606` |
| `AM-04` | Custom cursor `translate3d` + `data-cur` pill + scroll sync | Global | JS + passive `scroll` | **Verified (preserved)** | Phase 7.1 fix intact |
| `AM-05` | Custom cursor idle breathe (`curb`: `scale(1→1.7)`) | Global | CSS `@keyframes curb` | **Verified (updated in P8.1)** | `main.css:298` |
| `AM-06` | `#menu.open` vertical `clip-path` wipe | `#menu` | CSS `clip-path` + `opacity` | **Verified (implemented P8.1)** | `menuMid.menuAnims: ["clip-path","opacity"]`, settled `inset(0px)` |
| `AM-07` | `#menu` link stagger slide-up (`--i: 0..4`, `55ms` step) | `#menu` | CSS `transform` + `opacity` | **Verified (implemented P8.1)** | Measured delays `0.1s, 0.155s, 0.21s, 0.265s, 0.32s` |
| `AM-08` | Hero `pray louder` stroke reveal (`uReveal` `0.55–4.55s`) | `#hero` | GLSL WebGL (`saintStage`) | **Verified (preserved)** | `p81_cmp_hero_y48.jpg` |
| `AM-09` | Hero halftone aura, scanline shear & crimson lighting | `#hero` | GLSL WebGL (`saintStage`) | **Verified (preserved)** | `p81_cmp_hero_y48.jpg` |
| `AM-10` | Creed word-by-word illumination (`#creedh`) | `#creed` | JS scroll progress + CSS | **Verified (preserved)** | `STICKY_REVEAL_RANGES` |
| `AM-11` | Creed seal continuous spin (`sealSpin` `22s`) | `#creed` | CSS `@keyframes sealSpin` | **Verified (preserved)** | `main.css:1084` |
| `AM-12` | Creed seal stamp slam (`scale(1.5→1)`, `opacity 0→0.88`) | `#creed` | `rvIo` on `#creed` + CSS | **Verified (implemented P8.1)** | `sealAnims: ["opacity","transform"]`, reverse re-arm verified |
| `AM-13` | Lineup row staggered entrance (`--i * 40ms`) | `#lineup` | `rvIo` + CSS `html.rv` | **Verified (implemented P8.1)** | `row0Delay: 0.04s`, `row4Delay: 0.2s`, all 10 settled `op: 1` |
| `AM-14` | Lineup active artist blinking red square (`blk`) | `#lineup` | CSS `@keyframes blk` | **Verified (implemented P8.1)** | `blinkAnimName: "blk"`, `blinkDuration: "1s"`, `p81m-lineup.png` |
| `AM-15` | Lineup 28-band dissolve & Saint high-right handoff | `#lineup` | GLSL WebGL (`saintStage`) | **Verified (preserved)** | `p81m-lineup.png` |
| `AM-16` | Timetable staggered slot slide-up (`--i*55ms + 100ms`) | `#nights2` | `rvIo` + CSS `html.rv` | **Verified (implemented P8.1)** | Measured `0.1s..0.375s`, all 12 settled `op: 1`, `p81m-timetable.png` |
| `AM-17` | Timetable featured chalk spray oval | `#nights2` | 2D Canvas (`sprayMarks`) | **Verified (preserved)** | `p81m-timetable.png` |
| `AM-18` | Turn `320vh` Saint→Cross chamber + crimson curtain + delayed text | `#turn` | WebGL (`crossStage`) + CSS | **Verified (preserved)** | `turn = 3347px`, `0.36..0.90` |
| `AM-19` | Photo Spread figure + delayed caption reveal (`0.28s`) | `#spread` | `rvIo` + CSS `html.rv` | **Verified (implemented P8.1)** | `capDelay: 0.28s`, `in: true`, `op: 1`, `p81m-spread-mark.png` |
| `AM-20` | `THE MARK` smoke + cross + orbital ring | `#spread` | WebGL (`markStage`) | **Verified (preserved)** | `.mark-gl` `602×752`, `p81m-spread-mark.png` |
| `AM-21` | Main Stage LED alternating face/cross film (`14s` cycle) | `#stage` | WebGL (`stageFilm`) | **Verified (preserved)** | Phase 8 baseline intact |
| `AM-22` | Cinder Hall wireframe + scroll timeline + `NOW` gable | `#hall` | WebGL (`hallWireframe`) | **Verified (preserved)** | Phase 8 baseline intact |
| `AM-23` | Tickets 3-card stagger (`0 / 0.12s / 0.24s`) + inactive hover dim | `#tickets` | `rvIo` + CSS `html.rv` | **Verified (implemented P8.1)** | Measured `0s, 0.12s, 0.24s`, `p81m-tickets.png` |
| `AM-24` | Tickets clockwise chalk arc | `#tickets` | 2D Canvas (`tixSpray`) | **Verified (preserved)** | `p81m-tickets.png` |
| `AM-25` | FAQ item staggered entrance (`--i * 45ms`) + accordion | `#faq` | `rvIo` + CSS `html.rv` | **Verified (implemented P8.1)** | `item0Delay: 0s`, `item5Delay: 0.225s` |
| `AM-26` | Sticky `100svh` footer curtain peel (`#foot.vis` gated) | `#foot` | CSS `sticky` + `loop()` gate | **Verified (implemented + fixed P8.1)** | Hidden on Hero/Creed/Lineup/TT/Spread/Tickets; visible on FAQ/Bottom (`1046px`, `0` overlap) |
| `AM-27` | `prefers-reduced-motion: reduce` instant visibility & motion off | Global | CSS media query + JS guard | **Verified (P8.1)** | `steps/2281`: `rv: false`, `footVis: visible`, `clipPath: none`, `blk: none`, all `op: 1` |
| `AM-28` | Live `hzz` atmospheric haze keyframes (CSS defined) | `#hall` | CSS `@keyframes hzz` | **Partial (defined, not wired to extra DOM haze layer)** | `main.css:317` |
| `AM-29` | Live `mxs`, `svg1`, `mgl`, `smsh`, `smsa`, `gplt`, `mgl2` | Various | Live-only proprietary CSS | **Out of scope / Not replicated** | Used by live bespoke DOM modules (3D plates/SVG masks) |
| `AM-30` | Live `smIn`/`smOut`/`smIn2`/`smOut2` 3D card flip | Tickets/Cards | Live-only proprietary CSS | **Out of scope / Not replicated** | Local uses static honest concept pass layout |
| `AM-31` | Live `htl`, `ndg`, `fsw` micro-motion keyframes | Misc | Live-only proprietary CSS | **Out of scope / Not replicated** | Minor decorative live keyframes |
| `AM-32` | Live `Creed` side-profile 3D mesh rotation (`VF-014`) | `#creed` | Live inline proprietary mesh | **Blocked (`VF-014`)** | Proprietary inline asset in `app-c98d89.js` |
