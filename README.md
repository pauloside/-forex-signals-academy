# Forex Signals & Trading Academy

A premium digital platform for Forex market education, structured trading signals, market insights, and trader community access.

> **Project status:** Visual direction and prototype phase. The production website and trading-related integrations have not started.

## Project vision

Build a trustworthy, premium Forex education and signals brand serving traders in Nigeria and internationally. The platform will combine:

- Structured Forex trading signals and market analysis.
- Recorded courses and live mentorship.
- A free Telegram community and a paid VIP Telegram channel.
- Clear membership information and Nigerian/international payment options.
- A strong emphasis on trading education, risk management, and transparency.

The platform must never promise guaranteed profits or imply that illustrative examples are live trading recommendations.

## Design direction

The visual design will be approved before production website development begins.

- **Visual identity:** Deep black with metallic gold accents.
- **Imagery:** Realistic Forex charts and financial-market photography.
- **Typography:** Elegant editorial display typography paired with a clean, readable sans-serif.
- **Overall feel:** A luxury financial publication combined with a sophisticated trading institution and modern fintech product.
- **Motion:** Cinematic but restrained transitions, image reveals, staggered typography, subtle parallax, and scroll-triggered section entrances.
- **Accessibility and performance:** Responsive layouts, reduced-motion support, readable contrast, and lightweight effects.

### Initial design tokens

| Token | Value |
|---|---|
| Primary background | `#080808` |
| Secondary surface | `#121212` |
| Metallic gold | `#C5A052` |
| Light gold | `#E2C47F` |
| Primary text | `#F4F0E8` |
| Secondary text | `#888888` |

Suggested type pairing: **Cormorant Garamond** for editorial headlines and **Manrope** for body copy and trading data. These choices can be refined during visual prototyping.

## Planned website experience

### Homepage sections

1. Header and navigation
2. Cinematic Forex-focused hero
3. Brand philosophy and trading approach
4. Markets covered
5. Trading signals and sample signal format
6. Forex academy and mentorship
7. Analysis methodology and risk management
8. Performance transparency
9. Membership options: free community and VIP
10. Genuine testimonials and community proof
11. Final community call to action
12. Footer, contact details, and risk disclosure

### Planned pages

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

## Product and business requirements

- **Audience:** Nigeria and international markets.
- **Signal delivery:** Telegram.
- **Community:** Free Telegram community and paid VIP channel.
- **Education:** Recorded courses and live mentorship.
- **Payments:** Support for Nigerian and international customers; providers to be selected.
- **Markets of interest:** XAU/USD (Gold), EUR/USD, GBP/USD, AUD/USD, and other instruments to be confirmed.

## Trust, accuracy, and risk standards

- Never fabricate trading results, win rates, account balances, testimonials, or member counts.
- Clearly label sample signals and mock market data as illustrative.
- Publish performance information only when supported by verifiable records and a defined reporting period.
- Where performance is shown, explain the methodology and include relevant risk context such as losses, drawdown, and risk/reward.
- Do not promise profits or describe trading as risk-free.
- Include an appropriate risk disclosure and encourage users to understand the risks before trading.

## Proposed technology

The final implementation stack is expected to use:

- Next.js with the App Router
- TypeScript
- Tailwind CSS
- GSAP and ScrollTrigger for the main motion system
- Neon PostgreSQL if/when persistent application data is required
- Vercel for hosting and deployment

The stack can be adjusted if the approved prototype reveals a better approach.

## Security and integrations

- Telegram bot credentials must remain server-side and must never be committed to this repository.
- VIP access should be granted and revoked by a secure backend after verified payment and membership checks.
- Payment status and membership status must be validated server-side.
- Never commit API keys, bot tokens, passwords, private customer data, or production environment files.
- Use environment variables and provide only a safe example environment file if needed.

## Development approach

The project will proceed in deliberate stages:

1. **Visual exploration:** Create the homepage look and feel, test the black-and-gold art direction, typography, imagery, layouts, and motion.
2. **Visual review:** Review desktop and mobile previews, make revisions, and obtain approval before building the production website.
3. **Frontend implementation:** Build the approved design as a maintainable responsive website.
4. **Additional pages:** Add the academy, signals, insights, pricing, FAQ, contact, and legal pages.
5. **Backend and integrations:** Implement Telegram membership, payments, and any required database/authentication features.
6. **Quality assurance:** Test accessibility, responsiveness, performance, security, and content accuracy.
7. **Deployment:** Configure production environment variables and deploy through Vercel.

**Important:** Do not skip the visual approval stage or start backend/payment integration before the public-facing design and requirements have been agreed.

## Current phase

**Phase 1 — Visual exploration and prototype.**

The immediate deliverable is a high-fidelity visual prototype for the homepage. It is a design-validation exercise, not yet the production website. The prototype should make it possible to judge the page composition, responsive behaviour, typography, imagery, and motion before implementation begins.

## Repository

https://github.com/pauloside/-forex-signals-academy
