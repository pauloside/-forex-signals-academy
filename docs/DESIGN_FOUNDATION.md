# ForexElite — Design Foundation

This document records the current visual decisions for the Forex Signals & Trading Academy project. The brand name “ForexElite” is temporary and must remain easy to replace.

## Creative direction

**Luxury editorial fintech:** welcoming and credible for a first-time trader, sophisticated enough for experienced traders, and visually distinctive without looking like a casino, trading-influencer channel or generic dashboard.

### Colour system

- Warm ivory: `#F7F2EA` — main page background.
- Soft cream: `#EFE6DA` — alternate light surfaces.
- Midnight navy: `#101D32` — selected dark sections, signal panels and footer.
- Dark brown: `#603E1E` — restrained supporting accent.
- Champagne gold: `#C5A46D` — small highlights and details.
- Pale gold: `#F1D9A8` — soft decorative accent.
- Gold highlight: `#FFC34D` — rare highlight only.
- White: `#FFFFFF` — cards and contrast surfaces.
- Primary text: `#182437`.
- Secondary text: `#65616A`.

**Balance:** Light ivory/cream surfaces should dominate. Navy provides contrast. Gold is an accent, never a full-page treatment.

### Typography

- Display: Cormorant Garamond or a comparable editorial serif.
- Body/UI/data: Manrope or a comparable readable sans-serif.
- Use clear hierarchy, generous line-height and comfortable mobile text sizes.
- Financial figures should remain easy to scan and align consistently.

### Hero art direction

- No human characters, presenters, influencer portraits or mascots.
- A refined 3D bull sculpture can be used as a financial symbol, paired with a restrained financial globe or market-chart visual.
- Avoid a cartoon-like bull or excessive gold reflections.
- The hero message must explain the service before the visitor needs to understand the imagery.
- On mobile, show the headline, supporting copy and calls to action before or alongside the hero visual in a deliberate composition.

### Homepage sections

1. Navigation.
2. Hero and primary calls to action.
3. Mission and principles.
4. Markets covered.
5. Signals.
6. Academy.
7. Methodology and risk management.
8. Verified performance transparency (only if substantiated).
9. Free and VIP membership.
10. Genuine testimonials (only when supplied and approved).
11. Community CTA.
12. Footer and risk disclosure.

### Motion system

Primary: GSAP + ScrollTrigger.

Optional 3D: Three.js / React Three Fiber, only for meaningful visual scenes.

Motion treatments:
- Short logo/brand entrance.
- Staggered headline and paragraph reveals.
- Hero image/3D scene reveal.
- Image masks and clipped reveals.
- Scroll-triggered section entrances.
- Subtle parallax.
- Gentle card depth and hover interactions.
- Small chart-line or data-detail animations in the signal area.
- Respect `prefers-reduced-motion`; avoid scroll hijacking and excessive movement.

### Content and trust rules

- No guaranteed-profit language.
- No invented customer counts, performance statistics or testimonials.
- All demo signal values and mock charts must be labelled illustrative.
- Any future performance reporting must state the period, methodology and risk context.
- Beginner-facing copy should explain what the platform offers in plain language.

### Review checklist

- [ ] Desktop hero composition and typography approved.
- [ ] Mobile hero order and spacing approved.
- [ ] Contrast and readability checked.
- [ ] Markets cards checked.
- [ ] Signals panel checked and demo disclaimer visible.
- [ ] Academy cards feel like a substantial learning offer.
- [ ] Membership comparison is clear without overusing gold.
- [ ] No people/character imagery.
- [ ] Animation timing and reduced-motion behaviour checked.
- [ ] No unsupported claims or fake testimonials.
