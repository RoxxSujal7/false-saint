# Phase 8.11 — Supplemental Agent Browser Validation Report

This supplemental lane is kept **strictly separate** from the primary System Chrome Playwright/CDP paired benchmark because it uses a different browser binary and automation runtime.

## Environment & Policy Isolation
- **CLI:** `agent-browser 0.45.1` (`doctor: 9 pass, 0 warn, 0 fail`).
- **Browser Binary:** Chrome for Testing `159.0.8154.112`.
- **Policy File:** `C:\Users\sujal\.gemini\config\agent-browser\false-saint-policy.json` (allow-list: `localhost,127.0.0.1`; `evaluate` denied).
- **Target URL:** `http://127.0.0.1:4175/`.

## Results Recorded (`docs/phase-8.11/comparisons/ab_*.json` & `ab_gate.png`)

| Check | Artifact | Observed Result |
|---|---|---|
| Core Web Vitals | `ab_vitals.json` | `ttfb: 2.1 ms`, `fcp: 148.0 ms`, `lcp: 156 ms` (`img`: `st_front-405d16.webp`, size `273632`), `cls: 0.0` (single entry `0.0003` at `265.6 ms`) |
| Console / Runtime Errors | `ab_errors.json` | `errors: []` (`0` errors) |
| Accessibility (`axe-core 4.12.1`) | `ab_a11y.json` | `passes: 44`, `inapplicable: 45`, `violations: 1` (`color-contrast`, `serious`, `10` nodes), `incomplete: 1` (`color-contrast`, `serious`, `10` nodes); **`0` non-contrast violations** |
| Accessible Gate Snapshot | `ab_snapshot_gate.json` | Two modal choices: `button "ENTER WITH SOUND Recommended for the best experience"` (`e16`) and `button "ENTER IN SILENCE"` (`e17`) |
| Policy Enforcement Test | `eval "1+1"` | **BLOCKED as expected** (`exit 1`: `Action 'evaluate' denied by policy`) |
| Screenshot | `ab_gate.png` | `24,293` bytes captured cleanly |

## Boundary Note
- No performance comparison is drawn between `CfT 159.0.8154.112` and `System Chrome 159.0.8154.113`; the Agent Browser run provides independent policy-restricted functional, vitals, and `axe-core 4.12.1` confirmation only.
