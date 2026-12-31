# Phase 8.18 — Baseline & Repository Preflight

- **Project:** False Saint — Underground Techno Festival
- **Workspace:** `C:\Users\sujal\OneDrive\Documents\Craft Anything\falsesaint-space-3\app`
- **Live Reference:** `https://falsesaint.space/`
- **GitHub Remote:** `https://github.com/RoxxSujal7/false-saint` (`main`)
- **Local Preview:** `http://localhost:4173/` (existing `vite preview --port 4173 --strictPort`, daemon `task-4900`)
- **Expected Prompt Baseline:** `88717f4a9069812a5b1bce65bced785aeea81a76`
- **Actual Verified Starting `HEAD == origin/main`:** `271769d2304871444593d5a459b827f1dd78cd3c`
  - **Transparent Delta Disclosure:** Commit `271769d` is a direct child of `88717f4` and ONLY added the user-requested `docs/PHASE_8_14_TO_8_17_COMBINED_REPORT.md` (zero production source changes relative to `88717f4`). Proceeding transparently from `271769d`.
- **Pre-existing Untracked Files Preserved Untouched:** `docs/tool-evaluations/`, `docs/phase-8.4/comparisons/{dense,responsive,video_live,video_local}/`, `docs/phase-8.4/comparisons/p84-smk-*.png`.
- **Protected Baselines (Strictly Separate):**
  - Desktop (`1916×1046@1x`): **`95.49%`**
  - Mobile (`390×844@2x`, emulated Chrome): **`94.84%`**
  - Motion (`SC-01..SC-48`): **`97.85%`**
  - Three.js: `0.172.0` (unchanged)
  - Scope: Phase 8.18 ONLY. No Phase 9 started.
