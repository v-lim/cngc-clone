# Behaviors & Interactions — cngc-kh.com

## Header / Nav

- **Scroll < ~30px:** transparent overlay over hero. Top informational bar visible (phone, email, prices, language). Logo light (white). Nav links white-alpha-90.
- **Scroll > ~30px:** condenses to a fixed white background bar (~80px tall) with shadow. Top informational bar disappears. Logo switches to color (green). Nav links become dark.
- Trigger: scroll position; transition duration ~300ms; properties changing: backgroundColor, boxShadow, color (nav links + logo), height.
- Mobile (<lg breakpoint, ~1024px): top nav hidden, replaced by sticky white compact nav with logo + EN flag + hamburger.

## Hero carousel

- Hero shows 4 service cards in a horizontal carousel: Guaranteed Natural Gas Supply / Free Consultation / Professional Design & Planning / Routine Inspection & Maintenance.
- Auto-rotates (interval ~5s). Prev/Next chevrons visible at bottom-left of carousel. Progress bar underneath.
- Cards have rounded corners and a slight green tint overlay.

## Construction Planning section

- Has a horizontal-scroll-pinned panel: as user scrolls vertically, a green-gradient banner with "MORE / SAFETY / ENERGY EFFICIENCY" slides into view, then 4 colored gradient feature cards (cyan, green, blue, navy) reveal sequentially from the right.
- Triggered by IntersectionObserver / position: sticky on the section.
- Note: Could also be implemented as a CSS scroll-snapping container.

## Development timeline

- Year circles arranged in S-curve (dashed line waves).
- Currently visible window of 2-3 circles. Prev/Next arrows.
- Click an arrow → carousel slides. Auto-rotation likely off here.

## Hover states

- Nav links: underline / color shift on hover (green tint).
- "Explore More" button: bg lightens from rgba(0,114,54,0.3) to ~0.5 alpha.
- Cards: subtle scale + shadow on hover.

## Floating widgets

- Chat button always visible bottom-right.
- Scroll-to-top button appears once user scrolls past hero (~y > 700px); clicks smoothly scroll back to top.

## Responsive

- Desktop ≥ 1024px: full layout, side-by-side hero text + carousel.
- Tablet 768–1023px: nav becomes hamburger; hero text moves above carousel.
- Mobile <768px: full single column. Cards swipe horizontally.
- Footer columns stack on mobile.

## Smooth scroll

- No Lenis / Locomotive detected. Native scroll behavior.
