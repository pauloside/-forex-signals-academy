import Image from "next/image"
import { BookOpen, Crosshair, Globe2 } from "lucide-react"
import { Eyebrow, SectionTitle } from "@/components/ui/section-heading"

const principles = [
  {
    icon: Crosshair,
    title: "Accurate Signals Based on Analysis",
    body: "Every idea is grounded in technical structure and macro context, with clearly defined risk parameters.",
  },
  {
    icon: BookOpen,
    title: "Comprehensive Trading Education",
    body: "Structured learning paths that take you from market fundamentals to disciplined execution.",
  },
  {
    icon: Globe2,
    title: "A Growing Global Community",
    body: "Traders from around the world sharing perspective, accountability and steady progress.",
  },
]

export function Mission() {
  return (
    <section id="mission" className="bg-cream py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        <div data-mask className="relative aspect-[4/5] overflow-hidden rounded-xl md:aspect-[5/4] lg:aspect-[4/5]">
          <div data-parallax className="absolute inset-x-0 -inset-y-[8%]">
            <Image
              src="/images/workstation.png"
              alt="A refined trading workstation with a monitor displaying an illustrative candlestick chart"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <p className="absolute bottom-4 left-4 rounded-full bg-navy/80 px-3 py-1.5 text-[11px] font-medium tracking-wide text-navy-foreground backdrop-blur">
            Chart shown is illustrative
          </p>
        </div>

        <div className="flex flex-col gap-8">
          <div data-reveal className="flex flex-col gap-6">
            <Eyebrow>Our Mission</Eyebrow>
            <SectionTitle>
              Knowledge. Discipline. <span className="italic text-brown">Profitability.</span>
            </SectionTitle>
            <p className="max-w-lg text-lg leading-relaxed text-muted-foreground text-pretty">
              We bring together carefully prepared Forex signals, practical trading education and a supportive
              community — so you can understand the reasoning behind every move and build the discipline that
              long-term trading demands.
            </p>
          </div>

          <ul data-stagger className="flex flex-col">
            {principles.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-5 border-t border-foreground/10 py-6 last:border-b">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-background text-brown">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-serif text-2xl font-medium text-foreground">{title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
