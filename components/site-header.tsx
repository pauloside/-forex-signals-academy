"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Logo } from "@/components/logo"
import { ButtonLink } from "@/components/ui/button-link"
import { siteConfig } from "@/lib/site-config"

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const solid = scrolled || open

  return (
    <header
      data-nav
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
        solid
          ? "border-border bg-background/92 text-foreground shadow-[0_8px_32px_-24px_rgb(16_29_50/0.45)] backdrop-blur-xl"
          : "border-white/10 bg-[#081321]/35 text-[#F7F2EA] backdrop-blur-lg"
      }`}
    >
      <div className="mx-auto flex h-[5.25rem] max-w-7xl items-center justify-between px-5 md:px-8">
        <Logo tone={solid ? "dark" : "light"} />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {siteConfig.nav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`relative text-[12px] font-semibold tracking-wide transition-colors after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                    solid ? "text-foreground/75 hover:text-foreground" : "text-white/75 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href="#pricing" variant={solid ? "primary" : "gold"} className="px-6 py-3">
            Join Community
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className={`flex size-11 items-center justify-center rounded-full border transition-colors lg:hidden ${
            solid ? "border-border text-foreground" : "border-white/25 text-white"
          }`}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="border-t border-border bg-background/95 text-foreground backdrop-blur-xl lg:hidden"
      >
        <nav aria-label="Mobile" className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-6">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-border py-4 font-serif text-2xl text-foreground"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-6" onClick={() => setOpen(false)}>
            <ButtonLink href="#pricing" className="w-full">
              Join Community
            </ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  )
}
