# Phase 8.1 — Skills & Custom Agents Report

Reported strictly from actual tool invocations in this session — zero fabricated runs.

## Skills Applied (Read & Followed)
| Exact Skill Identifier | Status | How Applied in Phase 8.1 |
|---|---|---|
| `/browser-qa` | Applied | Live Playwright inspection of `https://falsesaint.space/` & `http://localhost:5173/`, `no-preference` + `reduced-motion` runs, 9-viewport matrix, visual QA catching `#foot` bleed & `82svh` header overlap |
| `/replica-diff` | Applied (supplementary) | Computed `y=48` Hero comparison metrics (`PixSim 87.30%`, `SSIM 42.63%`, `ColorHist 78.39%`) via `make_p81_comparisons.py`; explicitly kept separate from visual likeness score |
| `/ponytail` | Applied | Zero new deps (no GSAP/Lenis); surgical native CSS + `IntersectionObserver` + `sticky` edits in only 2 source files (`src/styles/main.css`, `src/main.ts`) |
| `/gravitas` | Applied | Evidence-first verification; re-captured blank SwiftShader frames instead of trusting them; honest split reporting (`27/27` core vs `27/32` strict all-item coverage); honestly downgraded to `PARTIALLY COMPLETE` |
| `/production-audit` | Applied | Bundle/type-check/build, `0` console errors, `0` broken images, `pagehide` cleanup, reduced-motion checks, honest missing-tool flags (`lighthouse`, `axe-core`) |
| `/git-workflow` | Applied | Branch/HEAD/remote verification, Conventional Commits separating code and docs, `git diff --check`, push + `git ls-remote` verification |

## Skills Explicitly NOT Run / Not Installed / Not Applicable
- `/gsap-core`, `/gsap-scrolltrigger`, `/gsap-timeline`, `/gsap-performance`: **Not applicable** — neither the live site nor local repo uses GSAP; avoided adding unnecessary dependency.
- `/empirical-validation`: **Not installed** in the current skills directory.
- `/find-animation-opportunities`, `/improve-animations`, `/review-animations`, `/animate`, `/impeccable`, `/frontend-design-toolkit`, `/replica-recon`, `/e2e-testing`, `/ai-regression-testing`, `/verification-loop`: Not re-read separately in this resumed execution window (work followed the live forensic extraction & Playwright QA executed in Phase 8.1).

## Custom Agents
- **No additional subagents were spawned in the Phase 8.1 completion window.** The primary agent executed Playwright verification, visual QA, CSS/TS refinement, build validation, comparison metric generation, documentation, and Git synchronization directly to keep edits single-owner and deterministic.
- Earlier conversation subagents (`Live Reference Browser Auditor`, `Phase 4 Silent Failure Auditor`, `Phase 4 Code Reviewer`, `Local Preview Verifier`) belong to prior phases and are **not** claimed as Phase 8.1 runs.
