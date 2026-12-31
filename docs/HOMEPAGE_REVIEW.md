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


## Cinematic homepage pass — 2026-12-31

### Design changes applied
- Reframed the hero as a midnight market-observatory scene using the existing bull-and-globe artwork.
- Added layered orbital geometry, subtle grid texture, warm metallic highlights, and restrained floating market-focus panels.
- Reworked the header to transition from a transparent dark-hero state to a readable ivory scrolled state.
- Rebuilt the market showcase as an asymmetric editorial composition rather than four identical cards.
- Replaced placeholder testimonial copy on the homepage with an original ForexElite approach section focused on market context, risk awareness, and learning.

### Implementation notes
- Uses the existing Next.js, Tailwind, GSAP and image setup; no new runtime dependencies were added.
- Orbital motion is CSS 3D-transform-based, not a real-time WebGL scene. A true interactive 3D model remains a possible later enhancement if it adds meaningful value and can be kept performant.
- Reduced-motion overrides are included for the new ambient orbital effects.
- Existing signal sample data remains explicitly illustrative.

### Verification status
- GitHub writes succeeded on `build/homepage-quality-pass`.
- The Vercel commit status was still pending at the time of this review.
- A local install, lint, production build, and visual browser review have not been run in this environment. Do not mark the design pass production-ready until those checks and a real preview review are complete.
- `main` has not been changed or merged.


## Hero visibility and scroll choreography correction — 2026-12-31

- Increased the existing bull-and-globe artwork's visual prominence on desktop, tablet and mobile; reduced the dark overlay that had been suppressing it.
- Kept the artwork as a full-bleed hero layer behind the text rather than hiding the main visual on smaller screens.
- Added a ScrollTrigger-scrubbed parallax movement to the artwork so it travels through the hero as the visitor scrolls.
- Preserved the ambient orbit effects and the existing reduced-motion handling.
- This is scroll-driven movement of the existing artwork, not a rigged/animated bull model or a WebGL 3D scene. A genuinely animated 3D subject would require an appropriate model/animation asset and a separate implementation pass.
- Changes were pushed to `build/homepage-quality-pass`. Netlify deployment and real-device visual QA have not yet been confirmed.


## Generated bull hero video integration — 2026-12-31

- Replaced the static hero artwork layer with the uploaded `/videos/forexelite-bull-hero.mp4` asset.
- Video is muted, inline, autoplaying and looping; the existing bull-and-globe image remains the poster and static fallback.
- The video is placed behind the hero copy and retains the scroll-scrubbed parallax treatment on its containing visual layer.
- Visitors with reduced-motion enabled, or a browser data-saving preference, receive the static poster instead of autoplay video.
- The implementation uses the supplied rendered video, not an interactive 3D model. The scroll effect moves the video layer; it does not scrub the footage frame-by-frame.
- The MP4's presence and repository size were confirmed. Its frames, actual playback, production build, mobile playback and Netlify preview have not yet been independently verified in this environment.
