# Phase 8.4 — Git & Worktree Integrity Report

## 1. Starting State (Independently Verified)
- **Branch:** `main`
- **`HEAD`:** `2725714633c1f72139a315c6d4f89353bd735a37`
- **`origin/main` (`git ls-remote`):** `2725714633c1f72139a315c6d4f89353bd735a37`
- **Pre-existing dirty file:** `M src/styles/main.css` (`18 insertions(+), 11 deletions(-)`, SHA-256 `6B7B2DFC3D29C923153C81305F06F973C3671A4C9459146D32E0E54D1F2D067A`)
- **Pre-existing untracked directory:** `?? docs/tool-evaluations/` (preserved untouched — NOT deleted, overwritten, or committed)

## 2. Backup Before Editing
- Dirty working-tree backup saved to scratch: `scratch/p84/main.css.dirty.bak`
- Verified SHA-256 match before any modification: `6B7B2DFC3D29C923153C81305F06F973C3671A4C9459146D32E0E54D1F2D067A`
- **No wholesale `git checkout --` or reset was performed.**

## 3. Hunk-by-Hunk Dirty CSS Classification
| Hunk in `src/styles/main.css` | Diff Summary | Classification | Action Taken |
|---|---|---|---|
| `@keyframes smsa`, `gplt`, `ndg`, `ndgMob` | Added 1 blank line after `{` | Harmless formatter whitespace | **Preserved** |
| `#spread .spread-grid.ndg > ...`, `#hall > *` | Removed spaces around `>` combinator | Harmless formatter whitespace | **Preserved** |
| `.smk` | `left: 48%; top: 24.5%` → `45.6%; 22.4%` | Stale pre-Phase 8.2 editor revert | **Targeted restore** to `left: 48%; top: 24.5%` |
| `.smk .smr` | Restored `filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.58))` and `filter 0.35s ease` | **CRITICAL Chromium regression** (flattens `preserve-3d`) | **Removed `filter`** |
| `.smk .smf` | Removed `box-shadow: 0 3px 8px rgba(0, 0, 0, 0.58)` | Regression removing safe face shadow | **Restored `box-shadow`** |
| `.smk:hover .smr` | Restored `filter: drop-shadow(-4px 6px 6px rgba(0, 0, 0, 0.55))` | **CRITICAL Chromium regression** (flattens `preserve-3d` on hover/flip) | **Removed `filter`** |

## 4. Runtime Proof of Regression
- **Dirty build (`p84-smk-dirty-back.png`):** Clicking `#phoneSticker` rotated `.smr` to `matrix3d(-1.84, ...)`, yet Chromium **still displayed the enlarged mirrored red smiley front face (`.f1`)** instead of `.b2` (`NO PHONES / CINDER HALL / 20/21 AUG`).
- **Fixed build (`p84-smk-fixed-back.png`):** Restoring shadow onto `.smf` and removing `filter` from `.smr` restores true `preserve-3d` backface culling (`p84_sticker_regression_strip.jpg`).
