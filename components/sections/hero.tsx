import Image from "next/image"
import { ButtonLink } from "@/components/ui/button-link"

const heroFacts = [
  ["Markets", "Gold & majors"],
  ["Approach", "Analysis-led"],
  ["Learning", "Beginner to advanced"],
]

function HeroFacts({ className = "" }: { className?: string }) {
  return (
    <dl className={`flex flex-wrap gap-x-10 gap-y-4 border-t border-border pt-6 ${className}`}>
      {heroFacts.map(([term, value]) => (
        <div key={term} className="flex flex-col gap-1">
          <dt className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">{term}</dt>
          <dd className="text-sm font-semibold text-foreground">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex flex-col overflow-hidden bg-background pt-28 pb-8 lg:min-h-[100svh] lg:justify-center lg:pt-20 lg:pb-0"
    >
      <div className="relative z-10 order-1 mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="flex max-w-xl flex-col gap-6 sm:gap-7">
          <p data-hero-eyebrow className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-brown">
            <span aria-hidden="true" className="h-px w-10 bg-gold" />
            Premium Forex Platform
          </p>

          <h1 className="font-serif text-4xl font-medium leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
            <span className="block overflow-hidden pb-2">
              <span data-hero-line className="block">
                Master the Markets.
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span data-hero-line className="block italic text-brown">
                Elevate Your Perspective.
              </span>
            </span>
          </h1>

          <p data-hero-fade className="max-w-md text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
            Premium Forex signals, expert market analysis and world-class trading education.
          </p>

          <div data-hero-fade className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#signals" arrow>
              Explore Signals
            </ButtonLink>
            <ButtonLink href="#pricing" variant="outline">
              Join Free Community
            </ButtonLink>
          </div>

          <HeroFacts className="hidden lg:flex" />
        </div>
      </div>

      <div
        data-hero-media
        className="relative order-2 mx-5 mt-9 aspect-[4/3] overflow-hidden rounded-xl md:mx-8 lg:absolute lg:inset-0 lg:m-0 lg:aspect-auto lg:rounded-none"
      >
        <Image
          src="/images/hero-bull-globe.png"
          alt="A bronze-gold bull sculpture beside a navy and gold world globe on a marble plinth, with rising candlestick charts in the background"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[78%_center] lg:object-[70%_center]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-gradient-to-r from-background via-background/70 to-transparent lg:block lg:w-3/5"
        />
      </div>

      <div className="order-3 mx-auto w-full max-w-7xl px-5 pt-7 md:px-8 lg:hidden">
        <HeroFacts />
      </div>
    </section>
  )
}
