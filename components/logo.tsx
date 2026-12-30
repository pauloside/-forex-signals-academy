import Link from "next/link"
import { siteConfig } from "@/lib/site-config"

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const text = tone === "light" ? "text-navy-foreground" : "text-foreground"
  return (
    <Link href="#home" className={`flex items-center gap-3 ${text}`} aria-label={`${siteConfig.name} home`}>
      <span className="flex size-10 items-center justify-center rounded-full border border-gold/70">
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
          <rect x="4" y="13" width="3" height="7" rx="0.6" className="fill-gold" />
          <rect x="10.5" y="9" width="3" height="11" rx="0.6" className="fill-gold" />
          <rect x="17" y="4" width="3" height="16" rx="0.6" className="fill-gold" />
        </svg>
      </span>
      <span className="font-serif text-2xl font-semibold tracking-tight">{siteConfig.name}</span>
    </Link>
  )
}
