import Image from "next/image"
import { ArrowDownRight, ArrowUpRight, Activity, ShieldCheck } from "lucide-react"
import { ButtonLink } from "@/components/ui/button-link"

const heroFacts = [
  ["Market focus", "Gold & major pairs"],
  ["Method", "Analysis-led"],
  ["Learning", "Beginner to advanced"],
]

export function Hero() {
  return (
    <section
      id="home"
      className="hero-shell relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-12 text-[#F7F2EA] lg:pt-24"
    >
      <div className="hero-scene absolute inset-0" data-hero-media>
        <div className="hero-image-travel absolute inset-[-8%_0]" data-hero-scroll-visual>
          <Image
            src="/images/hero-bull-globe.png"
            alt="A sculptural gold bull beside a world globe, representing the global financial markets"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-[68%_center]"
          />
        </div>
        <div className="hero-vignette absolute inset-0" aria-hidden="true" />
        <div className="hero-grid-lines absolute inset-0" aria-hidden="true" />
      </div>

      <div className="hero-orbit-stage pointer-events-none absolute" data-hero-scroll-orbit aria-hidden="true">
        <span className="hero-orbit hero-orbit--outer" data-hero-orbit />
        <span className="hero-orbit hero-orbit--middle" />
        <span className="hero-orbit hero-orbit--inner" />
        <span className="hero-orbit-core" />
        <span className="hero-orbit-point hero-orbit-point--one" />
        <span className="hero-orbit-point hero-orbit-point--two" />
        <span className="hero-orbit-point hero-orbit-point--three" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.72fr)]">
        <div className="flex max-w-2xl flex-col gap-7">
          <p data-hero-eyebrow className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#E5C58C]">
            <span className="h-px w-10 bg-[#D5A65E]" />
            Forex signals · Market intelligence · Education
          </p>

          <h1 className="font-serif text-[clamp(3.35rem,7.4vw,6.7rem)] font-medium leading-[0.91] tracking-[-0.045em] text-balance">
            <span className="block overflow-hidden pb-2">
              <span data-hero-line className="block">Understand the</span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span data-hero-line className="block italic text-[#D9B77D]">market.</span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span data-hero-line className="block">Trade with</span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span data-hero-line className="block italic text-[#D9B77D]">intention.</span>
            </span>
          </h1>

          <p data-hero-fade className="max-w-lg text-base leading-relaxed text-white/72 text-pretty sm:text-lg">
            Forex analysis, structured signal examples and practical trading education — brought together to help you approach the markets with greater knowledge and discipline.
          </p>

          <div data-hero-fade className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#signals" variant="gold" arrow>
              Explore Our Approach
            </ButtonLink>
            <ButtonLink href="#pricing" variant="outline-light">
              Join Free Community
            </ButtonLink>
          </div>

          <dl data-hero-fade className="mt-3 grid max-w-xl grid-cols-3 gap-4 border-t border-white/15 pt-6">
            {heroFacts.map(([term, value]) => (
              <div key={term} className="flex flex-col gap-1.5">
                <dt className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/45 sm:text-[10px]">{term}</dt>
                <dd className="text-xs font-medium leading-snug text-white/85 sm:text-sm">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative hidden min-h-[32rem] lg:block">
          <div data-hero-fade className="hero-info-panel absolute bottom-8 right-0 w-64 rounded-2xl border border-white/15 bg-[#101D32]/55 p-5 shadow-2xl backdrop-blur-xl">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D9B77D]">Market universe</span>
              <Activity className="size-4 text-[#D9B77D]" aria-hidden="true" />
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-4">
              {["XAU/USD", "EUR/USD", "GBP/USD", "AUD/USD"].map((pair) => (
                <span key={pair} className="font-mono text-sm text-white/90">{pair}</span>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-[10px] text-white/50">
              <ShieldCheck className="size-3.5 text-[#D9B77D]" aria-hidden="true" />
              Focused market coverage
            </div>
          </div>

          <div data-hero-fade className="hero-float-note absolute left-2 top-12 flex items-center gap-3 rounded-full border border-white/15 bg-[#101D32]/50 px-4 py-3 backdrop-blur-xl">
            <span className="flex size-8 items-center justify-center rounded-full bg-[#D9B77D]/15 text-[#D9B77D]">
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-white/75">A more considered view</span>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-12 flex w-full max-w-7xl items-center justify-between px-5 md:px-8 lg:mt-auto">
        <span className="text-[10px] uppercase tracking-[0.25em] text-white/40">A disciplined approach to the markets</span>
        <a href="#mission" className="group inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9B77D] transition-colors hover:text-white">
          Discover ForexElite
          <ArrowDownRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
