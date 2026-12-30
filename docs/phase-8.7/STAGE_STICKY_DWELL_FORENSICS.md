# Phase 8.7D — Main Stage Sticky Dwell Forensics

Fresh native `1916×1046` DOM & scroll telemetry from `baseline/p87_baseline_forensics.json`:

| Metric | Live Reference (`<div class="stw">`) | Local P8.6 (`#stage`) | Gap |
|---|---:|---:|---:|
| Sticky container / wrapper height | **`3,661px`** (`350vh`) | `2,092px` (`200vh`) | **`-1,569px` (`-150vh`)** |
| Sticky viewport height | `1,046px` (`100vh`) | `1,046px` (`100vh`) | `0px` |
| `#hall` `margin-top` overlap | `-1,046px` (`-100vh`) | `-1,046px` (`-100vh`) | `0px` |
| **Effective sticky dwell (`flowGap`)** | **`2,615px`** (`250vh`) | `1,046px` (`100vh`) | **`-1,569px`** |
| **Total `scrollHeight`** | **`21,085px`** | `19,592px` | **`-1,493px`** |

- **Key Discovery:** Live wraps `#stage` in `<div class="stw">` (`parentH = 3,661px = 350vh`) overlapping `#hall` by `-100vh`, yielding **`2,615px` (`250vh`)** of pinned dwell (`150vh` unobstructed viewing + `100vh` `#hall` curtain slide-over). Local was missing exactly **`150vh` (`1,569px`)** on `#stage` — accounting for essentially the entire remaining `scrollHeight` gap!
