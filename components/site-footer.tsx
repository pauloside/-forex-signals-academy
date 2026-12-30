import Link from "next/link"
import { Logo } from "@/components/logo"
import { siteConfig } from "@/lib/site-config"

export function SiteFooter() {
  return (
    <footer className="border-t border-navy-foreground/10 bg-navy text-navy-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-5 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            <Logo tone="light" />
            <p className="max-w-xs text-sm leading-relaxed text-navy-foreground/60">{siteConfig.description}</p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Explore</h2>
            <ul className="flex flex-col gap-3">
              {siteConfig.footerNav.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-navy-foreground/75 transition-colors hover:text-gold-pale">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Legal</h2>
            <ul className="flex flex-col gap-3">
              {siteConfig.legal.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-navy-foreground/75 transition-colors hover:text-gold-pale">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Follow</h2>
            <ul className="flex flex-wrap gap-2">
              {siteConfig.social.map((s) => (
                <li key={s.label}>
                  <Link
                    href={s.href}
                    className="inline-flex rounded-full border border-navy-foreground/15 px-4 py-2 text-xs font-medium text-navy-foreground/75 transition-colors hover:border-gold hover:text-gold-pale"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="text-xs text-navy-foreground/45">Social links are placeholders.</p>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-navy-foreground/10 pt-8 text-xs leading-relaxed text-navy-foreground/55 md:flex-row md:items-center md:justify-between">
          <p className="font-medium text-navy-foreground/75">{siteConfig.riskStatement}</p>
          <p>
            {"\u00A9"} {siteConfig.name}. Educational content only — not financial advice.
          </p>
        </div>
      </div>
    </footer>
  )
}
