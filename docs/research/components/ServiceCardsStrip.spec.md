# ServiceCardsStrip Specification

## Overview
- **Target file:** `src/components/ServiceCardsStrip.tsx`
- **Interaction model:** static (no interactivity beyond hover)

## DOM Structure
- `<section>` full-width strip ~192px tall
- Inside: relative wrapper that holds:
  - Banner (gradient bg) — full-width at y=32, height=160
  - Left half: "MORE / SAFETY / ENERGY EFFICIENCY"
  - Right half: 4 cards, 192×192 each, overflowing 32px above the banner top

## Computed Styles

### Banner gradient
- background: `linear-gradient(90deg, rgba(38,169,101,0.95) 0%, rgba(92,170,61,0.75) 35%, rgba(0,114,54,0.83) 100%)`
- height: 160px
- width: 100% (1409px on 1440 viewport)

### "More" h1
- fontSize: 64px (sm:text-6xl, md:text-7xl up to ~72px)
- fontWeight: 500
- color: rgb(14, 19, 75) (#0E134B navy)
- textTransform: uppercase
- lineHeight: normal

### "SAFETY" / "ENERGY EFFICIENCY" labels
- fontSize: ~18-28px (responsive)
- fontWeight: 500
- color: #212121
- textTransform: uppercase

### Cards (192×192)
- size: 192px × 192px (lg breakpoint)
- padding: 12px (~p-3)
- display: flex column, items-center, justify-content-center, text-center
- icon size: ~56-64px, white via `brightness-0 invert`
- title h3: ~15px, white, semibold, uppercase, whitespace-pre-line

### Card backgrounds (exact)
- Cyan (Natural Gas Supply): linear-gradient(rgb(54,228,228) 0%, rgb(1,88,138) 100%)
- Green (Free Consultation): linear-gradient(rgb(136,217,49) 0%, rgb(0,122,59) 100%)
- Blue (Design & Planning): linear-gradient(rgb(0,173,239) 0%, rgb(41,48,118) 100%)
- Navy (Inspection & Maintenance): solid rgb(16, 21, 75) — NO gradient

### Card overflow
- Cards top edge sits 32px ABOVE banner top
- Cards bottom aligns with banner bottom

## States & Behaviors
- N/A (static)
- Hover: cards may have subtle hover effect (not explicitly extracted)

## Assets
- /hand-waterdrop.0ab610c0ad986e40.svg
- /user-chat.30cbd8d21c15e6d7.svg
- /design.3abacae2d689cce1.svg
- /gear-setting.c865a496073de984.svg

## Text Content (verbatim)
- "MORE"
- "SAFETY"
- "ENERGY EFFICIENCY"
- Card titles: "NATURAL GAS\nSUPPLY", "FREE\nCONSULTATION", "DESIGN &\nPLANNING", "INSPECTION &\nMAINTENANCE"

## Responsive Behavior
- **Desktop (≥1024px):** 192×192 cards, MORE banner left + cards right (12-col grid: 7+5)
- **Tablet:** smaller cards, banner adjusts
- **Mobile:** cards shrink to 88×140 or stack
- **Breakpoint:** lg (1024px)
