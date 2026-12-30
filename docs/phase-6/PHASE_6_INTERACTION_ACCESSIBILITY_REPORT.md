# Phase 6 — Interaction & Accessibility Report

## Fixes Applied (`src/main.ts`, `src/styles/main.css`)
- Added keyboard focus entry (`menu.querySelector('.menu-nav a')?.focus({ preventScroll: true })`) when opening `#menu`.
- Added focus restoration back to `#mnb` when closing `#menu` via `Escape` or toggle button while focus is inside the overlay.
- Tuned `#menu` CSS opacity transition (`0.08s` open, `0.14s` close, instant `visibility: visible`) so visual visibility stays tightly synchronized with `aria-hidden` and `inert`.

## Verified Interaction & A11y Matrix (Playwright)
| Feature | Assertions Checked | Result |
|---|---|---|
| **Full-Screen Menu (`#menu`)** | Open/close, `aria-expanded`, `aria-hidden`, `inert`, hover preview swap (`ph_booth2-46e7a9.webp`), `Escape` close, focus enters `"Lineup"`, closes restoring `"mnb"` | **PASS** |
| **FAQ Accordion (`#faq`)** | `6` items, `aria-expanded` `false → true → false`, `.open` class toggle | **PASS** |
| **Tickets Form (`#notifyForm`)** | Invalid email shows `"Enter a valid email address."` + `.err`; valid email displays honest concept note `"Format verified. This is a concept recreation — no email was sent or stored."` | **PASS** |
| **Timetable (`#nights2`)** | Friday → Saturday switch (`aria-selected="true"`, `Room 31` rendered) → back to Friday | **PASS** |
| **Cinder Hall (`#hall`)** | All `4` accessible `.htag` buttons (`nave`, `crypt`, `courtyard`, `entrance`) & `4` timeline years (`1884`, `1974`, `1994`, `NOW`) preserved | **PASS** |
| **Audio & Docked Player** | Sound toggle (`"Sound on"`), clicking first artist opens `#plr` for `"Odile Varga"`, close button dismisses `#plr` | **PASS** |
| **Reduced Motion** | `emulateMedia({ reducedMotion: 'reduce' })` dismisses `#gate` immediately & keeps `#tixSpray` statically rendered | **PASS** |
