import Image from "next/image"
import { ArrowUpRight, MoveLeft, MoveRight } from "lucide-react"
import { Eyebrow, SectionTitle } from "@/components/ui/section-heading"

const markets = [
  {
    symbol: "XAU/USD",
    name: "Gold",
    note: "A closely watched market shaped by rates, risk sentiment and the US dollar.",
    image: "/images/market-gold.png",
    alt: "Polished gold bullion bars stacked under soft light",
    focus: "Primary focus",
  },
  {
    symbol: "EUR/USD",
    name: "Euro",
    note: "The euro against the US dollar.",
    image: "/images/market-eur.png",
    alt: "Euro banknotes and coins arranged on a dark surface",
  },
  {
    symbol: "GBP/USD",
    name: "Pound Sterling",
    note: "Sterling against the US dollar.",
    image: "/images/market-gbp.png",
    alt: "British pound sterling notes and coins in warm light",
  },
  {
    symbol: "AUD/USD",
    name: "Australian Dollar",
    note: "The Australian dollar against the US dollar.",
    image: "/images/market-aud.png",
    alt: "Australian dollar banknotes and coins on a refined surface",
  },
]

function MarketCard({ market, index }: { market: (typeof markets)[number]; index: number }) {
  return (
    <li className="market-slide group relative h-[25rem] w-[min(82vw,25rem)] shrink-0 snap-start overflow-hidden rounded-[1.4rem] bg-navy md:h-[30rem] md:w-[min(42vw,31rem)]">
      <Image
        src={market.image}
        alt={market.alt}
        fill
        sizes="(min-width: 768px) 42vw, 82vw"
        className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.07]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#081321] via-[#081321]/45 to-[#081321]/5" />
      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 md:p-6">
        <span className="rounded-full border border-white/20 bg-[#081321]/35 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#E5C58C] backdrop-blur-md">
          {market.focus ?? market.name}
        </span>
        <span className="flex size-10 items-center justify-center rounded-full border border-white/30 text-white/85 transition-all duration-500 group-hover:border-[#D9B77D] group-hover:bg-[#D9B77D] group-hover:text-[#081321]">
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6 md:p-7">
        <span className="font-mono text-[10px] tracking-[0.22em] text-white/55">0{index + 1} <span className="text-white/30">/</span> MARKET</span>
        <h3 className="font-serif text-4xl font-medium tracking-tight text-white md:text-5xl">{market.symbol}</h3>
        <p className="max-w-sm text-sm leading-relaxed text-white/70">{market.note}</p>
      </div>
    </li>
  )
}

export function Markets() {
  return (
    <section id="markets" className="market-showcase overflow-hidden bg-background py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 md:gap-14 md:px-8">
        <div data-reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-5">
            <Eyebrow>Markets Covered</Eyebrow>
            <SectionTitle>
              A focused view of the <span className="italic text-brown">global markets.</span>
            </SectionTitle>
          </div>
          <div className="flex max-w-sm flex-col gap-4">
            <p className="leading-relaxed text-muted-foreground">
              Explore the instruments at the centre of our market commentary and educational analysis.
            </p>
            <div className="hidden items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground md:flex">
              <MoveLeft className="size-4" aria-hidden="true" />
              <span>Markets in motion</span>
              <MoveRight className="size-4" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>

      <div className="market-marquee-viewport mt-10 md:mt-14" aria-label="Forex markets covered">
        <div className="market-marquee-track">
          <ul className="market-marquee-list" aria-label="Featured currency pairs">
            {markets.map((market, index) => <MarketCard key={market.symbol} market={market} index={index} />)}
          </ul>
          <ul className="market-marquee-list" aria-hidden="true">
            {markets.map((market, index) => <MarketCard key={market.symbol} market={market} index={index} />)}
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-5 max-w-7xl px-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground md:hidden">
        Swipe sideways to explore the markets
      </p>
    </section>
  )
}
