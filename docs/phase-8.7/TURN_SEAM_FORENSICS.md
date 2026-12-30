# Phase 8.7A — Turn Seam Forensics

Fresh matched Live vs Local baseline sweep (`docs/phase-8.7/comparisons/baseline/p87_baseline_forensics.json`, `local_turn_seam_strip.jpg`, `live_turn_seam_strip.jpg`) across `sectionProgress` `0.48, 0.52, 0.54, 0.56, 0.58, 0.60, 0.65, 0.72` at `1916×1046`:

| `tp` | Local Baseline `--turn-seam` | `bgClipPath` | `seamOpacity` | Issue Observed |
|---:|---:|---|---:|---|
| `0.48` | `16.00%` | `inset(16% 0px 0px)` | `1` | Clips top tip of Cross diamond |
| `0.52` | `17.33%` | `inset(17.33% 0px 0px)` | `1` | Clips top tip |
| `0.54` | `18.00%` | `inset(18% 0px 0px)` | `1` | Clips top tip |
| `0.56` | `18.66%` | `inset(18.66% 0px 0px)` | `1` | Visible black top strip & red seam over upper arm |
| `0.60` | `20.00%` | `inset(20% 0px 0px)` | `1` | Clips deeper |
| `0.72` | `23.99%` | `inset(23.99% 0px 0px)` | `1` | Clips top quarter of Cross arm |

- **Root Cause (`src/main.ts:973–984`):** Opening easing stopped at `14%` (`100 - eased * 86`) and immediately crept down to `24%` instead of opening to `0%` for the reading plateau. `#turn` overflow (`visible`), camera framing, Cross scale, and orbital ring alignment were **not** at fault.
