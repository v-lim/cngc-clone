# Page Topology — cngc-kh.com

URL: https://www.cngc-kh.com/en/home
Title: Cambodian Natural Gas Corp., LTD.
Framework: Angular 13.3.12 + PrimeNG (lara-light-indigo theme)
Theme color: #007236 (CNGC green)
Total scroll height: ~2855px @ 1440 viewport

## Sections (top → bottom)

| # | Y range  | Element                | Purpose                                                 |
|---|----------|------------------------|---------------------------------------------------------|
| 0 | 0–113    | top-bar (nav)          | Phone, email, gas-price ticker, language, logo + menu  |
| 1 | 0–749    | hero section (100vh)   | "TRUSTED NATURAL GAS SUPPLIER IN CAMBODIA" + carousel of 4 service cards |
| 2 | 781–861  | about brief            | "Cambodian Natural Gas Corp., Ltd. (CNGC) was…" intro paragraph |
| 3 | 877–1405 | construction planning  | Horizontal scroll-pinned panel: "MORE / SAFETY / ENERGY EFFICIENCY" + 4 colored gradient feature cards (Natural Gas Supply, Free Consultation, Design & Planning, Inspection & Maintenance) |
| 4 | 1389–1789| services section       | "DRIVE INNOVATION WITH Our Services" heading + body content |
| 5 | 1821–1981| service items strip    | Horizontal list of services |
| 6 | 2013–2503| development timeline   | "Our DEVELOPMENT" — 6+ year circles (2015, 2017, 2018, 2020, 2021, 2022, 2024, 2025) on a dashed S-curve, navigable carousel |
| 7 | 2535–2855| footer                 | Dark social-bar + green-gradient brand bar with address/email/phone, sitemap link, copyright "REDFOX" credit |
| - | sticky   | floating widgets       | Chat button + scroll-to-top arrow (bottom right) |

## Layout

- Single scroll container, body-level scroll
- Top nav uses `position: absolute; top:0` over hero (transparent on hero), then converts to `position: fixed` white sticky header on scroll
- Sections separated by `mb-5` (PrimeFlex spacing utility)
- Hero is `min-h-screen` (100vh)
- Construction planning is a horizontal scroll-pinned panel (slides feature cards from right)

## Z-index layers

- Floating chat / scroll-to-top: highest (above all)
- Sticky top nav: z-4
- Hero overlay/dot pattern: z-1 over background images
- Backgrounds: z-0
