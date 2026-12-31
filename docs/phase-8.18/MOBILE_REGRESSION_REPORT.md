# Phase 8.18 — Mobile Regression Report (3 Controls)

Zero mobile rules modified (`@media (max-width: 760px)` completely untouched).

| Viewport | Ov | strip disp | strip SW/CW | luSingle | luMetaSameRow | spreadH | hands crop | tixCols | faqCols |
|---|---:|---|---|---:|---:|---:|---|---:|---:|
| `430x932` | `False` | `flex` | `1671/430` | `True` | `True` | `1343.9` | `50% 42%` | `1` | `1` |
| `390x844` | `False` | `flex` | `1523/390` | `True` | `True` | `1283.9` | `50% 42%` | `1` | `1` |
| `360x800` | `False` | `flex` | `1412/360` | `True` | `True` | `1242.2` | `50% 42%` | `1` | `1` |

- Protected P8.17 mobile horizontal Spread strip (`display: flex`, `sw=1523@390`, `spreadH=1283.9px`, `hands crop=50% 42%`) and Lineup meta row (`luSingle=True`, `luMetaSameRow=True`) verified intact on `430`, `390`, and `360px`.
