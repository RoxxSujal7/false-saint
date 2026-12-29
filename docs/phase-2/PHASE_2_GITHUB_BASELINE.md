# Phase 2 — GitHub Baseline & Milestone Commit Log

- **Repository:** https://github.com/RoxxSujal7/false-saint
- **Default / Active Branch:** `main` (tracking `origin/main`)
- **Author Identity (local):** `roxxsujal7 <sujalsah9@gmail.com>`
- **Force-push / History Rewrites:** None

## Pre-Phase 2 Baseline (Verified)

| Commit | Message | Purpose |
|---|---|---|
| `a024fe8cb0122ecaa563ca63db06836d269a67c7` | `chore: add .gitignore and import baseline False Saint project` | Preserved all 57 baseline files (`.gitignore` with `!.env.example`, source, assets, prior docs). Excluded `node_modules/`, `dist/`, `.env*`, logs, `.playwright-mcp/`. |
| `97ca9b77ded9ac517f3fe1878cbd36cd90f6103c` | `docs(phase-1): add forensic audit reports and browser screenshots` | Preserved all 12 Phase 1 reports, combined report, and 29 reference/local screenshots. |

## Phase 2 Implementation Commits

| Milestone | Commit | Message | Issues Covered | Remote Verified |
|---|---|---|---|---|
| 1 — Motion, cursor & gate | `868daab869e855ebc0e66ea37f33492f81045f1f` | `fix(motion): correct sticky reveal progress, cursor, and gate transition` | `FS-003`, `FS-005`, `FS-014`, `FS-018` | Yes (`origin/main`) |
| 2 — Hero stacking & Hold removal | `f48b06b62963cc524b0b6580fe20034564bc883e` | `fix(responsive): remove unrequested hero control and fix mobile stacking` | `FS-006`, `FS-007` | Yes (`origin/main`) |
| 3 — Audio & 60Hz DOM split | `d80af5e32938c3fdc052fb65d07731f7cf0e3316` | `fix(audio): correct analyser state, lookahead scheduler, and DOM updates` | `FS-009`, `FS-010`, `FS-011` | Yes (`origin/main`) |
| 4 — WebGL lifecycle & culling | `83a9796d24aeb6c7b3006b3d4610f804500cfd90` | `fix(webgl): dispose scene resources and pause offscreen rendering` | `FS-012`, `FS-013`, partial `FS-020` | Yes (`origin/main`) |
| 5 — CSS hygiene & hover gating | `f8941be75f4b1c630cbf43d242fce693c90f8db1` | `fix(css): gate hover states, clean tokens, and lock gate scrollbar` | `FS-020`, `FS-021`, `FS-023` | Yes (`origin/main`) |
| 5b — Mobile wordmark framing fix | `4053b0a1eebb8d4a5e4d565b8f67d0621854921f` | `fix(responsive): position mobile hero wordmark above Saint crown` | `FS-007` follow-up | Yes (`origin/main`) |

*Note: Phase 2 documentation commit will be appended and pushed on `main` right after report generation.*

## `.gitignore` & Secret Hygiene
- `.gitignore` excludes `node_modules/`, `dist/`, `dist-ssr/`, `.env`, `.env.*`, logs, OS/editor files, and `.playwright-mcp/`.
- Includes `!.env.example` so safe environment templates can be tracked.
- Pre-baseline secret scan across 40 text files: `0` secret hits, `0` `.env`/credential/key files.
