# Cursor Scroll Behaviour Report (`3W-08`)

- **File modified:** `src/main.ts`
- **Root Cause:** Previously, `scroll` either didn't re-hit-test the element under the stationary cursor or blindly called `clearCursorState()` without calling `applyCursorPos()`.

## 1. Fix Applied

Extracted `syncCursorFromTarget(target: Element | null)` shared by both `pointermove` and a passive `scroll` listener:
- `onCursorScroll` queries `document.elementFromPoint(curX, curY)`.
- If the element now under the stationary pointer **is** a `[data-cur]` control, the pill accurately reflects its label; if it is **not** (e.g., empty space, `#spread`, `#hall`), `.big` and text are cleared immediately and `applyCursorPos()` re-centers the dot.
- Properly cleaned up via `window.removeEventListener('scroll', onCursorScroll)` in `pagehide`.

## 2. Verification Results

| Scenario | Before Fix | After Fix |
|---|---|---|
| Hover `OKONEK` | `"Play"` (`big: true`) | `"Play"` (`big: true`) |
| Scroll to empty `#spread` background | `"Play"` *(stuck!)* | **`""` (`big: false`)** |
| Real `mouse.wheel(0, 1200)` while another `[data-cur]` control remains under pointer | `"Play"` | `"Play"` *(accurate hit-test)* |
| `mouseleave` / `blur` | Cleared | Cleared |

- **Status:** **`FIXED` (verified across empty-target scroll & live hit-test preservation).**
