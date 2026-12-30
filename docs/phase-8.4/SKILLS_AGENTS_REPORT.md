# Phase 8.4 — Skills & Custom Agents Report

Honest distinction between **mounted in session `<skills>`**, **direct disk read** (installed on disk under `C:\Users\sujal\.gemini\config\skills\` or built-in, not mounted due to budget/reload), and **not invoked**.

| Exact Name | Verified on Disk? | Mounted in Active `<skills>`? | Read Directly? | Genuinely Applied? | Concrete Contribution |
|---|---|---|---|---|---|
| `agy-customizations` | Yes (built-in) | Yes | Checked | Yes | Skill discovery path verification (`~/.gemini/config/skills/`) |
| `skill-scout` | Yes | Yes | Yes | Yes | External skill vetting discipline |
| `browser-qa` | Yes | Yes | Yes | Yes | Live vs local Playwright inspection, 9-viewport matrix, console/network/a11y/interaction QA |
| `verification-loop` | Yes | Yes | Yes | Yes | `tsc --noEmit`, `npm run build`, Playwright post-edit verification, diff review |
| `3d-website-builder` | Yes (`13` files) | No (needs reload / excluded) | Yes (`SKILL.md`, `craft.md`, `models.md`, `assets/stage.js`) | Yes (direct read) | Lighting rig, short-range rim light, tablet/mobile framing, rejected `createStage()` |
| `walk-in` | Yes (`11` files) | No (needs reload / excluded) | Yes (`SKILL.md`) | Yes (conceptual) | Continuous forward/reverse pose blend (`heroLift * (1 - easedShift)`); video engine rejected |
| `motionsites-web-builder` | Yes (`41` files) | No (needs reload / excluded) | Yes (`SKILL.md`, `craft.md`, `review.md`, `techniques/INDEX.md`, `3d-and-webgl.md`, `scroll.md`) | Yes (direct read) | Screenshot rubric, Hero atmospheric glow layering, scroll parallax conventions |
| `cinematic-scroll-websites` | Yes (`15` files) | No (excluded by budget) | Yes (`SKILL.md`, `references/craft.md`) | Yes (direct read) | Single-source reversible scroll mapping (`--pp`, `--tpy`, `--stage-dk`); `scrub.js` rejected |
| `replica-diff` | Yes | No (excluded by budget) | Yes (`SKILL.md`) | Yes (conceptual + OpenCV/skimage) | SSIM/MAE/PixSim/ColorHist/Canny edge & bbox comparison methodology |
| `review-animations` | Yes | No (not in `<skills>`) | Yes (`SKILL.md`) | Yes (direct read) | Evaluated `preserve-3d`, GPU-only transforms, `reduced-motion`, hover gating |
| `improve-animations` | Yes | No (excluded by budget) | Yes (`SKILL.md`) | Read-only audit | Informed prioritization of concrete telemetry mismatches (`#spread --pp`, `#ttPanel --tpy`, `#stageTitle`) |
| `ponytail` | Yes | No (excluded by budget) | Yes (`SKILL.md`) | Yes (direct read) | Minimal diffs, skipped unnecessary `stage.js` helper copy / new deps / new canvases |
| `gravitas` | Yes | No (excluded by budget) | Yes (`SKILL.md`) | Yes (direct read) | Evidence-first honesty, backed up dirty CSS before editing, verified runtime claims |
| `git-workflow` | Yes | No (excluded by budget) | Yes (`SKILL.md`) | Yes (direct read) | Safe branch/remote checks, dirty file preservation, Conventional Commits |

## Custom Agents
No custom subagents were spawned during Phase 8.4 — the primary agent executed all read-only forensic scripts, Playwright captures, targeted edits, and verification directly (`delegation: none` — single owner kept file edits and state coherent). Therefore **no** `@agency-*` subagent invocation is claimed.
