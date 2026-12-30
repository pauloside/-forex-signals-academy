import type { ReactNode } from "react"

export function Eyebrow({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <p
      className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] ${
        tone === "light" ? "text-gold" : "text-brown"
      }`}
    >
      <span aria-hidden="true" className="h-px w-8 bg-gold" />
      {children}
    </p>
  )
}

export function SectionTitle({
  children,
  tone = "dark",
  className = "",
}: {
  children: ReactNode
  tone?: "dark" | "light"
  className?: string
}) {
  return (
    <h2
      className={`font-serif text-4xl font-medium leading-[1.05] tracking-tight text-balance md:text-5xl lg:text-6xl ${
        tone === "light" ? "text-navy-foreground" : "text-foreground"
      } ${className}`}
    >
      {children}
    </h2>
  )
}
