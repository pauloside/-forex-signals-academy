import { ChevronDown } from "lucide-react"
import { Eyebrow, SectionTitle } from "@/components/ui/section-heading"

const questions = [
  {
    q: "What is ForexElite?",
    a: "ForexElite is a planned Forex signals and trading education platform. It brings together market analysis, learning resources and a community for people who want to understand the markets and develop a more disciplined approach.",
  },
  {
    q: "Can I join if I am completely new to trading?",
    a: "Yes. The academy is intended to support beginners as well as developing traders. Start with the fundamentals and take time to understand risk before placing trades.",
  },
  {
    q: "How do the trading signals work?",
    a: "Signals are intended to include the market or currency pair, the trade idea, entry area, stop-loss level, take-profit targets and a short explanation. Any examples shown on this website are illustrative and are not live recommendations.",
  },
  {
    q: "Where will I receive signals and market updates?",
    a: "Signal delivery and community updates are planned through Telegram. Official community links will be published here once the channels are ready.",
  },
  {
    q: "What is the difference between the free community and VIP membership?",
    a: "The free community is intended for general market updates, educational content and discussion. VIP membership is planned to include premium signals, more detailed analysis and additional resources. Final benefits and fees will be published before enrolment opens.",
  },
  {
    q: "Do you guarantee profits or successful trades?",
    a: "No. Forex trading involves substantial risk and losses are possible. No signal, course or mentorship can guarantee a result. Only trade with money you can afford to lose and make your own informed decisions.",
  },
  {
    q: "Do I need a broker account to use the academy?",
    a: "You can use educational materials to learn without opening a live trading account. If you later choose to trade, research any broker independently and understand its fees, regulation and risks.",
  },
  {
    q: "How can I ask about courses, mentorship or membership?",
    a: "Use the contact or community links once they are published. Course availability, mentorship schedules, payment methods and membership prices will be confirmed before bookings or payments are accepted.",
  },
]

export function Faq() {
  return (
    <section id="faq" className="bg-background py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div data-reveal className="flex flex-col gap-6">
          <Eyebrow>Frequently Asked Questions</Eyebrow>
          <SectionTitle>
            A little more <span className="italic text-brown">clarity.</span>
          </SectionTitle>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground">
            New to Forex or curious about how the platform works? Here are answers to some common questions.
          </p>
        </div>
        <div data-stagger className="divide-y divide-border border-y border-border">
          {questions.map(({ q, a }, index) => (
            <details key={q} className="group py-5" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-1 text-left font-serif text-xl font-medium text-foreground marker:content-none md:text-2xl [&::-webkit-details-marker]:hidden">
                <span>{q}</span>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border text-brown transition-transform duration-300 group-open:rotate-180">
                  <ChevronDown className="size-4" aria-hidden="true" />
                </span>
              </summary>
              <p className="max-w-2xl pb-2 pr-12 pt-4 text-sm leading-7 text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
