# Phase 8.19 — Breakpoint Boundary Transition Report (`scrollY = 0`)

| Viewport | Ov | scrollY | hwm | strip | ttCols | tixCols | faqCols | creedH | sp-wall AR |
|---|---:|---:|---|---|---:|---:|---:|---:|---:|
| `759x1024` | `False` | `0` | `column` | `flex` | `1` | `1` | `1` | `1740.8px` | `0.769` |
| `760x1024` | `False` | `0` | `column` | `flex` | `1` | `1` | `1` | `1740.8px` | `0.769` |
| `761x1024` | `False` | `0` | `column` | `contents` | `2` | `2` | `2` | `2457.6px` | `1` |
| `819x1024` | `False` | `0` | `column` | `contents` | `2` | `2` | `2` | `2457.6px` | `1` |
| `820x1024` | `False` | `0` | `column` | `contents` | `2` | `2` | `2` | `2457.6px` | `1` |
| `821x1024` | `False` | `0` | `row` | `contents` | `2` | `2` | `2` | `2457.6px` | `1` |
| `1022x768` | `False` | `0` | `row` | `contents` | `2` | `2` | `2` | `1843.2px` | `1` |
| `1023x768` | `False` | `0` | `row` | `contents` | `2` | `2` | `2` | `1843.2px` | `1` |
| `1024x768` | `False` | `0` | `row` | `contents` | `2` | `3` | `2` | `1843.2px` | `1.52` |

- **`759/760 → 761`:** Exact cutover (`flex→contents`, `tt 1→2`, `tix 1→2`, `faq 1→2`, `creedH 1740.8→2457.6`, `wallAR 0.769→1`).
- **`819/820 → 821`:** Hero wordmark flips `column → row` (matches `src/visuals/saintStage.ts:875,942`). Visual note: at `821×1024` portrait (`bound_821x1024.png`), `"Saint"` is partially occluded behind the Saint bust head before widening further — expected intentional behind-bust layering matching Live's `820px` switch.
- **`1022/1023 → 1024`:** Exact cutover (`tix 2→3`, `wallAR 1→1.52`, zero stale tablet overrides, `ov=False`).
