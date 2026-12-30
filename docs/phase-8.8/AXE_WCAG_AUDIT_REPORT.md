# Phase 8.8 — axe-core WCAG 2.2 AA Audit Report

**Engine:** `axe-core@4.10.3` via Playwright + Google Chrome `159.0.8154.113` (D3D11) against `http://localhost:4173/`.

## 1. Initial 16-State Baseline (`axe_wcag_report.json`)
- **Critical violations:** **`0`**
- **Console / page / network errors:** `0 / 0 / 0`
- **Reduced motion (`prefers-reduced-motion: reduce`):** PASS (`matches: true`, `scrollBehavior: "auto"`, `#foot position: "relative"`)
- **Keyboard interaction smoke:**
  - Menu `Escape` focus return: **`mnb`** (PASS)
  - Skip link visible on focus: **`true`** (PASS)
  - FAQ accordion toggle `aria-expanded`: **`"true"`** (PASS)
  - Sticker `.smk` keyboard flip `aria-pressed`: **`"true"`** (PASS)

| State | Passes | Violations |
|---|---:|---|
| `gate_open` | `46` | `color-contrast` (serious, `78`) |
| `hero_menu_closed` | `45` | `color-contrast` (serious, `79`) |
| `menu_open` | `46` | `color-contrast` (serious, `78`) |
| `creed` | `44` | `color-contrast` (serious, `55`), `target-size` (serious, `1`) |
| `lineup` | `44` | `color-contrast` (serious, `55`), `target-size` (serious, `1`) |
| `timetable` | `44` | `color-contrast` (serious, `57`), `target-size` (serious, `1`) |
| `turn` | `44` | `color-contrast` (serious, `36`), `target-size` (serious, `1`) |
| `spread` | `44` | `color-contrast` (serious, `21`), `target-size` (serious, `1`) |
| `stage` | `44` | `color-contrast` (serious, `21`), `target-size` (serious, `1`) |
| `hall` | `44` | `color-contrast` (serious, `21`), `target-size` (serious, `1`) |
| `tickets` | `44` | `color-contrast` (serious, `22`), `target-size` (serious, `1`) |
| `faq_closed` | `46` | `color-contrast` (serious, `10`), `target-size` (serious, `3`) |
| `footer` | `46` | `color-contrast` (serious, `10`), `target-size` (serious, `1`) |
| `faq_expanded` | `47` | `color-contrast` (serious, `10`) |
| `sticker_back_face` | `45` | `color-contrast` (serious, `40`) |
| `reduced_motion` | `47` | `color-contrast` (serious, `13`) |

### Findings Breakdown
1. **`target-size` (WCAG 2.5.8, serious — FIXED):** `.brand-mark` inline wrapper height and `.fc-links a` footer links (`22.5px` desktop / `17.4px` mobile vs `24px` minimum).
2. **`label-content-name-mismatch` (WCAG 2.5.3 — FIXED):**
   - `#snd` in `index.html`: `aria-label="Toggle sound"` conflicted with visible `Sound off` / `Sound on` label (flagged by Lighthouse).
   - `10` `.artist-btn` buttons in `src/main.ts`: `aria-label="Play {name}, {room}, {dayShort} {time}"` omitted `BPM` and altered visible token order (flagged by extended `axe-core` post-fix run).
3. **`color-contrast` (WCAG 1.4.3, serious — INTENTIONALLY UNCHANGED):**
   - Most initial nodes (`~68/79`) are **pre-reveal `.rw` scroll tokens** rendered at `#3d3d3d` on `#000000` (`1.93:1`) prior to scroll reveal, transitioning to `#ffffff` (`21:1`) as scrolled into view.
   - Remaining nodes (`#000000` on `#de122c` = `4.22:1`; `#de122c` on `#121212` = `3.77:1`; `#de122c` on `#000000` = `4.09:1`) match the **exact Live reference brand palette** — Live itself fails `color-contrast` on `.gcp` (`4.22:1`, `#000` on `#de122c`). Changing `--red` would violate visual parity.

## 2. Minimal Fixes Applied (Zero Visual Redesign)
1. **`index.html:59`:** Removed conflicting `aria-label="Toggle sound"` on `#snd` (retains `aria-pressed` and exposes visible `Sound off` / `Sound on`).
2. **`src/styles/main.css`:** Added `.brand-mark { display: inline-flex; align-items: center; }` (`132×36px`) and `.fc-links a { display: inline-flex; align-items: center; min-height: 24px; }`.
3. **`src/main.ts:156`:** Removed redundant `btn.setAttribute('aria-label', ...)` on `.artist-btn` so accessible names match exact visible button content (`22:00 ODILE VARGA CRYPT 112 BPM ▶ PLAY`).

## 3. Post-Fix Verification (`axe_after_fixes.json`, `wcag2a/aa/21a/21aa/22aa/best-practice`)
Tested across `hero`, `lineup`, `turn`, `faq_closed`, and `footer` at `1916×1046` + overflow/link-height check at `390×844`:
- **`target-size` violations:** **`[]` (0)** — `.brand-mark` `132×36px`; `.fc-links a` `[24, 24, 24, 24, 24]px` at both `1916×1046` and `390×844`.
- **`label-content-name-mismatch` violations:** **`[]` (0)**.
- **All other non-`color-contrast` violations:** **`[]` (0)**.
- **`#snd` live state (after `#gs` click):** `text: "Sound on"`, `ariaLabel: null`, `ariaPressed: "true"`.
- **`.artist-btn` sample:** `text: "22:00 ODILE VARGA CRYPT 112 BPM ▶ PLAY"`, `ariaLabel: null`, `ariaPressed: "false"`.
- **Console / page / network errors:** `[] / [] / []`.

### Noted Low-Severity Trade-Off
- Combining `#snd` dynamic text (`Sound off` / `Sound on`) with `aria-pressed` can read slightly redundantly in screen readers (e.g., `"Sound on, toggle button, pressed"`). Left intentionally as-is to preserve both the exact visual label swap and `aria-pressed` contract.
