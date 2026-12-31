# Phase 8.11 — EGM Independent Methodology Review Report

Four fresh-context parallel reviews were run using `egm v0.2.0` **before** running the paired benchmark:

| Reviewer Subagent | Conversation ID | Blockers | Majors | Nits | Key Findings Addressed |
|---|---|---:|---:|---:|---|
| `egm-structural` | `fabbe077-781a-4450-bc0c-9ca52471cb75` | `4` | `5` | `2` | Exclusive vs inclusive event accounting; Paint/Raster/Commit/WebGL taxonomy; 3-state `devtools.timeline.stack` validity gate; orthogonal `6.9444 ms` v-sync bins; RAM/`Silent`/GPU contention disclosure |
| `egm-design` | `5eaa4bb3-3d24-44d5-9196-40c673246d1c` | `3` | `6` | `2` | RAM floor logging; `Silent` thermal drift warning; separate `ABBA/BAAB/ABBA` blocks; **never** mix `devtools.timeline.stack` into timing pass; `n≥6` for exact Wilcoxon `p = 2/2^6 = 0.03125`; `A-vs-A` sham calibration; frame-rate normalization |
| `egm-zoom-out` | `dd78e6ec-6905-4d67-9d26-631e29e4ddb3` | `1` | `3` | `1` | Avoid over-engineering; compare CPU ms vs `6.9444 ms` budget & GPU dominance; keep Agent Browser strictly separated from System Chrome |
| `egm-implementation-readiness` | `15cdb199-df7e-400b-9556-bb7c14bc60dc` | `5` | `6` | `2` | Strict sequential runs; junction-safe worktree cleanup; CDP `ReturnAsStream` for stack trace; explicit `127.0.0.1` ports (`4174`/`4175`); real `visibilitychange` repro |

## Residual Honest Gap
- One instrumentation omission occurred in Pass 1: `disabled-by-default-devtools.timeline` was omitted from Pass 1 trace categories (it was included in Pass 2), so `gpuMsPerFrame` and `RunTask` recorded `0.0` in Pass 1. Disclosed openly across all relevant reports.
