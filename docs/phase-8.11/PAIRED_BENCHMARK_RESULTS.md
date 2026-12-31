# Phase 8.11 — Paired Counterbalanced Benchmark Results (`ABBA / BAAB / ABBA`)

- **Source Artifact:** `docs/phase-8.11/comparisons/paired_benchmark_p811.json`
- **Design:** `6` pairs (`n=6`, `12` sequential runs: `T01_A, T02_B, T03_B, T04_A, T05_B, T06_A, T07_A, T08_B, T09_A, T10_B, T11_B, T12_A`).
- **Variant `A`:** `01b6039` (Phase 8.9 baseline, `127.0.0.1:4174`).
- **Variant `B`:** `0df164f` (Phase 8.10 3-phase loop, `127.0.0.1:4175`).
- **Integrity:** All `12/12` trials had `canvasCount = 8`, `consoleErrors = []`, and exact GPU adapter `AMD Radeon(TM) Graphics (0x00001636) D3D11`.

## All 12 Raw Paired Trials

| Trial | Var | RAM Pre/Post (MB) | `B` Frames | `B` Ly | `B` St | `B` p50/p95 | `B` Miss% | `D` Frames | `D` Ly | `D` St | `D` p50/p95 | `D` Miss% |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `T01_A` | `A` | 1611.1 / 907.9 | 448 | 459 | 946 | 7.0 / 14.0 | 58.93% | 586 | 605 | 1164 | 7.0 / 13.88 | 50.17% |
| `T02_B` | `B` | 1568.5 / 649.6 | 488 | 499 | 829 | 7.0 / 13.9 | 53.48% | 487 | 509 | 836 | 7.0 / 14.10 | 59.34% |
| `T03_B` | `B` | 1326.0 / 532.3 | 492 | 503 | 843 | 7.0 / 13.9 | 52.24% | 555 | 578 | 959 | 7.0 / 13.90 | 55.86% |
| `T04_A` | `A` | 1128.0 / 746.4 | 491 | 503 | 1043 | 7.0 / 13.9 | 52.95% | 583 | 603 | 1178 | 7.0 / 13.80 | 51.29% |
| `T05_B` | `B` | 1370.3 / 1083.3 | 422 | 435 | 716 | 7.0 / 14.1 | 59.95% | 547 | 567 | 931 | 7.0 / 13.90 | 54.30% |
| `T06_A` | `A` | 1776.3 / 1007.0 | 495 | 506 | 1015 | 7.0 / 13.9 | 54.75% | 558 | 580 | 1141 | 7.0 / 13.90 | 53.23% |
| `T07_A` | `A` | 1730.9 / 1035.0 | 427 | 440 | 933 | 7.0 / 14.1 | 59.72% | 582 | 604 | 1181 | 7.0 / 13.90 | 50.69% |
| `T08_B` | `B` | 1690.3 / 920.1 | 486 | 498 | 835 | 7.0 / 13.9 | 53.09% | 589 | 609 | 1003 | 7.0 / 13.80 | 51.95% |
| `T09_A` | `A` | 1645.2 / 821.8 | 484 | 496 | 991 | 7.0 / 13.9 | 52.48% | 540 | 559 | 1084 | 7.0 / 13.90 | 55.37% |
| `T10_B` | `B` | 1471.6 / 848.4 | 467 | 478 | 795 | 7.0 / 14.0 | 57.39% | 553 | 572 | 947 | 7.0 / 14.00 | 53.16% |
| `T11_B` | `B` | 1549.6 / 962.3 | 478 | 490 | 813 | 7.0 / 13.9 | 54.18% | 565 | 584 | 973 | 7.0 / 13.90 | 51.86% |
| `T12_A` | `A` | 1640.7 / 959.8 | 454 | 467 | 944 | 7.0 / 13.9 | 56.61% | 551 | 571 | 1124 | 7.0 / 13.95 | 52.99% |

## Exact Paired Statistical Summary (`n=6`, Two-Sided Wilcoxon Signed-Rank Test)

| Scenario | Metric | `A` Med | `B` Med | Med Diff (`B-A`) | % Δ | `B<A` | Exact `p` | Verdict |
|---|---|---:|---:|---:|---:|---:|---:|---|
| `B_slow_deliberate` | **`styleCount`** | `968.5` | `821.0` | `-163.5` | **`-16.88%`** | **`6/6`** | **`0.03125`** | **SIGNIFICANT WIN** |
| `B_slow_deliberate` | **`stylesPerFrame`** | `2.096` | `1.702` | `-0.394` | **`-18.83%`** | **`6/6`** | **`0.03125`** | **SIGNIFICANT WIN** |
| `B_slow_deliberate` | `layoutCount` | `481.5` | `494.0` | `+11.5` | `+2.39%` | `2/6` | `0.81250` | FLAT / NS |
| `B_slow_deliberate` | `layoutsPerFrame` | `1.025` | `1.024` | `-0.002` | `-0.20%` | `5/6` | `0.40625` | FLAT / NS |
| `B_slow_deliberate` | `mainStyleLayoutPerFrameMs` | `1.347` | `1.317` | `-0.029` | `-2.19%` | `3/6` | `0.81250` | FLAT / NS |
| `B_slow_deliberate` | `p50Ms` / `p95Ms` | `7.0 / 13.9` | `7.0 / 13.9` | `0.0 / 0.0` | `0.0% / 0.0%` | `0/6`, `2/6` | `1.00 / 1.00` | FLAT (`144 Hz` locked) |
| `B_slow_deliberate` | `missed144HzPct` | `55.68%` | `53.83%` | `-1.57%` | `-2.82%` | `4/6` | `0.56250` | FLAT / NS |
| `B_slow_deliberate` | `frames` | `469.0` | `482.0` | `+12.5` | `+2.67%` | `2/6` | `0.68750` | FLAT / NS |
| `D_reverse` | **`styleCount`** | `1152.5` | `953.0` | `-194.0` | **`-16.83%`** | **`6/6`** | **`0.03125`** | **SIGNIFICANT WIN** |
| `D_reverse` | **`stylesPerFrame`** | `2.025` | `1.715` | `-0.306` | **`-15.14%`** | **`6/6`** | **`0.03125`** | **SIGNIFICANT WIN** |
| `D_reverse` | `layoutCount` | `591.5` | `575.0` | `-4.0` | `-0.68%` | `3/6` | `0.56250` | FLAT / NS |
| `D_reverse` | `layoutsPerFrame` | `1.035` | `1.035` | `-0.002` | `-0.14%` | `4/6` | `1.00000` | FLAT / NS |
| `D_reverse` | `mainStyleLayoutPerFrameMs` | `1.418` | `1.465` | `-0.009` | `-0.63%` | `3/6` | `0.84375` | FLAT / NS |
| `D_reverse` | `p50Ms` / `p95Ms` | `7.0 / 13.9` | `7.0 / 13.9` | `0.0 / +0.05` | `0.0% / +0.36%` | `0/6`, `2/6` | `1.00 / 0.50` | FLAT (`144 Hz` locked) |
| `D_reverse` | `missed144HzPct` | `52.14%` | `53.73%` | `+1.165%` | `+2.23%` | `2/6` | `0.43750` | FLAT / NS |
| `D_reverse` | `frames` | `570.0` | `554.0` | `-2.0` | `-0.35%` | `3/6` | `0.68750` | FLAT / NS |

*(Note: `gpuMsPerFrame` reported `0.0` across all trials due to missing `disabled-by-default-devtools.timeline` in Pass 1.)*
