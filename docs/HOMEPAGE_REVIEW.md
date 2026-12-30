# Homepage implementation review

Review date: 2026-12-30

Base reviewed: `work/mobile-hero-layout`, derived from the V0 homepage prototype.

## Confirmed in the repository

- Next.js App Router, TypeScript, Tailwind CSS v4 and pnpm are configured.
- Homepage is split into reusable sections and UI components.
- Local imagery exists for the hero, markets, academy and workstation.
- GSAP and ScrollTrigger are installed.
- The mobile hero layout change is present in `work/mobile-hero-layout`: the copy and calls to action appear before the hero visual in the mobile DOM/layout order.
- The sample signal card labels its values illustrative and not live prices or recommendations.
- Testimonial cards are visibly labelled placeholders.

## Quality-pass changes

- Replaced the mission headline's outcome-oriented “Profitability” wording with “Better Decisions”.
- Reframed “Accurate Signals” as “Analysis-Led Signals”; avoid claiming accuracy or implying predictable outcomes.
- Replaced “Growing Global Community” with “A Supportive Trading Community” to avoid unsupported scale claims.
- Simplified the site description and removed “world-class” marketing language.

## Items that still need review or completion

### Content and trust
- Replace testimonial placeholders with genuine, permissioned feedback, or remove the section before launch.
- Confirm all market instruments and descriptions with the business owner.
- Keep all chart and signal examples clearly labelled as illustrative.
- Confirm final risk disclosure and legal copy with appropriate professional review.
- Avoid adding member counts, win rates, returns or performance claims without evidence.

### Navigation and integrations
- Telegram, Instagram, YouTube and X links are placeholders.
- Legal links currently point to placeholders.
- Community and VIP calls to action need confirmed Telegram destinations or a proper enquiry flow.
- Membership descriptions and pricing need final business decisions.
- No payment, authentication, database or Telegram access-control backend is implemented yet.

### Visual and technical QA
- Review desktop and mobile at real device widths.
- Check hero crop, text contrast and visual balance.
- Test keyboard navigation, focus visibility and mobile menu behaviour.
- Test reduced-motion behaviour.
- Confirm GSAP cleanup and ScrollTrigger refresh behaviour under route changes and image/font loading.
- Run install, lint and production build in a real development environment before merging.

## Release rule

This branch is a review/quality pass only. Do not merge into `main` or publish to production until the owner has reviewed the actual preview and explicitly approved it.
