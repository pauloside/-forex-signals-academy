import { ArrowUpRight, BookOpen, Compass, ShieldCheck } from "lucide-react"
import { Eyebrow, SectionTitle } from "@/components/ui/section-heading"

const pillars = [
  {
    number: "01",
    icon: Compass,
    title: "Context before action",
    body: "Explore the market conditions and technical reasoning behind an idea, rather than viewing a price level in isolation.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Risk stays in view",
    body: "Understand the role of entry areas, invalidation levels, targets and disciplined position planning.",
  },
  {
    number: "03",
    icon: BookOpen,
    title: "Learning beyond the chart",
    body: "Build your knowledge through structured courses, mentorship resources and a community for discussion.",
  },
]

export function Approach() {
  return (
    <section className="relative overflow-hidden bg-cream py-24 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-1/2 size-[34rem] -translate-y-1/2 rounded-full border border-gold/20" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-1/2 size-[24rem] -translate-y-1/2 rounded-full border border-gold/20" />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <div data-reveal className="flex flex-col items-start gap-7">
          <Eyebrow>The ForexElite Approach</Eyebrow>
          <SectionTitle>
            A signal is a starting point. <span className="italic text-brown">Understanding is the point.</span>
          </SectionTitle>
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground text-pretty">
            We bring market context, structured signal information and practical education together — so the process matters as much as the setup.
          </p>
          <a href="#academy" className="group mt-2 inline-flex items-center gap-3 border-b border-brown/40 pb-2 text-sm font-semibold text-brown transition-colors hover:border-brown">
            Explore the learning experience
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>

        <ol data-stagger className="flex flex-col">
          {pillars.map(({ number, icon: Icon, title, body }) => (
            <li key={number} className="grid grid-cols-[3.5rem_1fr] gap-5 border-t border-foreground/15 py-7 last:border-b md:grid-cols-[4.5rem_1fr] md:gap-7 md:py-9">
              <span className="pt-1 font-mono text-xs tracking-[0.18em] text-brown/65">{number}</span>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-full border border-gold/50 text-brown">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-serif text-2xl font-medium text-foreground md:text-3xl">{title}</h3>
                </div>
                <p className="max-w-lg leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
