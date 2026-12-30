import { ButtonLink } from "@/components/ui/button-link"
import { Eyebrow } from "@/components/ui/section-heading"

export function FinalCta() {
  return (
    <section id="contact" className="relative overflow-hidden bg-navy py-28 text-navy-foreground md:py-40">
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 300"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-48 w-full opacity-40 md:h-64"
      >
        <path
          data-chart-line
          d="M0 260 L80 248 L150 255 L220 230 L300 236 L370 205 L440 214 L520 180 L600 190 L680 150 L760 162 L840 120 L920 132 L1000 92 L1080 100 L1200 52"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div data-reveal className="relative mx-auto flex max-w-3xl flex-col items-center gap-8 px-5 text-center md:px-8">
        <Eyebrow tone="light">Join Us</Eyebrow>
        <h2 className="font-serif text-5xl font-medium leading-[1.02] tracking-tight text-balance md:text-6xl lg:text-7xl">
          Your next chapter in trading <span className="italic text-gold">starts here.</span>
        </h2>
        <p className="max-w-lg text-lg leading-relaxed text-navy-foreground/70 text-pretty">
          Join a community built on knowledge, discipline and long-term growth.
        </p>
        <ButtonLink href="#pricing" variant="gold" arrow>
          Join Our Community
        </ButtonLink>
      </div>
    </section>
  )
}
