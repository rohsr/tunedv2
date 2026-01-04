"use client"

import { GL } from "@/components/gl"

export function About() {
  return (
    <section id="about" className="relative min-h-screen bg-background py-24 px-4 flex items-center justify-center">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="blur-md">
          <GL hovering={false} />
        </div>
      </div>

      <div className="container max-w-4xl relative z-10">
        <h2 className="font-sentient text-5xl md:text-6xl font-light mb-12 text-foreground">About Us</h2>
        <div className="space-y-6 font-mono text-lg text-foreground/80">
          <p>
            Tuned is a creative hub dedicated to discovering and nurturing exceptional musical talent. We're committed
            to empowering creators with the tools, resources, and community they need to thrive in the modern music
            industry.
          </p>
          <p>
            Our platform connects talented artists, producers, and engineers—creating a seamless ecosystem for
            collaboration, growth, and creative excellence. Whether you're a seasoned professional or an emerging
            artist, we provide the space to develop your craft.
          </p>
          <p>
            Built on transparency, innovation, and artistic integrity, we're revolutionizing how creators build
            sustainable careers while maintaining creative control and ownership of their work.
          </p>
        </div>
      </div>
    </section>
  )
}
