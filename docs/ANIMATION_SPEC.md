# ForexElite — Animation and Interaction Specification

## Purpose

Create a cinematic but restrained motion system for the approved luxury editorial fintech design. Animation should clarify hierarchy and guide attention, not make the platform feel like a game or trading gimmick.

## Core implementation

- GSAP is the primary animation engine.
- Use ScrollTrigger for scroll-linked reveals and pinned storytelling only where it improves comprehension.
- Use GSAP SplitText only if the project has the appropriate licence/access; otherwise use a small accessible word/line-splitting utility or animate whole text blocks.
- Use Three.js / React Three Fiber only for the hero 3D visual if a real-time scene is justified.
- Avoid adding a second animation framework unless a specific requirement cannot be met cleanly with GSAP.

## Motion principles

1. Keep motion purposeful, smooth and restrained.
2. Avoid scroll hijacking and long delays before content becomes usable.
3. Do not hide essential content if JavaScript or animation fails.
4. Keep text readable throughout transitions.
5. Avoid continuous movement that competes with reading.
6. On touch devices, replace hover-only behaviour with clear tap/focus states.
7. Respect `prefers-reduced-motion: reduce`.
8. Avoid layout shifts by reserving image and scene dimensions.

## Recommended motion treatments

### Initial page entrance
- Optional short brand mark reveal.
- Use a brief opacity/position transition for navigation and hero copy.
- Do not require a long preloader; visitors should reach useful content quickly.

### Hero
- Reveal the hero visual using a clip-path or mask transition.
- Stagger the eyebrow, headline lines, body copy and CTA buttons.
- Use subtle pointer-responsive depth only on devices with a fine pointer.
- Keep the 3D bull/globe stable enough that the hero copy remains the focal point.
- Disable expensive pointer and 3D effects on reduced-motion or low-capability devices.

### Mission
- Reveal the image with a mask.
- Stagger the heading and short principle statements.
- Avoid animating each word in long paragraphs.

### Markets
- Reveal cards in a short stagger as the section enters the viewport.
- Use small elevation or tilt on pointer devices only.
- Keep the card interaction accessible with visible focus styles.

### Signals
- Animate a chart line or a few decorative chart details once on entry.
- Do not simulate live prices or imply that illustrative chart data is real-time.
- Signal data should remain static and readable unless connected to a verified data source.

### Academy
- Reveal course imagery with a restrained mask.
- Use a subtle hover image scale and button state.
- Keep course titles and descriptions immediately readable.

### Membership
- Stagger the membership cards.
- Use restrained border or background transitions on hover/focus.
- Do not make the VIP card glow excessively or imply guaranteed trading outcomes.

### Footer
- Use a simple opacity/position reveal; avoid elaborate effects.

## Starting timing ranges

These are starting points, not rigid requirements:
- Small UI hover/focus: 180–280 ms.
- Text/element entrance: 450–700 ms.
- Image mask reveal: 700–1,100 ms.
- Card stagger interval: 70–120 ms.
- Hero 3D pointer response: subtle and damped, with no abrupt movement.

Use ease curves that feel editorial and controlled. Avoid elastic/bouncy motion for core financial content.

## Responsive and accessibility behaviour

- On mobile, shorten or remove parallax and pointer-follow effects.
- Keep CTA buttons visible and tappable.
- Ensure animations do not cause horizontal overflow.
- Under reduced motion, show all content immediately or use minimal opacity transitions.
- Keyboard focus must remain visible and must not depend on hover.
- Use semantic HTML and accessible names for interactive controls.

## Performance requirements

- Prefer transform and opacity animations.
- Avoid animating layout properties such as width, height, top or left unless necessary.
- Lazy-load below-the-fold imagery and 3D assets.
- Keep 3D assets compressed and avoid unnecessary high-poly geometry.
- Clean up GSAP contexts and ScrollTrigger instances when components unmount.
- Test on a mid-range mobile device, not only desktop.
- Avoid multiple smooth-scroll systems or competing scroll listeners.

## Acceptance criteria

- The page remains usable if animations fail to load.
- No essential copy or CTA is delayed behind a long intro.
- Reduced-motion preference is honoured.
- No horizontal overflow on common mobile widths.
- No noticeable layout shift when images or 3D assets load.
- Animations feel premium and consistent across sections.
- Financial charts and sample signals are clearly labelled illustrative unless connected to a verified live data source.
