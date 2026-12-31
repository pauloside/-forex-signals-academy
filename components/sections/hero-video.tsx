"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

const VIDEO_SRC = "/videos/forexelite-bull-hero.mp4"
const POSTER_SRC = "/images/hero-bull-globe.png"

export function HeroVideo() {
  const [motionAllowed, setMotionAllowed] = useState(false)

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean }
    }).connection

    const updatePlaybackPreference = () => {
      setMotionAllowed(!motionPreference.matches && !connection?.saveData)
    }

    updatePlaybackPreference()
    motionPreference.addEventListener("change", updatePlaybackPreference)

    return () => motionPreference.removeEventListener("change", updatePlaybackPreference)
  }, [])

  if (!motionAllowed) {
    return (
      <Image
        src={POSTER_SRC}
        alt="A sculptural gold bull beside a world globe, representing the global financial markets"
        fill
        priority
        sizes="100vw"
        className="hero-media-object"
      />
    )
  }

  return (
    <video
      className="hero-media-object"
      src={VIDEO_SRC}
      poster={POSTER_SRC}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      tabIndex={-1}
    />
  )
}
