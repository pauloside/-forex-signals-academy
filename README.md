# Forex Signals & Trading Academy

A premium Forex signals, market-analysis and trading-education platform for beginners and developing traders in Nigeria and international markets.

> **Current status:** Visual prototype and design-validation phase. The V0 workspace contains the current homepage prototype; the production deployment has not yet been approved for release. The production website, payments, Telegram membership automation and backend integrations are not complete.

## Project vision

Build a trustworthy platform that helps people understand the Forex market, learn trading concepts, access structured market analysis and participate in a trading community.

The platform is planned to combine:

- Structured Forex signals and market analysis.
- Recorded trading courses and live mentorship.
- A free Telegram community and a paid VIP Telegram channel.
- Clear membership information and Nigerian/international payment options.
- Beginner-friendly education, risk awareness and transparent communication.

The platform must not promise guaranteed profits or present illustrative examples as live trading recommendations.

## Current brand and visual direction

The approved direction is **luxury editorial fintech**, not an all-gold trading template.

- **Primary palette:** Warm ivory, cream and midnight navy.
- **Accent:** Restrained champagne gold and pale gold.
- **Typography:** Elegant editorial serif headlines paired with a clean, readable sans-serif.
- **Imagery:** Refined financial-market imagery, realistic charts and a carefully art-directed 3D bull/globe visual.
- **No people or character mascots:** Do not add human presenters, portraits, influencers or character figures to the brand visuals.
- **Overall feel:** Premium, welcoming, credible, modern and accessible to first-time traders.

### Current design tokens

| Token | Value | Intended use |
|---|---|---|
| Warm ivory | `#F7F2EA` | Main page background |
| Soft cream | `#EFE6DA` | Alternating light surfaces |
| Midnight navy | `#101D32` | Dark sections, signal panels and footer |
| Dark brown | `#603E1E` | Small supporting accents |
| Champagne gold | `#C5A46D` | Restrained highlights and details |
| Pale gold | `#F1D9A8` | Soft decorative accents |
| Gold highlight | `#FFC34D` | Occasional small highlight only |
| White | `#FFFFFF` | Cards and contrast surfaces |
| Primary text | `#182437` | Main text on light surfaces |
| Secondary text | `#65616A` | Supporting copy |

Gold must remain an accent rather than the dominant page colour. The majority of the homepage should feel light, calm and readable.

Suggested type pairing: **Cormorant Garamond** for display headlines and **Manrope** for body copy, navigation and trading data.

## Homepage structure

1. Header and navigation.
2. Hero with clear beginner-friendly value proposition and 3D financial visual.
3. Brand mission and trading approach.
4. Markets covered: XAU/USD, EUR/USD, GBP/USD and AUD/USD (subject to final confirmation).
5. Trading signals with clearly labelled illustrative examples.
6. Forex academy: recorded courses, live mentorship and learning resources.
7. Methodology and risk management.
8. Performance transparency, only when verified records are available.
9. Membership: free community and VIP.
10. Genuine testimonials and community proof, when available.
11. Final community call to action.
12. Footer, contact information and risk disclosure.

## Planned pages

- Home
- About
- Signals
- Academy
- Market Insights
- Pricing
- FAQ
- Contact
- Risk Disclosure
- Terms and Privacy

## Animation direction

Use **GSAP and ScrollTrigger** as the primary animation system. Add Three.js / React Three Fiber only where a genuine 3D scene adds value.

Planned motion:

- Short branded loading/entrance sequence.
- Cinematic hero visual reveal.
- Staggered headline and supporting-copy entrances.
- Image masking and reveal transitions.
- Scroll-triggered section entrances.
- Restrained parallax on selected imagery.
- Subtle 3D movement for the hero object.
- Refined card and button hover states.
- Tasteful transitions between sections.

Motion must support the content, not distract from it. Respect reduced-motion preferences, touch devices and performance budgets. Avoid competing animation libraries without a clear reason.

## Product and business requirements

- **Audience:** Nigeria and international markets.
- **Signal delivery:** Telegram.
- **Community:** Free Telegram community and paid VIP channel.
- **Education:** Recorded courses and live mentorship.
- **Payments:** Nigerian and international payment support; providers to be selected.
- **Markets of interest:** XAU/USD (Gold), EUR/USD, GBP/USD, AUD/USD and other instruments to be confirmed.

## Trust, accuracy and risk standards

- Never fabricate trading results, win rates, account balances, testimonials or member counts.
- Clearly label sample signals and mock market data as illustrative, not live recommendations.
- Publish performance information only when supported by verifiable records and a defined reporting period.
- Where performance is shown, explain the methodology and include relevant risk context such as losses, drawdown and risk/reward.
- Do not promise profits or describe trading as risk-free.
- Include an appropriate risk disclosure and encourage visitors to understand the risks before trading.

## Proposed technology

- Next.js App Router
- TypeScript
- Tailwind CSS
- GSAP and ScrollTrigger
- Three.js / React Three Fiber for selective 3D
- Neon PostgreSQL if persistent application data is required
- Vercel hosting and deployment

The final stack can be adjusted after the approved prototype and technical review.

## Security and integrations

- Telegram bot credentials must remain server-side and must never be committed to this repository.
- VIP access should be granted and revoked by a secure backend after verified payment and membership checks.
- Payment and membership status must be validated server-side.
- Never commit API keys, bot tokens, passwords, private customer data or production environment files.
- Use environment variables and provide only a safe example environment file if needed.

## Development stages

1. **Visual exploration:** Establish the visual identity, homepage composition, typography, imagery and motion.
2. **Visual review and approval:** Review desktop and mobile layouts, refine the prototype and approve the direction.
3. **Frontend implementation:** Build the approved design as a maintainable responsive website.
4. **Additional pages:** Add academy, signals, insights, pricing, FAQ, contact and legal pages.
5. **Backend and integrations:** Implement Telegram membership, payments and any required database/authentication features.
6. **Quality assurance:** Test accessibility, responsiveness, performance, security and content accuracy.
7. **Deployment:** Configure production environment variables and release only after approval.

Do not skip visual approval or start payment/backend integration before the public-facing design and requirements have been agreed.

## Current phase

**Phase 1 — Visual prototype review.**

A homepage prototype has been generated in V0. The workspace preview contains newer changes than the current production deployment. Those workspace changes have not yet been approved and published to production. V0 credits are currently exhausted, so the next work should focus on preserving the design decisions, documenting refinements and preparing the production implementation without accidentally publishing unfinished work.

## Repository

https://github.com/pauloside/-forex-signals-academy
