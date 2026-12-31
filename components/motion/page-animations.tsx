"use client"

import { useLayoutEffect } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

/**
 * Declarative GSAP layer. Sections opt in with data attributes:
 * data-nav, data-hero-*, data-reveal, data-stagger, data-mask,
 * data-parallax, data-chart-line, data-candles.
 */
export function PageAnimations() {
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const mm = gsap.matchMedia()

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } })
      intro
        .from("[data-nav]", { yPercent: -100, autoAlpha: 0, duration: 0.9 })
        .fromTo(
          "[data-hero-media]",
          { clipPath: "inset(0% 0% 0% 100%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut" },
          0.1,
        )
        .from("[data-hero-media] img", { scale: 1.18, duration: 2.4, ease: "power2.out" }, 0.1)
        .from("[data-hero-eyebrow]", { y: 16, autoAlpha: 0, duration: 0.8 }, 0.45)
        .from("[data-hero-line]", { yPercent: 115, duration: 1.15, stagger: 0.14 }, 0.55)
        .from("[data-hero-fade]", { y: 22, autoAlpha: 0, duration: 0.9, stagger: 0.1 }, 1.05)

      // Let the hero artwork travel through the opening scene as the visitor scrolls.
      // The same scrubbed movement is enabled at desktop and mobile widths.
      const heroVisual = document.querySelector<HTMLElement>("[data-hero-scroll-visual]")
      const heroSection = document.querySelector<HTMLElement>(".hero-shell")
      if (heroVisual && heroSection) {
        gsap.to(heroVisual, {
          yPercent: 18,
          scale: 1.16,
          ease: "none",
          scrollTrigger: {
            trigger: heroSection,
            start: "top top",
            end: "bottom top",
            scrub: 1.15,
            invalidateOnRefresh: true,
          },
        })
      }

      const heroOrbit = document.querySelector<HTMLElement>("[data-hero-scroll-orbit]")
      if (heroOrbit && heroSection) {
        gsap.to(heroOrbit, {
          y: 110,
          rotation: 22,
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: heroSection,
            start: "top top",
            end: "bottom top",
            scrub: 1.4,
            invalidateOnRefresh: true,
          },
        })
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 40,
          autoAlpha: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        })
      })

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        gsap.from(group.children, {
          y: 48,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: group, start: "top 85%", once: true },
        })
      })

      gsap.utils.toArray<HTMLElement>("[data-mask]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.4,
            ease: "expo.inOut",
            scrollTrigger: { trigger: el, start: "top 82%", once: true },
          },
        )
      })

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          },
        )
      })

      gsap.utils.toArray<SVGPathElement>("[data-chart-line]").forEach((path) => {
        const length = path.getTotalLength()
        gsap.fromTo(
          path,
          { strokeDasharray: length, strokeDashoffset: length },
          {
            strokeDashoffset: 0,
            duration: 2.2,
            ease: "power2.inOut",
            scrollTrigger: { trigger: path.closest("svg"), start: "top 85%", once: true },
          },
        )
      })

      gsap.utils.toArray<SVGGElement>("[data-candles]").forEach((group) => {
        gsap.from(group.children, {
          scaleY: 0,
          transformOrigin: "50% 50%",
          duration: 0.6,
          stagger: 0.035,
          ease: "power2.out",
          scrollTrigger: { trigger: group.closest("svg"), start: "top 85%", once: true },
        })
      })
    })

    // Fonts and images shift layout after first paint; re-measure trigger positions once settled.
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener("load", refresh)
    const resizeObserver = new ResizeObserver(() => ScrollTrigger.refresh())
    resizeObserver.observe(document.body)

    return () => {
      window.removeEventListener("load", refresh)
      resizeObserver.disconnect()
      mm.revert()
    }
  }, [])

  return null
}
