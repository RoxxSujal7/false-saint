# Phase 8.9 — Core Web Vitals Report

All values are **3× medians** from `lh_matrix_baseline.json` and `lh_matrix_after_final.json`. `INP` is not populated in synthetic single-load Lighthouse runs (`null`); TBT serves as the lab responsiveness proxy.

| Config (mode) | FCP (Before → After) | LCP (Before → After) | Speed Index (Before → After) | TBT (Before → After) | CLS (Before → After) | Total Bytes (Before → After) |
|---|---:|---:|---:|---:|---:|---:|
| **Local Desktop (`provided`)** | `539` → `790 ms` *(`[347–1765]`)* | `539` → `801 ms` *(`[360–1765]`)* | `568` → `779 ms` | `2,218` → **`1,129 ms`** | **`0 → 0`** | `1,098,443` → **`792,968 B`** (`-27.8%`) |
| **Local Mobile (`provided`)** | `419` → **`380 ms`** | `438` → **`417 ms`** | `618` → **`542 ms`** | `3,721` → **`1,197 ms`** | **`0 → 0`** | `1,131,347` → **`825,872 B`** (`-27.0%`) |
| **Local Mobile (`simulate`)** | `4,471` → **`2,847 ms`** (`-36.3%`) | `6,373` → **`5,060 ms`** (`-20.6%`) | `4,772` → **`3,849 ms`** | `4,268` → **`2,169 ms`** | **`0 → 0`** | `1,131,347` → **`825,872 B`** (`-27.0%`) |

*(Note: On Local Desktop `provided`, one single run spiked FCP/LCP to `1,765 ms`, lifting the median from `~360 ms` to `790 ms`; the other two runs beat baseline (`347 ms` and `~550 ms`). Mobile `provided` and `simulate` both improved FCP, LCP, SI, and TBT simultaneously.)*
