import Image from "next/image"
import { ArrowUpRight, Activity, MoveLeft, MoveRight } from "lucide-react"
import { Eyebrow, SectionTitle } from "@/components/ui/section-heading"

const markets = [
  {
    symbol: "XAU/USD",
    name: "Gold",
    category: "PRECIOUS METAL",
    note: "A closely watched market shaped by rates, risk sentiment and the US dollar.",
    image: "/images/market-gold.png",
    alt: "Polished gold bullion bars stacked under soft light",
    focus: "Primary focus",
    code: "01",
  },
  {
    symbol: "EUR/USD",
    name: "Euro",
    category: "MAJOR FX PAIR",
    note: "The euro measured against the US dollar.",
    image: "/images/market-eur.png",
    alt: "Euro banknotes and coins arranged on a dark surface",
    code: "02",
  },
  {
    symbol: "GBP/USD",
    name: "Pound Sterling",
    category: "MAJOR FX PAIR",
    note: "Sterling paired with the US dollar.",
    image: "/images/market-gbp.png",
    alt: "British pound sterling notes and coins in warm light",
    code: "03",
  },
  {
    symbol: "AUD/USD",
    name: "Australian Dollar",
    category: "MAJOR FX PAIR",
    note: "The Australian dollar against the US dollar.",
    image: "/images/market-aud.png",
    alt: "Australian dollar banknotes and coins on a refined surface",
    code: "04",
  },
]

function MarketPulse() {
  return (
    <svg className="market-pulse" viewBox="0 0 220 54" fill="none" aria-hidden="true">
      <path className="market-pulse-glow" d="M1 39 L22 39 L34 25 L46 44 L62 16 L76 31 L91 31 L104 11 L119 38 L136 27 L151 33 L165 18 L181 29 L196 12 L219 12" />
      <path className="market-pulse-line" d="M1 39 L22 39 L34 25 L46 44 L62 16 L76 31 L91 31 L104 11 L119 38 L136 27 L151 33 L165 18 L181 29 L196 12 L219 12" />
    </svg>
  )
}

function MarketCard({ market, index }: { market: (typeof markets)[number]; index: number }) {
  return (
    <li className={`market-card group relative h-[29rem] w-[min(82vw,25rem)] shrink-0 snap-start overflow-hidden rounded-[1.5rem] md:h-[34rem] md:w-[min(37vw,29rem)] ${index === 0 ? "market-card--featured md:w-[min(43vw,34rem)]" : ""}`} data-market-card>
      <Image
        src={market.image}
        alt={market.alt}
        fill
        sizes="(min-width: 1024px) 38vw, (min-width: 768px) 48vw, 82vw"
        className="market-card-image object-cover"
      />
      <div className="market-card-shade" aria-hidden="true" />
      <div className="market-card-grid" aria-hidden="true" />
      <div className="market-card-orbit market-card-orbit--one" aria-hidden="true" />
      <div className="market-card-orbit market-card-orbit--two" aria-hidden="true" />
      <div className="market-card-scan" aria-hidden="true" />
      <span className="market-card-watermark" aria-hidden="true">{market.code}</span>

      <div className="relative z-10 flex h-full flex-col justify-between p-5 md:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span className="market-card-category">{market.category}</span>
            <span className="market-card-focus">
              <span className="market-status-dot" />
              {market.focus ?? "Market watch"}
            </span>
          </div>
          <span className="market-card-arrow flex size-11 shrink-0 items-center justify-center rounded-full">
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </span>
        </div>

        <div className="relative">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/55">{market.name}</p>
              <h3 className="font-serif text-[clamp(2.5rem,5vw,4.4rem)] font-medium leading-none tracking-[-0.045em] text-white">{market.symbol}</h3>
            </div>
            <div className="mb-1 hidden w-32 md:block">
              <MarketPulse />
              <span className="mt-1 block text-right text-[8px] uppercase tracking-[0.2em] text-white/40">Illustrative motion</span>
            </div>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/68">{market.note}</p>
          <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
            <span className="font-mono text-[9px] tracking-[0.22em] text-white/45">INSTRUMENT / {market.code}</span>
            <span className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#E7C88F]">
              Explore market <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </li>
  )
}

export function Markets() {
  return (
    <section id="markets" className="market-showcase relative overflow-hidden bg-[#081321] py-24 text-[#F7F2EA] md:py-32">
      <div className="market-ambient market-ambient--one" aria-hidden="true" />
      <div className="market-ambient market-ambient--two" aria-hidden="true" />
      <div className="market-starfield" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <div data-reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-5">
            <Eyebrow tone="light"><span className="text-[#D9B77D]">Markets Covered</span></Eyebrow>
            <SectionTitle tone="light">
              A universe of <span className="italic text-[#D9B77D]">opportunity.</span>
            </SectionTitle>
          </div>
          <div className="flex max-w-sm flex-col gap-5">
            <p className="leading-relaxed text-white/60">
              A closer look at the instruments at the centre of our market commentary and educational analysis.
            </p>
            <div className="hidden items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9B77D] md:flex">
              <MoveLeft className="size-4" aria-hidden="true" />
              <span>Scroll through the market field</span>
              <MoveRight className="size-4" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="market-instrument-bar mt-12 flex flex-wrap items-center justify-between gap-4 border-y border-white/10 py-4 md:mt-16">
          <div className="flex items-center gap-3">
            <span className="market-signal-ring"><Activity className="size-3.5" aria-hidden="true" /></span>
            <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-white/65">ForexElite market field</span>
          </div>
          <div className="flex items-center gap-5 font-mono text-[9px] tracking-[0.16em] text-white/35">
            <span>METALS</span><span>MAJORS</span><span>GLOBAL FX</span>
          </div>
          <span className="text-[9px] uppercase tracking-[0.2em] text-[#D9B77D]">Explore the instruments <span className="ml-2 inline-block animate-pulse">↗</span></span>
        </div>
      </div>

      <div className="market-marquee-viewport relative z-10 mt-9 md:mt-12" role="region" aria-label="Forex markets covered" tabIndex={0}>
        <div className="market-marquee-track">
          <ul className="market-marquee-list" aria-label="Featured currency pairs">
            {markets.map((market, index) => <MarketCard key={market.symbol} market={market} index={index} />)}
          </ul>
          <ul className="market-marquee-list" aria-hidden="true">
            {markets.map((market, index) => <MarketCard key={market.symbol} market={market} index={index} />)}
          </ul>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-7 flex max-w-7xl items-center justify-between px-5 md:px-8">
        <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/35">Analysis-led. Education-focused.</p>
        <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#D9B77D] md:hidden">Swipe to navigate ↗</p>
        <p className="hidden text-[9px] font-semibold uppercase tracking-[0.2em] text-white/35 md:block">Hover to pause · Focus to pause</p>
      </div>
    </section>
  )
}
