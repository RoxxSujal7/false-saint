# Phase 8.1 — Section-by-Section Animation Report

| Section | Motion Verified in Phase 8.1 | Exact Measured Evidence (`1916×1046`) | Screenshot |
|---|---|---|---|
| **Opening Gate (`#gate`)** | 50/50 split exit, EQ pulse, cursor clear on dismiss | Pre-gate `rv: true`, `footVis: hidden`, `lineupRow0Op: 0` | Preserved (P8) |
| **Hero (`#hero`)** | Bare-chest `pray louder` `uReveal`, crimson glow, scanline shear | `sy: 0`, `footVis: hidden`, `sealIn: false`, `sealTf: matrix(1.5,0,0,1.5,0,0)` | `p81m-hero.png`, `p81_cmp_hero_y48.jpg` |
| **Creed (`#creed`, `240vh`)** | Word illumination + spinning seal + `.creed-seal.in` stamp slam | `sealAnims: ["opacity","transform"]`, settled `op: 0.88`, `scale(1)`; re-arms `sealIn: false` at `sy: 0` | `p81m-creed-seal.png` |
| **Lineup (`#lineup`)** | Row stagger (`--i * 40ms`) + active red square blink (`blk`) + 28-band dissolve + both crimson wings | `row0Delay: 0.04s`, `row4Delay: 0.2s`, `row9Delay: 0.2s` *(per-night block cadence)*, `blinkAnimName: "blk"` (`1s`), `footVis: hidden` | `p81m-lineup.png` |
| **Timetable (`#nights2`)** | Slot stagger (`--i*55ms + 100ms`) + chalk oval | `delays: 0.1s, 0.155s, 0.21s, 0.265s, 0.32s, 0.375s`, `12/12` slots `op: 1`, `footVis: hidden` | `p81m-timetable.png` |
| **Turn (`#turn`, `320vh`)** | Faceted gunmetal cross, blazing crimson bevel rims, delayed `#4a2a2e` text (`0.36..0.90`) | `h = 3347px` (exact live match); preserved untouched | Preserved (P8) |
| **Photo Spread (`#spread`)** | Figure reveal + `0.28s` delayed caption + `THE MARK` smoke/cross/ring | `capDelay: 0.28s`, `in: true`, `op: 1`, `.mark-gl` `602×752`, `footVis: hidden` | `p81m-spread-mark.png` |
| **Main Stage (`#stage`)** | `stage_face` ↔ `stage_cross` 12×7 LED wall (`14s` cycle) | Preserved untouched (`stageCanvas` `1916×1046`) | Preserved (P8) |
| **Cinder Hall (`#hall`)** | Wireframe + timeline + `NOW` solid black gable occlusion | Preserved untouched (`hdc` `1030×520`) | Preserved (P8) |
| **Tickets (`#tickets`)** | 3-card stagger (`0 / 0.12s / 0.24s`) + inactive hover dim + chalk arc | `delays: ["0s, 0s, 0s", "0.12s", "0.24s"]`, `3/3` cards `op: 1`, `footVis: hidden` | `p81m-tickets.png` |
| **FAQ (`#faq`)** | Item stagger (`--i * 45ms`) + accordion + curtain peel reveal trigger | `item0Delay: 0s`, `item5Delay: 0.225s`, `footVisClass: true`, `footVis: visible` | `p81m-faq.png` |
| **Footer (`#foot`)** | Sticky `100svh` curtain peel | `footH: 1046px`, `faqBottom: -50px` (0 header overlap), `footVis: visible` | `p81m-footer-100svh.png` |
| **Menu (`#menu`)** | `clip-path` wipe + `--i: 0..4` link stagger + halftone preview + `Escape` focus return | `clipPath: inset(0px)`, delays `0.1s..0.32s`, `activeId: "mnb"` on close | `p81m-menu.png` |

> **Honest Note on Lineup Saturday Block Stagger:** Because `renderLineup` sets `--i` from `wrap.children.length` inside each `.night-block`, Friday rows stagger `0.04s..0.20s` and Saturday rows restart at `0.04s..0.20s`. That yields a crisp matched cadence across both nights rather than a single cumulative `0.04s..0.44s` tail.
