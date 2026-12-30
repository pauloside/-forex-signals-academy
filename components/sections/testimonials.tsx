import { Eyebrow, SectionTitle } from "@/components/ui/section-heading"

const placeholders = [
  {
    quote:
      "The lessons finally helped me understand why a setup matters, not just where to click. My approach feels far more structured now.",
    name: "Member Name",
    detail: "Community member · Location",
  },
  {
    quote:
      "What I value most is the emphasis on risk and preparation. The analysis behind each idea has changed how I plan my week.",
    name: "Member Name",
    detail: "VIP member · Location",
  },
  {
    quote:
      "A calm, professional community. The mentorship sessions are clear and patient, especially for someone starting out.",
    name: "Member Name",
    detail: "Academy student · Location",
  },
]

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="bg-background py-24 md:py-32">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 md:px-8">
        <div data-reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-6">
            <Eyebrow>Member Voices</Eyebrow>
            <SectionTitle>
              <span id="testimonials-title">
                Words from our <span className="italic text-brown">community.</span>
              </span>
            </SectionTitle>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Placeholder content shown for layout purposes. Replace with verified member testimonials before launch.
          </p>
        </div>

        <ul data-stagger className="grid gap-6 md:grid-cols-3">
          {placeholders.map((t, i) => (
            <li key={i}>
              <figure className="flex h-full flex-col gap-8 rounded-xl border border-border bg-card p-8">
                <div className="flex items-center justify-between">
                  <span aria-hidden="true" className="font-serif text-6xl leading-none text-gold">
                    {"\u201C"}
                  </span>
                  <span className="rounded-full border border-dashed border-brown/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-brown">
                    Placeholder
                  </span>
                </div>
                <blockquote className="flex-1 font-serif text-xl leading-snug text-foreground text-pretty md:text-2xl">
                  {t.quote}
                </blockquote>
                <figcaption className="flex items-center gap-4 border-t border-border pt-6">
                  <span aria-hidden="true" className="flex size-11 items-center justify-center rounded-full bg-cream text-sm font-semibold text-brown">
                    MN
                  </span>
                  <span className="flex flex-col">
                    <span className="font-semibold text-foreground">{t.name}</span>
                    <span className="text-sm text-muted-foreground">{t.detail}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
