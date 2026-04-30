# DevelopmentTimeline Specification

## Overview
- **Target file:** `src/components/DevelopmentTimeline.tsx`
- **Interaction model:** click-driven (prev/next buttons cycle visible window)

## DOM Structure
- `<section>` with `bg-[#f5f7fa]`
- Heading block: "OUR / DEVELOPMENT" with green vertical line
- Track: SVG dashed S-curve + grid of 3 visible year circles
- Prev/next arrow buttons (green circular)

## Computed Styles

### Heading
- "OUR" — 14-16px, weight 500, color #212121, uppercase
- "DEVELOPMENT" — 32px, weight 500, color #007236
- Left border: 3px solid #007236

### Year circles
- size: 220px (desktop) / 180px (mobile)
- borderRadius: 50%
- ring: 5-6px gradient ring
- box-shadow: 0 8px 28px rgba(0,0,0,0.12)
- alternating ring colors:
  - Even index: blue gradient `linear-gradient(129deg, rgb(1,1,3), rgb(29,117,189), rgb(0,122,66))`
  - Odd index: green gradient `linear-gradient(129deg, rgb(136,217,49), rgb(136,217,49), ...)`

### Year label
- below circle, mt-4
- fontSize: 18-20px
- fontWeight: 600
- color: #212121

### Dashed S-curve (SVG)
- viewBox 1200x320
- path: cubic Bezier S-shape
- stroke: #1a1a1a (dark gray)
- stroke-dasharray: 6 8
- stroke-width: 2
- opacity: 0.55

## States & Behaviors

### Carousel navigation
- **Trigger:** click prev/next arrows
- start index increments/decrements ±1
- visible: 3 cards
- max start: total - 3
- alternating Y offset: even=top, odd=translate-y-12 md:translate-y-16

### Hover states
- Arrow buttons: bg-#007236 → bg-#005a2a
- Disabled state: opacity 0.4

## Assets (timeline images)
- /assets/img/sections/progress/2015.jpg (CNGC logo)
- /assets/img/sections/aboutus/license-of-lng-terminal-3.png (2017)
- /assets/img/sections/aboutus/license-of-transmission-pipeline-3.png (2018)
- /assets/img/sections/progress/2020.jpg
- /assets/img/sections/progress/2021.jpg
- /assets/img/sections/progress/2022.jpg
- /assets/img/sections/progress/2024.png
- /assets/img/sections/progress/2025.png

## Text Content (verbatim)
- "OUR"
- "DEVELOPMENT"
- Years: 2015, 2017, 2018, 2020, 2021, 2022, 2024, 2025

## Responsive Behavior
- **Desktop (≥1024px):** 3 circles visible, 220×220
- **Tablet (<1024px):** 3 circles visible, smaller (180×180)
- **Mobile (<768px):** maybe 1-2 visible
- **Breakpoint:** md (768px)
