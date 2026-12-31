# Phase 8.15 — Unexplained `75 px` `scrollHeight` Forensics

## Executive Finding: **100.00% SOLVED (Exact Root Cause Found & Fixed)**

The prompt's unexplained `75 px` gap (`+94 px` total `docSH` diff minus `+19 px` reported integer section sum) was **actually `+76.38 px`** (`+94 px` minus exact floating-point section sum **`+17.46 px`** = **`+76.38 px`**, rounded `93.84 → +94 px`).

## Exact Culprit: Missing `overflow: hidden;` on `#foot`

Direct DOM/layout isolation probe ([p815_document_geometry.json](file:///c:/Users/sujal/OneDrive/Documents/Craft%20Anything/falsesaint-space-3/app/docs/phase-8.15/comparisons/p815_document_geometry.json) & [p815_foot_overflow.json](file:///c:/Users/sujal/OneDrive/Documents/Craft%20Anything/falsesaint-space-3/app/docs/phase-8.15/comparisons/p815_foot_overflow.json)):

1. **Transient hide/overflow binary search results (Local before fix):**
   - Hiding `body > FOOTER#foot`: `dDocSH = -1,122 px`, `dBodyRectH = -1,046 px` (**diff = `-76 px`!**)
   - Setting `body { overflow: hidden }`: `dDocSH = -76 px`, `dBodySH = 0`, `dBodyRectH = 0` (`newDocSH = 21,103 px`!)
   - Setting `#foot { overflow: hidden }`: `dDocSH = -76 px`, `dBodySH = -76 px`, `dBodyRectH = 0` (`newDocSH = 21,103 px`!)
   - Every other element and section in the entire DOM yielded `dDoc - dBody = 0`.

2. **Exact descendant inside `#foot` producing the `76.38 px` overflow:**
   - Hiding `DIV.fm` (`FALSE SAINT` wordmark) dropped `#foot.scrollHeight` by **`-77 px`** and `docSH` by **`-76 px`**.
   - Local `.fm` styles: `font-family: 'XA' (FS-A-t.woff2)`, `font-size: 391px`, `line-height: 304.98px (0.78)`, `margin: 0px`, `rectH: 304.97px`, **`scrollH / clientH = 446 / 305` (`+141 px` empty glyph-metric box below baseline!)**, `relBotVsFootBot = -64.30 px` → **`141 - 64.30 = +76.7 px` overflow past `#foot`'s bottom border!**

3. **Why Live did NOT show this overflow:**
   - Live `#foot` has **`overflow: hidden;`** computed!
   - Live `.fm` also overflows its own box (`scrollH / clientH = 450 / 313`), and Live `#foot` itself has `scrollH = 1,069 px > clientH = 1,046 px` (`+23 px`) — **cleanly clipped to `1,046 px` by `#foot { overflow: hidden; }`**, keeping Live `docSH = 21,085 px == bodyRectH = 21,085.17 px`!

## Complete Arithmetic Reconciliation (Zero Unexplained Pixels)

| Component | Live | Local Before | Local After | Δ Before | Δ After |
|---|---:|---:|---:|---:|---:|
| `main` flow height (`#hero..#faq` w/ `#hall` `-1046px`) | `20,039.17 px` | `20,056.63 px` | `20,056.63 px` | `+17.46 px` | `+17.46 px` |
| `#foot` border-box height (`100svh`) | `1,046.00 px` | `1,046.00 px` | `1,046.00 px` | `0.00 px` | `0.00 px` |
| Unclipped `#foot` `.fm` descender overflow | `0.00 px` | `+76.38 px` | **`0.00 px`** | `+76.38 px` | **`0.00 px`** |
| **Total `documentElement.scrollHeight`** | **`21,085 px`** | **`21,179 px`** | **`21,103 px`** | **`+94 px`** *(93.84)* | **`+18 px`** *(17.46, `0.08%`)* |

## Visible User-Facing Bug Simultaneously Fixed
Because Local `maxScrollY` was `20,133 px` (`76 px` too large), scrolling all the way down pushed `#foot` `76 px` up underneath the black `#faq` curtain — **completely burying `"WHERE"`** behind the top header badge (`ftopTopVP = 42 px` instead of `118 px`)! Adding `overflow: hidden;` restored **`ftopTopVP = 118.63 px`** (exact Live parity!). See [strip_footer_top_live_before_after.png](file:///c:/Users/sujal/OneDrive/Documents/Craft%20Anything/falsesaint-space-3/app/docs/phase-8.15/comparisons/strip_footer_top_live_before_after.png).
