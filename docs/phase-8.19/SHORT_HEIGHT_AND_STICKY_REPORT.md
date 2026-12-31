# Phase 8.19 — Short-Height & Sticky Section Resilience Report

| Viewport | Ov | hwm | clrTop | clrBot | stageH | footH | footOv |
|---|---:|---|---:|---:|---:|---:|---|
| `761x620` | `False` | `column` | `4px` | `18.8px` | `2170px` | `620px` | `hidden` |
| `820x620` | `False` | `column` | `4px` | `18.8px` | `2170px` | `620px` | `hidden` |
| `1024x600` | `False` | `row` | `154.5px` | `156.6px` | `2100px` | `638px` | `hidden` |
| `1280x620` | `False` | `row` | `133.6px` | `125.8px` | `2170px` | `687.9px` | `hidden` |
| `1366x768` | `False` | `row` | `200.6px` | `189.1px` | `2688px` | `768px` | `hidden` |

## Protected Canonical Desktop (`1916×1046`) Invariants
- `#stage`: **`3661px`** (`350vh`), dwell: **`2615px`**.
- `#hall` overlap: **`-1046px`**.
- `#creed`: **`2510.4px`** (`240vh`).
- `#turn`: **`3347.2px`** (`320vh`).
- `#foot`: **`1046px`** (`100svh`), `overflow: hidden`.
- Even at `761×620` & `820×620`, Hero clears `#bar` by **`+4.0px`** and `.hero-bottom` by **`+18.8px`**.
