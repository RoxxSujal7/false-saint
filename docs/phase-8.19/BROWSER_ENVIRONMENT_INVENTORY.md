# Phase 8.19 — Browser Environment Inventory

- **Playwright Version:** `1.63.0`
- **System Binaries:** Chrome (`C:\Program Files\Google\Chrome\Application\chrome.exe`: `True`), Firefox (`Program Files`: `False`), Edge (`False`).
- **Playwright Cache (`%LOCALAPPDATA%\ms-playwright`):** `chromium-1200..1260`, `firefox-1497`, `firefox-1543`, `webkit-2227`.

| Engine | Status | Version | WebGL2 | Renderer | Notes |
|---|---|---|---|---|---|
| **System Chrome** | **`TESTED`** | `159.0.8154.113` | `True` | `ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001636) Direct3D11 vs_5_0 ps_5_0, D3D11)` | Primary headed baseline |
| **Playwright Chromium** | **`TESTED` (probe)** | `153.0.8010.12` | `True` | `ANGLE (Google, Vulkan 1.3.0 SwiftShader)` | Software fallback verified |
| **Firefox (Playwright)** | **`TESTED`** | `155.0` | `True` | `ANGLE (AMD, Radeon R9 200 Series Direct3D11 vs_5_0 ps_5_0), or similar` | Headed & headless both passed |
| **WebKit (Playwright)** | **`UNAVAILABLE`** | `None` | `False` | `None` | Playwright `1.63.0` requires `webkit-2359\Playwright.exe` (absent); pre-installed `webkit-2227` hung >60s on protocol launch. No new browser packages installed per phase constraints. |

**Honest Coverage Disclosure:** Two of three major rendering engines (**Blink/Chromium 159** and **Gecko/Firefox 155**) received full Live-vs-Local application verification. **WebKit** could NOT be launched with Playwright `1.63.0` and is explicitly marked **`UNAVAILABLE`** (zero fabricated results).
