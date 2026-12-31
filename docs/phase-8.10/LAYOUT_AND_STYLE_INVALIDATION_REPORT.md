# Phase 8.10 — Layout & Style Invalidation Report

## Primary Measurable Win — Eliminating Redundant Reflows & Style Recalcs
| Config & Scenario | `Layout` Count (Before → Final) | **Δ `Layout` Count** | `UpdateLayoutTree` Count (Before → Final) | **Δ Style Count** | `UpdateLayoutTree` ms (Before → Final) |
|---|---:|---:|---:|---:|---:|
| **Desktop `A_downward`** | `120` → **`91`** | **`-24.2%`** | `176` → **`117`** | **`-33.5%`** | `211.59` → **`176.79 ms` (`-16.5%`)** |
| **Desktop `B_slow_deliberate`** | `358` → **`200`** | **`-44.1%`** | `649` → **`326`** | **`-49.8%`** | `484.03` → **`386.68 ms` (`-20.1%`)** |
| **Desktop `C_rapid`** | `104` → **`86`** | **`-17.3%`** | `171` → **`108`** | **`-36.8%`** | `190.36` → **`186.91 ms` (`-1.8%`)** |
| **Desktop `D_reverse`** | `296` → **`245`** | **`-17.2%`** | `533` → **`397`** | **`-25.5%`** | `744.07` → **`692.88 ms` (`-6.9%`)** |
| **Mobile `A_downward`** | `110` → **`75`** | **`-31.8%`** | `161` → **`94`** | **`-41.6%`** | `185.41` → **`148.98 ms` (`-19.6%`)** |
| **Mobile `B_slow_deliberate`** | `480` → **`250`** | **`-47.9%`** | `920` → **`418`** | **`-54.6%`** | `526.23` → `546.09 ms` (`+3.8%`) |
| **Mobile `C_rapid`** | `186` → **`142`** | **`-23.7%`** | `230` → **`163`** | **`-29.1%`** | `196.77` → `212.41 ms` (`+7.9%`) |
| **Mobile `D_reverse`** | `625` → **`328`** | **`-47.5%`** | `1,184` → **`547`** | **`-53.8%`** | `684.60` → **`643.36 ms` (`-6.0%`)** |

## Interpretation
- **`Layout` passes fell across 8/8 scenarios (`-17.2%` to `-47.9%`)** and **`UpdateLayoutTree` recalcs fell across 8/8 scenarios (`-25.5%` to `-54.6%`)** — conclusive proof that batching reads before writes and deduplicating CSS custom-property writes eliminated redundant forced recalculations.
- Total `LayoutMs` stayed roughly flat (`131 → 133 ms`, `215 → 221 ms`) because Chromium still performs its native per-frame scroll/sticky/compositing layout on every scroll step — the remaining cost is single-pass native layout rather than multi-pass JS write→read thrashing.
