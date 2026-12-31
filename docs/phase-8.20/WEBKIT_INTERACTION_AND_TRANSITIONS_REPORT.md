# Phase 8.20 — WebKit `26.6` Interactions, Boundaries & Short-Height Report

## Interactions (`10/10` PASS)
- Gate click/silence: PASS
- Sound toggle (`#snd`): `aria-pressed="true"`
- Menu open / Escape close: `open=True`, `closed=True`, focus restored to `#mnb`
- Lineup preview: `active=True`, `rowOn=True`
- Timetable day tab: `aria-selected="true"`
- Spread mobile strip: `disp=flex`, `sw=1523`, `cw=390`, `before=0 → after=301`
- `.smk` 3D flip: `aria-pressed="true"`, `flip=True`
- FAQ accordion: `aria-expanded="true"`
- Reverse scroll to Hero: `scrollY=0`
- `prefers-reduced-motion`: `{'spOp': '1', 'luOp': '1', 'footPos': 'relative', 'footVis': 'visible'}` (PASS)

## Mobile Orientation Transition (`390×844 → 844×390 → 390×844`)
- Landscape: `{'ov': False, 'hwmDir': 'row', 'strip': 'contents'}`
- Return Portrait: `{'ov': False, 'hwmDir': 'column', 'strip': 'flex'}`

## Exact Breakpoint Boundaries (`scrollY = 0` isolated)
| Viewport | Ov | hwmDir | spStrip | tt cols | tix cols | creedH |
|---|---:|---|---|---|---|---:|
| `760x1024` | `False` | `column` | `flex` | `728px` | `512px` | `1740.8px` |
| `761x1024` | `False` | `column` | `contents` | `362.5px 362.5px` | `358.5px 358.5px` | `2457.6px` |
| `820x1024` | `False` | `column` | `contents` | `392px 392px` | `388px 388px` | `2457.6px` |
| `821x1024` | `False` | `row` | `contents` | `392.5px 392.5px` | `388.5px 388.5px` | `2457.6px` |
| `1023x768` | `False` | `row` | `contents` | `492.109375px 492.109375px` | `489.5px 489.5px` | `1843.2px` |
| `1024x768` | `False` | `row` | `contents` | `492.59375px 492.59375px` | `316.390625px 316.390625px 316.390625px` | `1843.2px` |

## Short-Height Resilience (`scrollY = 0` isolated)
- `761×620`: `ov=False`, `clrTop=+4px`, `clrBot=+18.8px`, `stageH=2170px`, `footH=620px`.
- `1024×600`: `ov=False`, `clrTop=+154.4px`, `clrBot=+156.7px`, `stageH=2100px`, `footH=638px`.
