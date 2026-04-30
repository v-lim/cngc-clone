# SiteFooter Specification

## Overview
- **Target file:** `src/components/SiteFooter.tsx`
- **Interaction model:** static (links + social hover)

## DOM Structure
Two horizontal bars stacked:
1. Top dark bar (`bg-[#3f3f3f]`): quick links left + "FOLLOW US:" + social icons right
2. Main green-gradient bar: brand logo + address/phone/email + center "Trusted Natural Gas Supplier" badge + Sitemap pill (right)
3. Bottom row: copyright (left) + "Site by : REDFOX" (right)

## Computed Styles

### Top dark bar
- background: rgb(63, 63, 63) (#3f3f3f)
- padding: ~16px 48px
- text size: 13-14px
- color: rgba(255,255,255,0.85)
- "Follow us :" label: rgba(255,255,255,0.65), uppercase, tracking-wider
- Quick link separators: green dot bullet `•` (#007236)
- Active link "Contact us": white
- Inactive links "Brochure", "Our projects": white/55

### Social icons
- size: 18px
- color: white/85, hover white
- gap: ~14px

### Main green bar
- background: cngc-footer-gradient (linear from #007236 → #00a04e → #00b85a)
- padding: ~40px 48px
- decorative wave overlay: ma.svg @ 25% opacity

### Brand block (left)
- footer-logo-w.svg (white) at 56-64px height
- address row with map pin icon
- phone row with phone icon
- email row with mail icon
- 14px text, white/95
- gap: 12px between rows

### "Trusted Natural Gas Supplier" badge (center)
- logo-footer.svg (with text + leaf logo)
- height: 96-112px (h-24 md:h-28)

### Sitemap pill (right)
- bg: rgba(255,255,255,0.1)
- border: 1px solid rgba(255,255,255,0.3)
- borderRadius: 9999px (full pill)
- text: white, 14px, font-medium
- padding: ~8px 28px

### Copyright row
- top border: 1px solid rgba(255,255,255,0.15)
- padding-top: 20px
- font: 12-13px, white/85

## States & Behaviors
- Hover: links underline; social icons full opacity
- Sitemap pill: hover bg → 0.2 alpha

## Assets
- /assets/logo/footer-logo-w.svg
- /assets/logo/logo-footer.svg
- /assets/svg/bg/ma.svg

## Text Content (verbatim)
- "Contact us" "Brochure" "Our projects"
- "FOLLOW US :"
- "One Park Building NI, Floor 8, Street 113, Srah Chak, Daun Penh, Phnom Penh, Cambodia"
- "+855(0)23-232323" / "info@cngc-kh.com"
- "Sitemap"
- "© Copyright 2026 CNGC All Rights Reserved."
- "Site by : REDFOX"

## Responsive Behavior
- **Desktop:** 12-col grid (5+4+3): brand / badge / sitemap
- **Tablet:** stacks badge below brand, sitemap below
- **Mobile:** all stacked
- **Breakpoint:** md (768px)
