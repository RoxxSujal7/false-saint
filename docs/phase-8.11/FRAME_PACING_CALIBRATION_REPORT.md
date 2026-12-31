# Phase 8.11 — Frame-Pacing Calibration Report

## Experimental Controls Applied (Addressing EGM Blockers)
To calibrate whether Phase 8.10 (`0df164f`, Variant `B`) genuinely changed frame pacing vs Phase 8.9 (`01b6039`, Variant `A`):
1. **Identical browser & GPU path:** System Chrome `159.0.8154.113` launched with `--use-gl=angle --use-angle=d3d11 --ignore-gpu-blocklist`.
2. **Strict static serving:** Lightweight Node static server on `127.0.0.1:4174` (`dist-a`, `01b6039`) and `127.0.0.1:4175` (`dist`, `0df164f`), with silent `#gq` gate entry to remove audio thread jitter.
3. **Trace-overhead separation:** `devtools.timeline.stack` was **OFF** during all Pass 1 timing runs (`stackTracingEnabled: false`). Stack attribution was moved to a separate diagnostic Pass 2.
4. **Counterbalanced `ABBA / BAAB / ABBA` blocking:** `12` sequential paired trials (`6` pairs, `n=6`, minimum required for exact two-sided Wilcoxon `2 / 2^6 = 0.03125 < 0.05`).
5. **Sham `A-vs-A` calibration:** `4` consecutive `A` trials executed first to measure the empirical hardware/OS noise floor before touching `B`.
6. **Warm-up & cool-down:** Warm-up scroll + `2s` cool-down between trials; `ramFreePreMB` and `ramFreePostMB` logged per trial.

## Sham `A-vs-A` Empirical Noise Floor (`4` Trials)

| Scenario | Trial | `ramPre/Post` (MB) | `frames` | `Layout` | `Style` | `p50Ms` | `p95Ms` | `missed144HzPct` |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| `B_slow_deliberate` | `SHAM_A1` | 736.4 / 575.8 | 404 | 416 | 800 | 7.0 | 20.6 | 53.71% |
| `B_slow_deliberate` | `SHAM_A2` | 1246.3 / 1102.6 | 368 | 380 | 758 | 7.0 | 20.8 | 65.49% |
| `B_slow_deliberate` | `SHAM_A3` | 1773.3 / 912.2 | 435 | 446 | 873 | 7.0 | 14.0 | 59.31% |
| `B_slow_deliberate` | `SHAM_A4` | 1569.1 / 938.4 | 484 | 495 | 1018 | 7.0 | 13.9 | 52.07% |
| `D_reverse` | `SHAM_A1` | 736.4 / 575.8 | 498 | 519 | 1049 | 7.0 | 20.6 | 58.23% |
| `D_reverse` | `SHAM_A2` | 1246.3 / 1102.6 | 506 | 527 | 1033 | 7.0 | 14.0 | 58.50% |
| `D_reverse` | `SHAM_A3` | 1773.3 / 912.2 | 555 | 574 | 1126 | 7.0 | 14.0 | 53.51% |
| `D_reverse` | `SHAM_A4` | 1569.1 / 938.4 | 556 | 576 | 1138 | 7.0 | 13.9 | 53.06% |

### Calibration Takeaway
- Identical code (`A-vs-A`) exhibited **`+30.3%`** raw `Layout` spread (`380..495`) and **`+31.5%`** `frames` spread (`368..484`) on `B_slow_deliberate` solely from OS/RAM/thermal state — directly proving why Phase 8.10's unpaired raw-count drops were unreliable without frame-rate normalization.
- Every single `A-vs-A` trial locked `p50Ms` to **`7.0 ms`** (`1×` at `144 Hz`).

## Methodological Limitation Disclosed
- Pass 1 omitted `disabled-by-default-devtools.timeline`, causing `GPUTask` and `RunTask` slices to report **`0.0`** in `paired_benchmark_p811.json` (`gpuMsPerFrame = 0.0` across all trials). Those zeroes represent **missing trace category instrumentation**, not zero GPU work.
