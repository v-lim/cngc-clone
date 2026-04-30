# HeroSection Specification

## Overview
- **Target file:** `src/components/HeroSection.tsx`
- **Interaction model:** time-driven (carousel auto-rotates) + click-driven (prev/next)

## DOM Structure
- `<section>` min-h-screen with overflow-hidden
  - Background `<Image>` (1.jpg) absolutely positioned, fills section
  - Overlay `<div>` with green gradient (cngc-hero-overlay class)
  - Decorative dot pattern `<Image>` (dot-w.svg) positioned center-ish
  - Content grid (12-col): left = subtitle + title + CTA, right = card carousel

## Computed Styles (exact from getComputedStyle)

### Subtitle ("Cambodian Natural Gas")
- fontSize: 16px
- fontWeight: 400
- color: rgb(140, 199, 77) (light green #8cc74d)
- textTransform: capitalize
- marginBottom: 8px

### Title ("TRUSTED NATURAL GAS SUPPLIER IN CAMBODIA")
- fontSize: 32px
- fontWeight: 500
- color: rgba(255, 255, 255, 0.9)
- textTransform: uppercase
- lineHeight: normal
- padding: 0 0 0 24px (left padding via wrapper)
- whiteSpace: pre-line (preserves \n line breaks)

### Vertical line (::before-style)
- width: 3px
- height: matches title height (~114px)
- position: absolute; top: 0; left: 0
- background: rgb(140, 199, 77) (light green)

### CTA button ("Explore More")
- fontSize: 16px
- fontWeight: 400
- color: rgba(255, 255, 255, 0.9)
- background: rgba(0, 114, 54, 0.3)
- border: 1px solid rgb(241, 242, 242)
- borderRadius: 24px
- padding: 12px 24px
- height: 45px

### Hero overlay
- background: linear-gradient(89.86deg, rgb(0,114,54) 16%, rgba(69,181,73,0.9) 70%, rgba(69,181,73,0.6) 90%)
- opacity: 0.85
- position: absolute; covers section

### Carousel cards
- aspect-ratio ~3:4
- borderRadius: ~16px (rounded-2xl)
- shadow: 0 10px 30px rgba(0,0,0,0.25)
- inner gradient bottom black-to-transparent for label
- card title h3: white, ~16px, semibold, uppercase

## States & Behaviors

### Auto-rotate carousel
- **Trigger:** setInterval 5000ms
- **State change:** active card index increments % length
- **Transition:** translateX with `transition-transform duration-700 ease-out`

### Click-to-navigate
- Prev/next buttons cycle active index
- Buttons: w-10 h-10, rounded-full, bg-white/95, text-#007236

### Progress bar
- Width = (active+1)/total * 100%, transition-all duration-500

## Assets
- /assets/img/sections/home/1.jpg — hero bg
- /assets/svg/bg/dot-w.svg — decorative dots
- /assets/img/sections/home/4.jpg — card "Guaranteed Natural Gas Supply"
- /assets/img/sections/home/free-consult.jpg — card "Free Consultation"
- /assets/img/sections/home/design.jpg — card "Professional Design & Planning"
- /assets/img/sections/home/ma.jpg — card "Routine Inspection & Maintenance"

## Text Content (verbatim)
- Subtitle: "Cambodian Natural Gas"
- Title: "TRUSTED\nNATURAL GAS SUPPLIER\nIN CAMBODIA"
- CTA: "Explore More"
- Card titles (uppercase): "GUARANTEED NATURAL GAS SUPPLY" / "FREE CONSULTATION" / "PROFESSIONAL DESIGN & PLANNING" / "ROUTINE INSPECTION & MAINTENANCE"

## Responsive Behavior
- **Desktop (≥1024px):** 5-col text + 7-col carousel (side-by-side)
- **Tablet (<1024px):** stacked, text on top, carousel below
- **Mobile (<768px):** single column, smaller card width
- **Breakpoint:** lg (1024px)
