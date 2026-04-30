# TopNav Specification

## Overview
- **Target file:** `src/components/TopNav.tsx`
- **Interaction model:** scroll-driven (header transforms after threshold)

## DOM Structure
- `<nav>` (desktop, hidden < lg) wraps two rows:
  - Row 1: top info bar (phone, email, gas-price ticker, period)
  - Row 2: logo + nav links + language switcher + hamburger
- `<nav>` (mobile, lg:hidden) shows compact: logo + EN flag + hamburger only

## Computed Styles

### Container (desktop, scroll < 80px — over hero)
- position: absolute (effectively fixed in our impl); top:0
- z-index: 4 (>= 40 in our impl)
- background: transparent
- color: white/95

### Container (desktop, scroll >= 80px — sticky white)
- position: fixed; top:0
- background: rgb(255,255,255)
- box-shadow: ~0 2px 12px rgba(0,0,0,0.08)
- transition: ~300ms

### Logo
- light-logo.svg when over hero (white SVG)
- logo-dark.svg when scrolled (colored SVG)

### Nav links
- fontSize: 14px
- fontWeight: 500
- textTransform: uppercase
- letterSpacing: ~0.04em
- gap: ~28px between items

### Language switcher
- US flag image (22x14) + "EN" text
- separated from nav links by left border `border-white/15`

## States & Behaviors

### Scroll-triggered floating mode
- **Trigger:** window.scrollY > 80
- **State A (over hero):** background transparent, top info bar visible (max-h-16 opacity-100), white logo
- **State B (scrolled):** background white, top info bar collapsed (max-h-0 opacity-0), dark logo, dark nav links
- **Transition:** transition-all duration-300

### Hover states
- Nav links: color from white/95 → #8cc74d (when over hero); from #212121 → #007236 (when scrolled)

## Per-State Content
- Top bar items: phone "+855(0)23-232323", mail "info@cngc-kh.com", price ticker (Industrial 0.7936 USD/Nm3 +3.20%, Commercial 0.9500 0%, Residential 0.9500 0%, Phnom Penh 04-2026)
- Nav: Who we are / What we do / Contact us / Work with us / Payment

## Assets
- /assets/logo/light-logo.svg
- /assets/logo/logo-dark.svg
- /assets/img/flags/us.png

## Responsive Behavior
- **Desktop (≥1024px):** full nav with info bar
- **Tablet (<1024px):** mobile nav (compact)
- **Mobile (<768px):** mobile nav (compact)
- **Breakpoint:** lg (1024px)
