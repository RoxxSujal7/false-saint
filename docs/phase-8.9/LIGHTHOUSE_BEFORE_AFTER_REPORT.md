# Phase 8.9 — Lighthouse Before / After Report

**Tool:** `lighthouse@12.6.1` (isolated `%TEMP%` env), Chrome `159.0.8154.113` (AMD Radeon D3D11), **`3` runs per configuration**. `provided` and `simulate` throttling modes are reported **strictly separately**.

## Authoritative 3× Median Comparison (`lh_matrix_baseline.json` vs `lh_matrix_after_final.json`)
| Config (mode) | Metric | Baseline Median `[range]` | First After (`after`) | **Final Post-Review Median `[range]`** | **Δ vs Baseline** |
|---|---|---|---:|---|---:|
| **Local Desktop (`provided`)** | **TBT** | `2,218 ms` `[2063–2943]` | `939 ms` | **`1,129 ms`** `[776–1259]` | **`-49.1%`** |
| **Local Desktop (`provided`)** | Script Eval | `4,632 ms` `[4561–4913]` | `3,270 ms` | **`3,188 ms`** `[2989–3714]` | **`-31.2%`** |
| **Local Desktop (`provided`)** | Main Thread | `10,947 ms` | `8,807 ms` | **`8,969 ms`** | **`-18.1%`** |
| **Local Desktop (`provided`)** | Perf / A11y / BP / SEO | `70 / 97 / 100 / 92` | `72 / 97 / 100 / 92` | **`70 / 97 / 100 / 92`** `[Perf 55–73]` | Flat *(1 FCP outlier)* |
| **Local Mobile (`provided`)** | **TBT** | `3,721 ms` `[2386–4249]` | `1,272 ms` | **`1,197 ms`** `[1131–1402]` | **`-67.8%`** |
| **Local Mobile (`provided`)** | Script Eval | `6,103 ms` `[4505–6651]` | `3,861 ms` | **`3,715 ms`** `[2981–3880]` | **`-39.1%`** |
| **Local Mobile (`provided`)** | Main Thread | `12,119 ms` | `10,095 ms` | **`9,808 ms`** | **`-19.1%`** |
| **Local Mobile (`provided`)** | Perf / A11y / BP / SEO | `70 / 97 / 100 / 92` | `76 / 97 / 100 / 92` | **`76 / 97 / 100 / 92`** `[Perf 75–77]` | **`+6 Perf`** |
| **Local Mobile (`simulate`)** | **TBT** | `4,268 ms` `[2991–4996]` | `2,761 ms` | **`2,169 ms`** `[1991–3015]` | **`-49.2%`** |
| **Local Mobile (`simulate`)** | Script Eval | `11,502 ms` `[8777–12775]` | `7,283 ms` | **`6,854 ms`** `[6405–7500]` | **`-40.4%`** |
| **Local Mobile (`simulate`)** | Main Thread | `19,742 ms` | `12,578 ms` | **`14,842 ms`** | **`-24.8%`** |
| **Local Mobile (`simulate`)** | Perf / A11y / BP / SEO | `37 / 97 / 100 / 92` | `47 / 97 / 100 / 92` | **`47 / 97 / 100 / 92`** `[Perf 47–48]` | **`+10 Perf`** |

### Reference Baseline (Unchanged Live Site, `provided`)
- **Live Desktop (`provided`):** Perf `81`, TBT `446 ms` `[427–882]`, Script Eval `1,006 ms`, Total Bytes `1,015,071 B`.
- **Live Mobile (`provided`):** Perf `85`, TBT `582 ms` `[417–892]`, Script Eval `1,165 ms`, Total Bytes `1,015,041 B`.

**Target check (≥30% lower median local TBT):** **EXCEEDED on every configuration** (`-49.1%` Desktop `provided`, **`-67.8%`** Mobile `provided`, **`-49.2%`** Mobile `simulate`).
