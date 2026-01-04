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
            className="text-7xl md:text-8xl font-light text-foreground mb-4"
            style={{ fontFamily: "'Sentient', sans-serif" }}
          >
            Tuned
          </h1>
          <p
            className="text-xl md:text-2xl text-foreground/80"
            style={{ fontFamily: "'Sentient', sans-serif", fontWeight: 300 }}
          >
            Music Group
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
