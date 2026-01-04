"use client"

import { GL } from "./gl"
import { Instagram, Youtube } from "lucide-react"

export function Hero() {
  return (
    <div className="flex flex-col h-svh justify-between relative z-10">
      <GL hovering={false} />

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-center mb-16">
          <h1
            className="text-6xl md:text-7xl font-bold text-foreground mb-2"
            style={{
              fontFamily: "var(--font-oswald), sans-serif",
              fontWeight: 700,
              letterSpacing: "0.1em",
            }}
          >
            TUNED MUSIC GROUP
          </h1>
          <p
            className="text-sm md:text-base text-foreground/70 tracking-widest mt-4"
            style={{
              fontFamily: "var(--font-oswald), sans-serif",
              fontWeight: 400,
              letterSpacing: "0.2em",
            }}
          >
            SOUNDING THE FUTURE BY MUSIC...
          </p>
        </div>

        <div className="absolute bottom-12 flex gap-8">
          <a
            href="https://www.instagram.com/tuned.collective/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/60 hover:text-yellow-400 transition-colors duration-300"
          >
            <span className="sr-only">Instagram</span>
            <Instagram className="w-6 h-6" />
          </a>
          <a
            href="https://www.youtube.com/@tuned"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/60 hover:text-yellow-400 transition-colors duration-300"
          >
            <span className="sr-only">YouTube</span>
            <Youtube className="w-6 h-6" />
          </a>
        </div>
      </div>
    </div>
  )
}
