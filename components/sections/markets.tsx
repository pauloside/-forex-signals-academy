import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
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
    name: "Pound",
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

export function Markets() {
  return (
    <section id="markets" className="bg-background py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 md:px-8">
        <div data-reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-6">
            <Eyebrow>Markets Covered</Eyebrow>
            <SectionTitle>
              A focused view of the <span className="italic text-brown">global markets.</span>
            </SectionTitle>
          </div>
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            Explore the instruments at the centre of our market commentary and educational analysis.
          </p>
        </div>

        <ul data-stagger className="grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
          {markets.map((market, index) => (
            <li
              key={market.symbol}
              className={index === 0
                ? "group relative min-h-[25rem] overflow-hidden rounded-2xl bg-navy lg:col-span-6 lg:row-span-2 lg:min-h-[38rem]"
                : "group relative min-h-[18rem] overflow-hidden rounded-2xl bg-navy sm:min-h-[20rem] lg:col-span-3 lg:min-h-0"}
            >
              <Image
                src={market.image}
                alt={market.alt}
                fill
                sizes={index === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06]"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#081321] via-[#081321]/55 to-[#081321]/5 transition-opacity duration-700 group-hover:opacity-90" />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 md:p-6">
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E5C58C]">
                  {market.focus ?? market.name}
                </span>
                <span className="flex size-9 items-center justify-center rounded-full border border-white/25 text-white/80 transition-all duration-500 group-hover:border-[#D9B77D] group-hover:bg-[#D9B77D] group-hover:text-[#081321]">
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 md:p-6">
                <span className="font-mono text-[10px] tracking-[0.2em] text-white/45">0{index + 1} / MARKET</span>
                <h3 className={index === 0 ? "font-serif text-5xl font-medium tracking-tight text-white md:text-6xl" : "font-serif text-3xl font-medium tracking-tight text-white md:text-4xl"}>
                  {market.symbol}
                </h3>
                <p className="max-w-sm text-sm leading-relaxed text-white/65">{market.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
