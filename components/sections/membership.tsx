import { Check } from "lucide-react"
import { ButtonLink } from "@/components/ui/button-link"
import { Eyebrow, SectionTitle } from "@/components/ui/section-heading"

export function Membership() {
  return (
    <section id="pricing" className="bg-cream py-24 md:py-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5 md:px-8">
        <div data-reveal className="flex flex-col items-center gap-6 text-center">
          <Eyebrow>Membership</Eyebrow>
          <SectionTitle>
            Choose how you want to <span className="italic text-brown">grow.</span>
          </SectionTitle>
        </div>

        <div data-stagger className="grid gap-6 md:grid-cols-2">
          <article className="flex flex-col gap-8 rounded-xl border border-border bg-background p-8 md:p-10">
            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brown">Free Community</p>
              <h3 className="font-serif text-4xl font-medium text-foreground">Begin with clarity.</h3>
              <p className="leading-relaxed text-muted-foreground">
                A welcoming place to follow the markets, learn the fundamentals and connect with fellow traders.
              </p>
            </div>
            <ul className="flex flex-col gap-4 border-t border-border pt-8">
              {["Market updates", "Educational content", "Community access"].map((f) => (
                <li key={f} className="flex items-center gap-3 font-medium text-foreground">
                  <span className="flex size-6 items-center justify-center rounded-full bg-cream text-brown">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <ButtonLink href="#contact" variant="outline" className="mt-auto">
              Join Free Community
            </ButtonLink>
          </article>

          <article className="relative flex flex-col gap-8 overflow-hidden rounded-xl bg-navy p-8 text-navy-foreground shadow-[0_40px_80px_-40px_rgb(16_29_50/0.8)] md:p-10">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">VIP Membership</p>
                <span className="rounded-full border border-gold/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-pale">
                  Premium
                </span>
              </div>
              <h3 className="font-serif text-4xl font-medium">Trade with depth.</h3>
              <p className="leading-relaxed text-navy-foreground/70">
                For committed traders who want detailed analysis and premium resources. Plan details are announced to
                members on enquiry.
              </p>
            </div>
            <ul className="flex flex-col gap-4 border-t border-navy-foreground/10 pt-8">
              {["Premium signals", "In-depth analysis", "Exclusive resources"].map((f) => (
                <li key={f} className="flex items-center gap-3 font-medium">
                  <span className="flex size-6 items-center justify-center rounded-full bg-gold text-navy">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <ButtonLink href="#contact" variant="gold" arrow className="mt-auto">
              Request VIP Access
            </ButtonLink>
          </article>
        </div>
      </div>
    </section>
  )
}
