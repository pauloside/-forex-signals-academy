import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { Eyebrow, SectionTitle } from "@/components/ui/section-heading"

const markets = [
  {
    symbol: "XAU/USD",
    name: "Gold",
    note: "The classic safe-haven, shaped by rates, risk sentiment and the dollar.",
    image: "/images/market-gold.png",
    alt: "Polished gold bullion bars stacked under soft light",
  },
  {
    symbol: "EUR/USD",
    name: "Euro",
    note: "The world's most traded pair, led by ECB and Federal Reserve policy.",
    image: "/images/market-eur.png",
    alt: "Euro banknotes and coins arranged on a dark surface",
  },
  {
    symbol: "GBP/USD",
    name: "Pound",
    note: "Cable — known for decisive moves around UK data and BoE decisions.",
    image: "/images/market-gbp.png",
    alt: "British pound sterling notes and coins in warm light",
  },
  {
    symbol: "AUD/USD",
    name: "Australian Dollar",
    note: "A commodity-linked major, sensitive to global growth and China demand.",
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
              Opportunities across the <span className="italic text-brown">global markets.</span>
            </SectionTitle>
          </div>
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            Focused coverage of the instruments we know best — analysed with the same depth, every session.
          </p>
        </div>

        <ul data-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {markets.map((m) => (
            <li
              key={m.symbol}
              className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-xl bg-navy shadow-[0_20px_40px_-28px_rgb(16_29_50/0.6)] transition-[translate,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_32px_60px_-28px_rgb(16_29_50/0.75)]"
            >
              <Image
                src={m.image || "/placeholder.svg"}
                alt={m.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-transparent" />
              <div className="relative flex flex-col gap-3 p-6 text-navy-foreground">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-pale">{m.name}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-5 text-gold transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </div>
                <h3 className="font-serif text-4xl font-medium tracking-tight">{m.symbol}</h3>
                <p className="text-sm leading-relaxed text-navy-foreground/75">{m.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
