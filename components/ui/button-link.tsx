import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { ReactNode } from "react"

type Variant = "primary" | "outline" | "gold" | "outline-light"

const variants: Record<Variant, string> = {
  primary: "bg-navy text-navy-foreground hover:bg-foreground shadow-[0_10px_30px_-12px_rgb(16_29_50/0.6)]",
  outline: "border border-foreground/20 text-foreground hover:border-foreground/50 hover:bg-card/60",
  gold: "bg-gold text-navy hover:bg-gold-pale shadow-[0_10px_30px_-12px_rgb(197_164_109/0.7)]",
  "outline-light": "border border-navy-foreground/25 text-navy-foreground hover:border-gold hover:text-gold-pale",
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = false,
  className = "",
}: {
  href: string
  children: ReactNode
  variant?: Variant
  arrow?: boolean
  className?: string
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-[translate,background-color,color,border-color,box-shadow] duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${variants[variant]} ${className}`}
    >
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </Link>
  )
}
