# Design Tokens — cngc-kh.com

## Brand colors

| Token              | Value                | Usage                                              |
|--------------------|----------------------|----------------------------------------------------|
| `--cngc-green`     | `#007236` rgb(0,114,54)  | Primary brand (theme-color, headings, CTAs, accents) |
| `--cngc-green-light` | `rgb(140, 199, 77)` (~`#8CC74D`) | Hero subtitle "Cambodian Natural Gas" |
| `--cngc-navy`      | `rgb(14, 19, 75)` (~`#0E134B`) | "MORE" oversized text in planning section |
| `--cngc-text-primary` | `rgb(33, 33, 33)` (~`#212121`) | Body headings (SAFETY, ENERGY EFFICIENCY) |
| `--cngc-text-muted` | `rgb(108, 117, 125)` (PrimeNG muted) | Body paragraphs |
| `--cngc-bg-light`  | `#F5F7FA` ish        | About brief / timeline section background |
| `--cngc-footer-dark` | `#3F3F3F` ish      | Footer top social bar |
| `--cngc-card-cyan` | `linear-gradient` from `#3FBFC0` → `#3FBFA0` | Natural Gas Supply card |
| `--cngc-card-green`| `linear-gradient` from `#67C68A` → `#3FAF5C` | Free Consultation card |
| `--cngc-card-blue` | `linear-gradient` from `#3F90C8` → `#2D6CB0` | Design & Planning card |
| `--cngc-card-navy` | `linear-gradient` from `#28304F` → `#0E134B` | Inspection & Maintenance card |

## Typography

- Family: `Roboto, "sans-serif", adobe-fangsong-std, Battambang, "Helvetica Neue", "Segoe UI", Arial, sans-serif`
- Hero title (TRUSTED NATURAL GAS SUPPLIER IN CAMBODIA): `32px / weight 500 / uppercase / line-height normal / color rgba(255,255,255,0.9)`
- Hero subtitle (Cambodian Natural Gas): `16px / weight 400 / capitalize / color rgb(140,199,77)`
- Section h2 (CONSTRUCTION PLANNING / Our Services / DEVELOPMENT): `32px / weight 500 / color #007236` (or #212121 for non-accent like SAFETY)
- "MORE" oversized banner text: `64px / weight 500 / color rgb(14,19,75)`
- Card label h6: `~16-18px / weight 500-600 / uppercase / color white`
- Body: `16px / 400 / color #6c757d ish`

## Spacing scale (PrimeFlex defaults — `mb-5` = 2rem etc.)

- 0.25rem / 0.5rem / 0.75rem / 1rem / 1.5rem / 2rem / 3rem / 5rem

## Radius

- Buttons (Explore More): `10px`
- Cards (hero carousel): `~16px`
- Year circles (timeline): `50%` (full circle)
- Sitemap pill button: `~24px`

## Borders

- Hero "Explore More" button: `1px solid rgb(241, 242, 242)`
- Year circles (timeline): `4px solid #007236`

## Shadows

- Sticky white nav: `0 4px 8px rgba(0,0,0,0.05)` (estimated)
- Year circle images: subtle drop shadow

## Buttons

- Hero "Explore More": bg `rgba(0,114,54,0.3)` / text `rgba(255,255,255,0.9)` / border `1px solid #f1f2f2` / radius `10px` / padding `~10.5px 17.5px`
- Carousel arrows: white circle / green icon / subtle shadow
- Scroll-to-top: white circle / green arrow up
- Chat button: green circle / white icon / subtle pulse

## Floating widgets

- Chat: `position: fixed; bottom: ~24px; right: ~24px; z-index: top` — green circle ~52px with chat-bubble icon
- Scroll-to-top: same row, slightly above chat — white circle with green up-arrow
