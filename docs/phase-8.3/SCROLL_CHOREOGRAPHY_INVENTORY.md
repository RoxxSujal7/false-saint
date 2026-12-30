# Individual Scroll Choreography Inventory

Every distinct animation classified individually — **zero grouped IDs**. Trigger classes: `TC` (Time-driven CSS), `CT` (Click), `HT` (Hover), `IO` (IntersectionObserver), `SL` (Continuously Scroll-Linked), `GL` (WebGL Camera/Geometry/Shader).

| ID | Section | Target | Trigger | Scroll Range / Timing | Forward / Reverse | Local Status |
|---|---|---|---|---|---|---|
| `SC-01` | Gate | `.gate-sound` / `.gate-silent` | `CT` | `transitionend` / `820ms` | One-shot enter | Verified |
| `SC-02` | Gate | `#gateBadge .cycle-badge` | `TC` | `gplt 9s` infinite | Continuous | Verified |
| `SC-03` | Header | `.cycle-item.ci-hall` | `TC` | `svg1 5.2s` infinite | Continuous | Verified |
| `SC-04` | Header | `.snd-eq b` | `TC` | `eqPulse 0.85s` while on | Toggle | Verified |
| `SC-05` | Hero | `graffitiOverlayMat` `uReveal` | `CT+GL` | `0.55–4.55s` post-gate | One-shot | Verified (`P8.3` H5 tuned) |
| `SC-06` | Hero | `streakMat` flare + halftone | `GL` | Continuous time + scroll | Reversible | Verified (`P8.3` H1/H4 tuned) |
| `SC-07` | Hero | `.hb-cta span:last-child` | `TC` | `fsw 4.2s` infinite | Continuous | Verified |
| `SC-08` | Hero→Creed | `saintStage` position/rotY/rotX/lights | `SL+GL` | `heroH*0.08 .. creedTop+0.36h` | Deterministic reverse | Verified |
| `SC-09` | Creed | `#creedh .rw` word illumination | `SL` | `creed 0.00..0.78` | Deterministic reverse | Verified |
| `SC-10` | Creed | **`#creedp.on` body illumination** | `SL` | `creed >= 0.72` | Deterministic reverse | **Implemented `P8.3`** |
| `SC-11` | Creed | `#creedSeal` stamp slam | `IO` | `#creed` entry (`scale 1.5→1`) | Re-arms above fold | Verified |
| `SC-12` | Creed | `#creedSeal .seal-spin` | `TC` | `22s` linear infinite | Continuous | Verified |
| `SC-13` | Lineup | `.artist-row` stagger | `IO` | `--i * 40ms` per block | Re-arms above fold | Verified |
| `SC-14` | Lineup | `saintStage` `28`-band dissolve | `SL+GL` | `nights2Top-1.05h .. -0.12h` | Deterministic reverse | Verified |
| `SC-15` | Lineup | `.artist-row.on .artist-name::before` | `TC` | `blk 1s steps(2)` | Active only | Verified |
| `SC-16` | Timetable | `.slot-item` stagger | `IO` | `--i*55ms + 100ms` | Re-arms above fold | Verified |
| `SC-17` | Timetable | **`#ttPanel --tpy` vertical parallax** | `SL` | `exitT 0→1` (`0% → -2.4%`) | Deterministic reverse | **Implemented `P8.3`** |
| `SC-18` | Timetable | **`#ttPanel --tt-op` exit fade** | `SL` | `exitT 0.55→1` (`1 → 0.18`) | Deterministic reverse | **Implemented `P8.3`** |
| `SC-19` | Turn | `.turn-seam` horizontal curtain | `SL` | `tp 0.08..0.96` (`100→14→68%`) | Deterministic reverse | Verified |
| `SC-20` | Turn | `crossStage` Saint→Cross morph | `SL+GL` | `turn 320vh` (`0..1`) | Deterministic reverse | Verified |
| `SC-21` | Turn | `#turnCrossText .rw` reveal | `SL` | `turn 0.36..0.90` | Deterministic reverse | Verified |
| `SC-22` | Spread | `.spread-grid.ndg` nudge | `IO` | `1.3s` one-shot (`-60px/-14px`) | One-shot | Verified |
| `SC-23` | Spread | `.sp-frame` `clip-path` wipes | `IO` | `1.05s` cubic-bezier | Re-arms above fold | Verified |
| `SC-24` | Spread | **`.sp-frame img --pp` parallax** | `SL` | Continuous (`-4.5%..+4.5%`) | Deterministic reverse | **Implemented `P8.3`** |
| `SC-25` | Spread | `.sp-fig figcaption` delayed fade | `IO` | `0.28s` delay | Re-arms above fold | Verified |
| `SC-26` | Spread | `#phoneSticker` `.smk` `smsa`/`smsh` | `TC/HT` | `5.2s` idle / `1.1s` hover | Repeatable | Verified |
| `SC-27` | Spread | `#phoneSticker` `smIn`/`Out`/`In2`/`Out2` | `CT` | `0.65s` `preserve-3d` flip | Reversible toggle | Verified |
| `SC-28` | `THE MARK` | `markStage` smoke/cross/ring | `GL` | Continuous time | Reversible | Verified |
| `SC-29` | Stage | `stageFilm` face↔cross LED cycle | `SL+GL` | `14s` cycle + scroll | Deterministic reverse | Verified |
| `SC-30` | Stage | `.stage-hz` `hzz` red haze | `TC` | `11s` alternate | Continuous | Verified |
| `SC-31` | Stage | **`#stage --stage-py` vertical parallax** | `SL` | `sp 0..1` (`+4.0vh → -4.5vh`) | Deterministic reverse | **Implemented `P8.3`** |
| `SC-32` | Stage→Hall | `#hall` curtain slide-over + `--stage-dk` | `SL` | `sp 0.45..1.0` (`0 → 0.88`) | Deterministic reverse | Verified |
| `SC-33` | Hall | `#hall::before` `htl` ambient glow | `TC` | `12s` alternate | Continuous | Verified |
| `SC-34` | Hall | `hallWireframe` milestone highlight | `SL+GL` | `hallScroll 0..1` | Reversible | Verified |
| `SC-35` | Hall | **`#hallTimeline::after` sliding crimson rail** | `SL` | `--ry`/`--rh` follows active item | Deterministic reverse | **Implemented `P8.3`** |
| `SC-36` | Tickets | `.pass` 3-card stagger + hover dim | `IO/HT` | `0 / 0.12s / 0.24s` | Re-arms above fold | Verified |
| `SC-37` | Tickets | `tixSpray` clockwise chalk arc | `SL` | viewport ratio `0..1` | Reversible | Verified |
| `SC-38` | FAQ | `.faq-item` stagger + accordion | `IO/CT` | `--i * 45ms` | Reversible | Verified |
| `SC-39` | Footer | Sticky `100svh` `#foot` curtain peel | `SL` | `#faq top < vh + 180` | Deterministic reverse | Verified |
| `SC-40` | Menu | `#menu.open` `clip-path` wipe + stagger | `CT` | `0.52s` + `0.10s..0.32s` | Reversible (`Escape`) | Verified |
| `SC-41` | Menu | `#mxa` 3D extruded cross (`mxs`) | `TC/HT` | `7s` alternate + `--mr` | Continuous | Verified |
| `SC-42` | Menu | `#menuPreviewImg` `mgl`/`mgl2` glitch | `HT` | `0.34s` / `0.22s` `steps(1)` | Per link swap | Verified |
| `SC-43` | Global | `#cur` `curb` breathe + scroll sync | `TC/SL` | `2.4s` + passive `scroll` | Always synced | Verified |
