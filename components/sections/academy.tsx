import Image from "next/image"
import { Play } from "lucide-react"
import { ButtonLink } from "@/components/ui/button-link"
import { Eyebrow, SectionTitle } from "@/components/ui/section-heading"

const tracks = [
  {
    title: "Trading Courses On-Demand",
    body: "Structured video lessons, from market foundations to advanced execution — learn at your own pace.",
    meta: "Self-paced",
    image: "/images/academy-courses.png",
    alt: "Laptop showing a trading course beside a notebook and coffee on a warm desk",
  },
  {
    title: "Live Mentorship Sessions",
    body: "Join scheduled sessions that break down market structure and trade planning in real time.",
    meta: "Live & recorded",
    image: "/images/academy-mentorship.png",
    alt: "An elegant study room set up for an online mentorship session",
  },
  {
    title: "Trading Ebooks & Resources",
    body: "Reference guides, checklists and journals designed to reinforce consistent, disciplined habits.",
    meta: "Library",
    image: "/images/academy-ebooks.png",
    alt: "Leather-bound trading books and a tablet arranged on a desk",
  },
]

export function Academy() {
  return (
    <section id="academy" className="bg-background py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 md:px-8">
        <div data-reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-6">
            <Eyebrow>Forex Academy</Eyebrow>
            <SectionTitle>
              Learn. Practice. <span className="italic text-brown">Master.</span>
            </SectionTitle>
            <p className="max-w-lg text-lg leading-relaxed text-muted-foreground text-pretty">
              An education built for every stage — welcoming to beginners and rigorous enough for experienced traders.
            </p>
          </div>
          <ButtonLink href="#pricing" variant="outline" arrow className="self-start md:self-auto">
            Explore the Academy
          </ButtonLink>
        </div>

        <ul data-stagger className="grid gap-8 md:grid-cols-3">
          {tracks.map((t) => (
            <li key={t.title} className="group flex flex-col gap-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-cream">
                <Image
                  src={t.image || "/placeholder.svg"}
                  alt={t.alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-navy/15 transition-colors duration-500 group-hover:bg-navy/30" />
                <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground backdrop-blur">
                  {t.meta}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-background/60 bg-background/20 text-background backdrop-blur-md transition-[scale,background-color,color,border-color] duration-500 group-hover:scale-110 group-hover:border-gold group-hover:bg-gold group-hover:text-navy"
                >
                  <Play className="ml-0.5 size-5 fill-current" />
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-serif text-2xl font-medium text-foreground">{t.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{t.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
