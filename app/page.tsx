import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/sections/hero"
import { Mission } from "@/components/sections/mission"
import { Markets } from "@/components/sections/markets"
import { Signals } from "@/components/sections/signals"
import { Academy } from "@/components/sections/academy"
import { Membership } from "@/components/sections/membership"
import { Testimonials } from "@/components/sections/testimonials"
import { Faq } from "@/components/sections/faq"
import { FinalCta } from "@/components/sections/final-cta"
import { SiteFooter } from "@/components/site-footer"
import { PageAnimations } from "@/components/motion/page-animations"

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Mission />
        <Markets />
        <Signals />
        <Academy />
        <Membership />
        <Testimonials />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <PageAnimations />
    </>
  )
}
