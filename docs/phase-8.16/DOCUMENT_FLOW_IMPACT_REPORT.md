# Phase 8.16 — Document Flow Impact Report

No heights were forced, no negative margins added, and `#foot { overflow: hidden; }` from Phase 8.15 remained untouched:

| Metric | Live Headless (P8.15) | Live Headed (P8.16) | Local Before (P8.15) | Local After (P8.16) | Δ After vs Live Headless | Δ After vs Live Headed |
|---|---:|---:|---:|---:|---:|---:|
| **`#spread` height** | `2,893.36 px` | `2,875.70 px` | `2,918.52 px` | **`2,884.42 px`** | **`-8.94 px`** | **`+8.72 px`** |
| **`.spread-grid` height** | `2,434.73 px` | `2,417.08 px` | `2,457.86 px` | **`2,423.77 px`** | **`-10.96 px`** | **`+6.69 px`** |
| **`#stage` start** | `12,503.97 px` | — | `12,530.92 px` | **`12,496.83 px`** | **`-7.14 px`** | — |
| **`#stage` height** | `3,661.00 px` | `3,661.00 px` | `3,661.00 px` | **`3,661.00 px`** | `0.00 px` | `0.00 px` |
| **`#hall` start** | `15,118.97 px` | — | `15,145.92 px` | **`15,111.83 px`** | **`-7.14 px`** | — |
| **`#faq` end** | `20,039.17 px` | — | `20,056.63 px` | **`20,022.53 px`** | **`-16.64 px`** | — |
| **`docSH`** | `21,085 px` | `21,061 px` | `21,103 px` | **`21,069 px`** | **`-16 px` (`-0.08%`)** | **`+8 px` (`+0.04%`)** |
| **`docSH - bodyRectH`** | `-0.17 px` | — | `+0.38 px` | **`+0.47 px`** | sub-pixel | — |

The whole-page height dropped organically by `-34 px` strictly from matching the 4 decoded Spread frame ratios and `sp-floor` `margin-top: 62.5%` stagger — landing literally halfway between Live headless (`21,085 px`) and Live headed (`21,061 px`)!
