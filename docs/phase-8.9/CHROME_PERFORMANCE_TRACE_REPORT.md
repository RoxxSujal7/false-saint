# Phase 8.9 — Chrome Performance Trace Report

Captured via real Chrome DevTools Protocol (`Tracing.start` categories: `devtools.timeline,v8.execute,blink.user_timing,disabled-by-default-devtools.timeline`) against `http://localhost:4173/` (`Chrome 159.0.8154.113`, AMD Radeon D3D11).

- **Raw summaries:** `docs/phase-8.9/comparisons/chrome_trace_baseline_summary.json` (`35,418` events), `chrome_trace_after_summary.json` (`19,388` events), and slim startup trace `chrome_trace_baseline_startup.json` (`1,620` events).

## Before vs After Trace Totals
| Event / Metric | Baseline (`index-DIA5Z9Pj.js`) | Final Post-Review (`index-CGaBJjFd.js`) | Δ |
|---|---:|---:|---:|
| Total trace events | `35,418` | **`19,388`** | **`-45.3%`** |
| **`v8.evaluateModule`** | **`3,046.96 ms`** | **`1,085.27 ms`** | **`-64.4%`** |
| **`RunTask` total** | `22,642.51 ms` | **`13,129.52 ms`** | **`-42.0%`** |
| **`GPUTask` total** | `3,871.23 ms` | **`2,510.61 ms`** | **`-35.1%`** |
| **`FireAnimationFrame`** | `1,664.79 ms` | **`1,335.03 ms`** | **`-19.8%`** |
| **`v8.parseOnBackground`** | `45.48 ms` | `68.91 ms` | Minor noise (`+23 ms`) |
| **`Decode Image`** | `68.93 ms` | `72.72 ms` | Flat |
| **Max single startup long task** | **`3,105 ms`** (`start: 384.5 ms`) | **`1,089 ms`** (`start: 195.4 ms`) | **`-64.9%`** |

### Baseline Startup Long Tasks
`[3105 ms @ 384.5 ms, 62 ms @ 3500.4 ms, 253 ms @ 3567.8 ms, 864 ms @ 3874.4 ms, 105 ms @ 6609.5 ms]`

### Final Post-Review Startup Long Tasks
`[1089 ms @ 195.4 ms, 692 ms @ 1334.2 ms, 825 ms @ 2082.0 ms]`

*(Note: Background V8 CPU profiling (`v8_cpu_profile_baseline.json`, `11,795` hits @ `200 µs`) attributed `828.2 ms` to shader linking/compile, `276.0 ms` to 5× `getContext('webgl2')`, `179.4 ms` to `buildSculptedSaint`, and `118.4 ms` to 5× `WebGLExtensions.get()`.)*
