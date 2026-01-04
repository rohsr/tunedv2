"use client"

import { useState, useEffect } from "react"

interface CreatorCard {
  name: string
  role: string
  image: string
}

const creators: CreatorCard[] = [
  { name: "Alex Rivera", role: "Producer", image: "/music-producer-studio.png" },
  { name: "Jazz Coleman", role: "Artist", image: "/jazz-musician.png" },
  { name: "Luna Styles", role: "Songwriter", image: "/songwriter.png" },
  { name: "Marcus Flow", role: "Engineer", image: "/sound-engineer.png" },
  { name: "Nora Echo", role: "Vocalist", image: "/vocalist-recording.jpg" },
]

export function Creators() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  useEffect(() => {
    if (!isAutoPlay) return
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % creators.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [isAutoPlay])

  const handlePrev = () => {
    setIsAutoPlay(false)
    setActiveIndex((prev) => (prev - 1 + creators.length) % creators.length)
  }

  const handleNext = () => {
    setIsAutoPlay(false)
    setActiveIndex((prev) => (prev + 1) % creators.length)
  }

  return (
    <section
      id="creators"
      className="relative z-20 min-h-screen bg-background py-24 px-4 flex flex-col items-center justify-center"
    >
      <div className="container max-w-6xl">
        <h2 className="font-sentient text-5xl md:text-6xl font-light mb-20 text-center text-foreground">
          Featured Creators
        </h2>

        <div className="relative h-[500px] overflow-hidden rounded-2xl">
          <div className="flex h-full relative">
            {/* Left Column - Previous */}
            <div className="w-1/3 opacity-40 scale-95 transition-all duration-500">
              <div className="relative h-full overflow-hidden rounded-xl">
                <img
                  src={creators[(activeIndex - 1 + creators.length) % creators.length].image || "/placeholder.svg"}
                  alt={creators[(activeIndex - 1 + creators.length) % creators.length].name}
                  className="w-full h-full object-cover blur-sm"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />
              </div>
            </div>

            {/* Center Column - Active */}
            <div className="w-1/3 px-4 transition-all duration-500">
              <div className="relative h-full overflow-hidden rounded-xl shadow-2xl">
                <img
                  src={creators[activeIndex].image || "/placeholder.svg"}
                  alt={creators[activeIndex].name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/90" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl font-semibold text-foreground mb-1">{creators[activeIndex].name}</h3>
                  <p className="text-primary text-sm">{creators[activeIndex].role}</p>
                </div>
              </div>
            </div>

            {/* Right Column - Next */}
            <div className="w-1/3 opacity-40 scale-95 transition-all duration-500">
              <div className="relative h-full overflow-hidden rounded-xl">
                <img
                  src={creators[(activeIndex + 1) % creators.length].image || "/placeholder.svg"}
                  alt={creators[(activeIndex + 1) % creators.length].name}
                  className="w-full h-full object-cover blur-sm"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-8 mt-12">
          <button
            onClick={handlePrev}
            className="w-12 h-12 rounded-full border border-foreground/30 hover:border-primary hover:bg-primary/10 transition-all duration-300 flex items-center justify-center text-foreground"
          >
            ←
          </button>

          {/* Progress Indicator */}
          <div className="flex items-center gap-2">
            {creators.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setIsAutoPlay(false)
                  setActiveIndex(idx)
                }}
                className={`transition-all duration-300 ${
                  idx === activeIndex
                    ? "w-8 h-2 bg-primary rounded-full"
                    : "w-2 h-2 bg-foreground/30 rounded-full hover:bg-foreground/60"
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="w-12 h-12 rounded-full border border-foreground/30 hover:border-primary hover:bg-primary/10 transition-all duration-300 flex items-center justify-center text-foreground"
          >
            →
          </button>
        </div>

        {/* Counter */}
        <div className="text-center mt-8 text-foreground/60 font-mono text-sm">
          {String(activeIndex + 1).padStart(2, "0")} / {String(creators.length).padStart(2, "0")}
        </div>
      </div>
    </section>
  )
}
