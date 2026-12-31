# Phase 8.11 — 144 Hz V-Sync Forensics

- **Verified Physical Refresh Rate:** `144 Hz` (`T_vsync = 6.9444 ms`) via `Win32_VideoController CurrentRefreshRate = 144`.
- **Quantization Bins (orthogonal, non-overlapping):** `1× [0, 6.94)`, `2× [6.94, 13.89)`, `3× [13.89, 20.83)`, `4× [20.83, 27.78)`, `5×+ [27.78, ∞)`.

## Observed Paired Medians (`n=6`, `paired_benchmark_p811.json`)

| Scenario | Metric | Variant A (`01b6039`) | Variant B (`0df164f`) | Median Δ | Exact Wilcoxon `p` |
|---|---|---:|---:|---:|---:|
| `B_slow_deliberate` | `p50Ms` | `7.0 ms` | `7.0 ms` | `0.0 ms` | `1.0000` |
| `B_slow_deliberate` | `p95Ms` | `13.9 ms` | `13.9 ms` | `0.0 ms` | `1.0000` |
| `B_slow_deliberate` | `missed144HzPct` | `55.68%` | `53.83%` | `-1.57%` | `0.5625` |
| `D_reverse` | `p50Ms` | `7.0 ms` | `7.0 ms` | `0.0 ms` | `1.0000` |
| `D_reverse` | `p95Ms` | `13.9 ms` | `13.9 ms` | `+0.05 ms` | `0.5000` |
| `D_reverse` | `missed144HzPct` | `52.14%` | `53.73%` | `+1.165%` | `0.4375` |

## Sample Trial V-Sync Histogram (`T02_B`, Variant `B`)

| Bin | `B_slow_deliberate` Count (%) | `D_reverse` Count (%) |
|---|---:|---:|
| `1× [0, 6.94 ms)` | `227` (`46.52%`) | `198` (`40.66%`) |
| `2× [6.94, 13.89 ms)` | `224` (`45.90%`) | `206` (`42.30%`) |
| `3× [13.89, 20.83 ms)` | `35` (`7.17%`) | `70` (`14.37%`) |
| `4× [20.83, 27.78 ms)` | `2` (`0.41%`) | `8` (`1.64%`) |
| `5×+ [27.78 ms, ∞)` | `0` (`0.00%`) | `5` (`1.03%`) |

## Why Style/Layout Optimizations Did Not Shift `p50` / `p95`
- Both variants' `mainStyleLayoutPerFrameMs` is only **`1.317–1.465 ms/frame`** — roughly **`20%`** of a single `6.9444 ms` `144 Hz` v-sync slot.
- Nearly all missed `144 Hz` frames fall in the `2×` bucket (`13.89 ms`, i.e., `~72 fps`), where total frame cost (`FunctionCall` + `UpdateLayoutTree` + `PrePaint` + `Paint` + `Layout` + GPU/compositor submission on the integrated AMD Radeon under `Silent` power limits) nudges just over `6.94 ms` and snaps to the next `144 Hz` vblank.
- Saving `~0.03 ms/frame` of style/layout CPU time cannot move the median across a `6.9444 ms` quantum.
