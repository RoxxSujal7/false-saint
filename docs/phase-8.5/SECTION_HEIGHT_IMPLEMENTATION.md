# Phase 8.5 — Section Height & Scroll Travel Implementation

Modified file: `src/styles/main.css` (zero arbitrary empty spacer divs, zero JS hacks).

| Section | Live (`1916×1046`) | P8.4 Before | **P8.5 After** | Delta vs Live | Root-Cause CSS Fix |
|---|---:|---:|---:|---:|---|
| `#hero` | `1046px` | `1046px` | **`1046px`** | `0` | Preserved |
| `#creed` | `2510px` | `2510px` | **`2510px`** | `0` | Preserved (`240vh`) |
| `#lineup` | `1615px` | `1280px` | **`1462px`** | **`-153px`** *(54% closed)* | `padding: 146px 0 107px`, `.night-block { margin: 0 0 110px }`, `.artist-btn { padding: 14px 0 }` |
| `#nights2` | `1092px` | `1068px` | **`1086px`** | **`-6px`** *(99.5%)* | `padding: 21px 0 105px` |
| `#turn` | `3347px` | `3347px` | **`3347px`** | `0` | Preserved (`320vh`) |
| `#spread` | `2893px` | `3177px` | **`3090px`** | **`+197px`** *(31% closed)* | `padding: 105px 24px 96px`, `gap: 44px 22px`, tightened `.sp-mark/.sp-floor/.sp-rule` top margins |
| `#stage` | `1046px` *(sticky)* | `2092px` *(sticky+curtain)* | `2092px` *(visual `1046`)* | Visual `0` | Preserved sticky curtain architecture |
| `#hall` | `3401px` | `2368px` | **`3389px`** | **`-12px`** *(99.6%)* | `padding: 146px var(--pad) 42px`, `.hall-scroll { min-height: 288vh }` |
| `#tickets` | `1221px` | `1090px` | **`1115px`** | **`-106px`** *(improved)* | `padding: 105px var(--pad) 95px`, `.pass { min-height: 676px }` |
| `#faq` | `298px` | `352px` | **`310px`** | **`+12px`** *(96.0%)* | `padding: 0 0 126px` |
| `#foot` | `1046px` | `1046px` | **`1046px`** | `0` | Preserved (`100svh`), transparent + `391px` `.fm` |
| **Total `scrollH`** | `21,085px` | `18,380px` | **`19,523px`** | **`-1,562px`** *(was `-2,705px`)* | **+1,143px closer to Live** |
