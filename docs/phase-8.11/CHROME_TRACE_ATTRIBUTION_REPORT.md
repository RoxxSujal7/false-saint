# Phase 8.11 — Chrome Trace & JS Stack Attribution Report

## Pass 1 — Exclusive Main-Thread Partition (Sample `T02_B`, Variant `B`, `stackTracingEnabled: false`)

| Phase / Event | `B_slow_deliberate` (ms) | `D_reverse` (ms) |
|---|---:|---:|
| `FunctionCall` | `651.59` | `797.64` |
| `UpdateLayoutTree` | `507.96` | `654.98` |
| `PrePaint` | `229.22` | `278.92` |
| `Paint` | `212.89` | `238.37` |
| `Layout` | `119.46` | `181.42` |
| `EventDispatch` | `22.11` | `27.09` |
| `MajorGC` | `0.00` (absent) | `12.51` |
| `MinorGC` | `0.00` (absent) | `5.62` |

- Sample `T02_B` `longTasks`: **`0`** in both `B_slow_deliberate` and `D_reverse`.
- `counts`: `B_slow_deliberate` (`Layout: 499`, `UpdateLayoutTree: 829`, `Paint: 1536`); `D_reverse` (`Layout: 509`, `UpdateLayoutTree: 836`, `Paint: 1218`).
- **Instrumentation Gap:** `RunTask` and `GPUTask` were `0.0` in Pass 1 because `disabled-by-default-devtools.timeline` was omitted from Pass 1 categories.

## Pass 2 — Diagnostic Stack-Enabled CDP Trace (`stack_attribution_p811.json`)

Streamed via CDP `ReturnAsStream` with categories `devtools.timeline,disabled-by-default-devtools.timeline,devtools.timeline.stack,disabled-by-default-devtools.timeline.stack,v8.execute,blink.user_timing,gpu`:

| Field | Variant `A` (`01b6039`, `index-CGaBJjFd.js`) | Variant `B` (`0df164f`, `index-CVH11HWr.js`) |
|---|---:|---:|
| `totalEvents` | `95,249` | `94,764` |
| `bufferMaxPercentFull` | `0.0%` | `0.0%` |
| `validityGate` | `verified_present` | `verified_present` |
| `Layout` total / w/ JS stack | `317` / `311` | `323` / `316` |
| `Layout` top stacks | `Bt @ :4005` (`305`), `zt @ :4005` (`6`) | `Ke @ :4005` (`310`), `he @ :4005` (`6`) |
| `UpdateLayoutTree` total / w/ JS stack | `626` / `614` | `538` / `526` |
| `UpdateLayoutTree` top stacks | `Bt @ :4005` (`305`), `zt @ :4005` (`192`), `Rg @ :3982` (`69`), `On @ :4005` (`48`) | `Ke @ :4005` (`310`), `step @ :6` (`210`, benchmark scroll), `he @ :4005` (`6`) |

### Verified Attribution Findings
- **Mid-frame `UpdateLayoutTree` elimination proven:** In `A`, `Rg @ index-CGaBJjFd.js:3982` (`updateRevealWords`) triggered **`69`** extra mid-frame style recalculations and `On @ index-CGaBJjFd.js:4005` (inside Three.js render path) triggered **`48`** extra style recalculations — **both completely absent in `B`**.
- **Single-batch `Layout` floor remains:** In both `A` (`305`) and `B` (`310`), virtually every `Layout` event is triggered once per frame inside the primary animation tick (`Bt` in `A`, `Ke` in `B`).
- **Minified-Symbol Honesty Note:** `Rg` and `On` were directly inspected in the minified bundle (`updateRevealWords` and Three.js renderer call site). Exact unminified bindings for `Bt`, `zt`, `Ke`, and `he` were **not** verified from source maps and are reported verbatim by their minified bundle identifiers rather than guessed.
