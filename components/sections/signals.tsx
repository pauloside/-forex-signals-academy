import { Check, Info } from "lucide-react"
import { CandlestickChart } from "@/components/candlestick-chart"
import { ButtonLink } from "@/components/ui/button-link"
import { Eyebrow, SectionTitle } from "@/components/ui/section-heading"

const sample = [
  { label: "Entry Price", value: "2,415.50", tone: "entry" as const, short: "Entry", num: 2415.5 },
  { label: "Stop Loss", value: "2,398.00", tone: "stop" as const, short: "SL", num: 2398 },
  { label: "Take Profit 1", value: "2,440.00", tone: "target" as const, short: "TP1", num: 2440 },
  { label: "Take Profit 2", value: "2,465.00", tone: "target" as const, short: "TP2", num: 2465 },
]

const includes = [
  "Clear entry, stop loss and staged targets",
  "The analysis and reasoning behind each idea",
  "Risk guidance suited to disciplined position sizing",
]

export function Signals() {
  return (
    <section id="signals" className="relative overflow-hidden bg-navy py-24 text-navy-foreground md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div data-reveal className="flex flex-col gap-8">
          <Eyebrow tone="light">Trading Signals</Eyebrow>
          <SectionTitle tone="light">
            Precision begins with <span className="italic text-gold">preparation.</span>
          </SectionTitle>
          <p className="max-w-md text-lg leading-relaxed text-navy-foreground/70 text-pretty">
            Our signals are prepared through structured technical and fundamental analysis — designed to help you
            understand the market, not just follow it.
          </p>
          <ul className="flex flex-col gap-4">
            {includes.map((item) => (
              <li key={item} className="flex items-start gap-3 text-navy-foreground/85">
                <Check className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <div>
            <ButtonLink href="#pricing" variant="gold" arrow>
              Get Trading Signals
            </ButtonLink>
          </div>
        </div>

        <article
          data-reveal
          aria-labelledby="sample-signal-title"
          className="rounded-xl border border-navy-foreground/10 bg-navy-foreground/[0.03] p-5 shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)] md:p-7"
        >
          <header className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Sample Signal</p>
              <h3 id="sample-signal-title" className="font-serif text-4xl font-medium">
                XAU/USD
              </h3>
              <p className="text-sm text-navy-foreground/60">Gold vs US Dollar · H1 · Buy setup</p>
            </div>
            <span className="rounded-full border border-gold-bright/40 bg-gold-bright/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-bright">
              Illustrative only
            </span>
          </header>

          <div className="my-6 rounded-lg border border-navy-foreground/5 bg-navy p-3">
            <CandlestickChart levels={sample.map((s) => ({ label: `${s.short} ${s.value}`, value: s.num, tone: s.tone }))} />
          </div>

          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-navy-foreground/10 md:grid-cols-4">
            {sample.map((s) => (
              <div key={s.label} className="flex flex-col gap-1.5 bg-navy p-4">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-navy-foreground/55">{s.label}</dt>
                <dd className={`font-mono text-lg font-semibold tabular-nums ${s.tone === "stop" ? "text-[#d98b7a]" : s.tone === "target" ? "text-gold" : "text-gold-pale"}`}>
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-5 flex items-start gap-2.5 text-xs leading-relaxed text-navy-foreground/60">
            <Info className="mt-0.5 size-3.5 shrink-0 text-gold" aria-hidden="true" />
            All values above are sample figures for illustration. They are not live prices or trade recommendations,
            and do not imply any expected result.
          </p>
        </article>
      </div>
    </section>
  )
}
