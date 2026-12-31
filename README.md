# Forex Signals & Trading Academy

A premium Forex signals, market analysis, trading education, and trader-community platform. The working brand name is **ForexElite** and can be changed centrally before launch.

> **Current status:** Homepage prototype in review. The V0-generated implementation is on the `v0/forexelite-homepage` branch. The `main` branch has intentionally not been updated or published as production while the prototype is being reviewed.

## Product vision

Create a trustworthy platform for beginner and experienced traders in Nigeria and international markets. The platform is intended to bring together:

- Structured Forex signals with clear entries, stop-loss levels, targets, and analysis.
- Market insights and educational explanations.
- Recorded trading courses and live mentorship.
- A free Telegram community and a paid VIP Telegram channel.
- Membership options and Nigerian/international payment support.

The experience should help visitors understand the markets and make more informed decisions. It must not promise profits, imply trading is risk-free, or present illustrative data as live recommendations.

## Brand and visual direction

The current visual direction is **luxury editorial fintech**: warm, welcoming, polished, and credible rather than flashy or casino-like.

### Colour palette

| Role | Value |
| --- | --- |
| Warm ivory / primary background | `#F7F2EA` |
| Soft cream | `#EFE6DA` |
| Midnight navy | `#101D32` |
| Deep brown | `#603E1E` |
| Champagne gold | `#C5A46D` |
| Pale gold | `#F1D9A8` |
| Gold highlight | `#FFC34D` |
| White | `#FFFFFF` |
| Primary text | `#182437` |
| Secondary text | `#65616A` |

Ivory and cream should lead the visual system. Navy provides contrast for selected premium sections and trading panels. Gold is a restrained accent for details, highlights, and selected calls to action—not a dominant page background.

### Typography and imagery

- **Display:** Cormorant Garamond or a similar elegant editorial serif.
- **Body and data:** Manrope or a similarly clear sans-serif.
- Use realistic financial-market imagery, carefully art-directed 3D financial objects, and clear illustrative chart visuals.
- Do not use human presenters, influencer portraits, or mascot characters.
- The hero now uses a cinematic midnight market-observatory treatment: the existing sculptural bull and financial globe image is layered with restrained orbital geometry, a subtle market grid, and floating market-focus information. The visual system uses CSS 3D transforms and the existing GSAP entrance layer; it does not yet use a real-time WebGL model.

## Homepage structure

1. Header and navigation
2. Hero: “Master the Markets. Elevate Your Perspective.”
3. Mission and educational approach
4. Markets covered: XAU/USD, EUR/USD, GBP/USD, and AUD/USD
5. Trading signals with clearly labelled illustrative sample data
6. Forex academy: recorded courses, live mentorship, and learning resources
7. Free community and VIP membership
8. The ForexElite approach: context, risk awareness, and continued learning
9. Final community call to action
10. Footer and risk statement

Additional pages planned: About, Signals, Academy, Market Insights, Pricing, FAQ, Contact, Risk Disclosure, Terms, and Privacy.

## Motion and interaction direction

Use **GSAP and ScrollTrigger** as the primary animation system. The current prototype includes a GSAP motion layer for:

- Navigation and hero entrance choreography.
- Staggered headline and supporting-copy reveals.
- Scroll-triggered section and card entrances.
- Image-mask reveals.
- Subtle parallax.
- SVG chart-line and candlestick animation.

Motion should feel cinematic but restrained. Keep it performant, avoid distracting effects, and respect `prefers-reduced-motion`. Selective Three.js / React Three Fiber effects may be considered later if they materially improve the experience; do not add 3D dependencies just for decoration.

## Markets and signal content

Initial instruments of interest:

- XAU/USD — Gold
- EUR/USD — Euro / US Dollar
- GBP/USD — Pound / US Dollar
- AUD/USD — Australian Dollar

Other instruments may be added after confirmation. Signal examples on the public site must be clearly labelled as illustrative and must not be mistaken for live trade recommendations.

## Trust, accuracy, and risk standards

- Never invent trading results, win rates, account balances, testimonials, or member counts.
- Do not use unsupported claims such as guaranteed returns or “risk-free” trading.
- Publish performance information only when backed by verifiable records and a defined reporting period.
- If performance is published, explain the methodology and include relevant context such as losses, drawdown, and risk/reward.
- Keep sample signals and mock market data visibly labelled as illustrative.
- Include a clear risk disclosure. Trading involves risk and past performance does not guarantee future results.

## Technology

The current prototype uses:

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- React
- GSAP and ScrollTrigger
- Lucide icons
- pnpm

Potential future services:

- Vercel hosting and deployment
- Neon PostgreSQL if persistent application data is needed
- Secure authentication and membership management
- Telegram bot integration
- Nigerian and international payment providers

The final stack and providers should be confirmed before production integrations begin.

## Security and integrations

- Telegram bot tokens and payment credentials must remain server-side.
- Never commit API keys, bot tokens, passwords, private customer data, or production environment files.
- VIP Telegram access should be granted or revoked by a secure backend after verified payment and membership checks.
- Payment and membership status must be validated server-side.
- Use environment variables and a safe `.env.example` only when integrations are introduced.

## Development workflow

1. **Visual prototype:** Establish the design, layout, imagery, and motion.
2. **Review:** Check desktop and mobile layouts, content accuracy, accessibility, and animation quality.
3. **Approval:** Agree on the homepage before treating it as the production design.
4. **Frontend development:** Refine the approved prototype into maintainable production components.
5. **Additional pages:** Build the remaining public-facing pages.
6. **Integrations:** Add Telegram, payments, authentication, and data storage only after requirements are confirmed.
7. **Quality assurance:** Test responsiveness, accessibility, performance, security, and content.
8. **Production release:** Merge reviewed work into `main` and deploy only when explicitly approved.

## Repository branches

- `main`: production/base branch; keep unchanged until the prototype is approved.
- `v0/forexelite-homepage`: current V0-generated homepage prototype and active visual-review branch.

Repository: https://github.com/pauloside/-forex-signals-academy
