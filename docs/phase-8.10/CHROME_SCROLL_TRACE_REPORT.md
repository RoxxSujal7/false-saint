# Phase 8.10 — Chrome Scroll Trace Report

Captured via CDP `Tracing.start` (`devtools.timeline,v8.execute,blink.user_timing,disabled-by-default-devtools.timeline`), Chrome `159.0.8154.113`, AMD Radeon D3D11, `3` runs per configuration.

- **Saved artifacts:** `scroll_profile_baseline.json` (`9` runs incl. Live), `scroll_profile_after.json` (intermediate `6` runs), `scroll_profile_after_final.json` (final uncontaminated `6` runs).
- **Important accounting note:** Chrome trace event totals (`RunTask`, `FunctionCall`, `FireAnimationFrame`, `Layout`, `UpdateLayoutTree`, `GPUTask`) overlap hierarchically and are **not** exclusive additive sums. `forcedLayoutStackEvents` reported `0` because `devtools.timeline.stack` was not enabled in this category string; forced-reflow pressure is therefore quantified via actual **`Layout` & `UpdateLayoutTree` invocation counts and durations** per identical scroll window.
- **Scenario A (`A_downward`) vs B/D:** `A_downward` includes first-time lazy chunk fetches, WebP decodes, and WebGL shader compiles (`GPUTask: 3.4–5.0 s`). `B_slow_deliberate` and `D_reverse` measure **warm steady-state scroll hot-path execution**.
- **Scroll automation limit:** Controlled `window.scrollTo({ behavior: 'instant' })` per `rAF` tick gives reproducible velocity and coverage, though it does not replicate physical touch-momentum fling curves on real phones.
