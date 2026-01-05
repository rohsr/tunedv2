"use client"

import { GL } from "./gl"
import { Instagram, Youtube, Play, Sparkles, Zap } from "lucide-react"
import { useEffect, useState } from "react"

export function Hero() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="flex flex-col min-h-screen w-full">
      <GL hovering={false} />

      {/* Hero Section */}
      <div className="relative h-screen flex flex-col items-center justify-center px-4 sm:px-6 py-20 md:py-0 overflow-hidden">
        <div className="text-center mb-8 md:mb-16 z-10 animate-fade-in">
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-2 md:mb-4"
            style={{
              fontFamily: "var(--font-oswald), sans-serif",
              fontWeight: 700,
              letterSpacing: "0.1em",
              animation: "slideDown 0.8s ease-out",
            }}
          >
            TUNED MUSIC GROUP
          </h1>
          <p
            className="text-xs sm:text-sm md:text-base text-foreground/70 tracking-widest mt-3 md:mt-4"
            style={{
              fontFamily: "var(--font-oswald), sans-serif",
              fontWeight: 400,
              letterSpacing: "0.2em",
              animation: "slideUp 0.8s ease-out 0.1s both",
            }}
          >
            SOUNDING THE FUTURE BY MUSIC...
          </p>
        </div>

        {/* CTA Button */}
        <button
          className="mt-8 md:mt-12 px-8 md:px-12 py-3 md:py-4 bg-primary/20 backdrop-blur-md border border-primary/50 rounded-full hover:bg-primary/30 hover:border-primary transition-all duration-300 z-10"
          style={{
            animation: "slideUp 0.8s ease-out 0.2s both",
          }}
        >
          <a
            href="#features"
            className="flex items-center gap-2 text-foreground font-[family-name:var(--font-oswald)] text-sm md:text-base"
          >
            <Play size={16} className="fill-foreground" />
            Explore Now
          </a>
        </button>

        {/* Social Icons */}
        <div
          className="absolute bottom-8 sm:bottom-12 flex gap-6 sm:gap-8 z-10"
          style={{ animation: "fadeIn 1s ease-out 0.3s both" }}
        >
          <a
            href="https://www.instagram.com/tuned.collective/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/60 hover:text-primary transition-colors duration-300 hover:scale-110"
          >
            <span className="sr-only">Instagram</span>
            <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
          </a>
          <a
            href="https://www.youtube.com/@tuned"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/60 hover:text-primary transition-colors duration-300 hover:scale-110"
          >
            <span className="sr-only">YouTube</span>
            <Youtube className="w-5 h-5 sm:w-6 sm:h-6" />
          </a>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative w-full bg-background/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-24">
          {/* Features Section */}
          <section id="features" className="mb-16 md:mb-32">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 font-[family-name:var(--font-oswald)]">
                Why Choose Tuned
              </h2>
              <p className="text-sm sm:text-base text-foreground/70 max-w-2xl mx-auto font-[family-name:var(--font-inter)]">
                Empower your music career with cutting-edge tools, global reach, and complete ownership of your work.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {[
                {
                  icon: Sparkles,
                  title: "100% Ownership",
                  desc: "Keep all rights to your music. No royalty splits, no middlemen, just pure ownership.",
                },
                {
                  icon: Zap,
                  title: "Global Distribution",
                  desc: "Get your music on 300+ platforms across 150+ countries instantly.",
                },
                {
                  icon: Play,
                  title: "Real-Time Analytics",
                  desc: "Track streams, earnings, and audience insights with advanced analytics.",
                },
                {
                  icon: Sparkles,
                  title: "No Hidden Fees",
                  desc: "Transparent pricing with zero surprise charges or percentage cuts.",
                },
                {
                  icon: Zap,
                  title: "Fast Payouts",
                  desc: "Get paid monthly with reliable, fast payouts to your account.",
                },
                {
                  icon: Play,
                  title: "24/7 Support",
                  desc: "Round-the-clock assistance from our dedicated support team.",
                },
              ].map((feature, idx) => (
                <div
                  key={idx}
                  className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-primary/50 transition-all duration-300"
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${0.1 * idx}s both`,
                  }}
                >
                  <feature.icon className="w-8 h-8 md:w-10 md:h-10 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-lg md:text-xl font-bold text-foreground mb-3 font-[family-name:var(--font-oswald)]">
                    {feature.title}
                  </h3>
                  <p className="text-sm md:text-base text-foreground/70 font-[family-name:var(--font-inter)]">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 md:p-12 text-center mb-16 md:mb-32">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 font-[family-name:var(--font-oswald)]">
              Ready to Take Control?
            </h3>
            <p className="text-sm sm:text-base text-foreground/70 mb-8 font-[family-name:var(--font-inter)] max-w-2xl mx-auto">
              Join thousands of independent artists who trust Tuned to distribute and monetize their music.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-6 md:px-8 py-3 bg-primary text-background font-bold rounded-lg hover:bg-primary/90 transition-all duration-300 font-[family-name:var(--font-oswald)]">
                Get Started Now
              </button>
              <button className="px-6 md:px-8 py-3 border border-foreground/30 text-foreground rounded-lg hover:border-foreground/60 hover:bg-white/5 transition-all duration-300 font-[family-name:var(--font-oswald)]">
                Learn More
              </button>
            </div>
          </section>

          {/* FAQ Section */}
          <section>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-8 md:mb-12 font-[family-name:var(--font-oswald)] text-center">
              Frequently Asked
            </h2>
            <div className="space-y-4 md:space-y-6 max-w-3xl mx-auto">
              {[
                {
                  q: "How fast is the distribution?",
                  a: "Your music reaches all platforms within 24-48 hours of upload. Real-time syncing to all major DSPs.",
                },
                {
                  q: "What files can I upload?",
                  a: "MP3, WAV, FLAC, and AIFF formats up to 500MB per track. We support all professional audio formats.",
                },
                {
                  q: "Do I keep ownership?",
                  a: "100% yes. You retain complete ownership and can distribute elsewhere anytime.",
                },
                {
                  q: "When do I get paid?",
                  a: "Monthly payouts on the 15th. Track earnings real-time in your dashboard.",
                },
              ].map((faq, idx) => (
                <details
                  key={idx}
                  className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 cursor-pointer hover:bg-white/10 transition-all duration-300"
                >
                  <summary className="flex items-center justify-between font-bold text-foreground font-[family-name:var(--font-oswald)] text-base md:text-lg">
                    {faq.q}
                    <span className="transition-transform duration-300 group-open:rotate-180">▼</span>
                  </summary>
                  <p className="mt-4 text-sm md:text-base text-foreground/70 font-[family-name:var(--font-inter)]">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative bg-background/80 backdrop-blur-sm border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-8">
            <div>
              <h4 className="text-lg font-bold text-foreground mb-4 font-[family-name:var(--font-oswald)]">Tuned</h4>
              <p className="text-sm text-foreground/60 font-[family-name:var(--font-inter)]">
                Empower your music with complete ownership and global reach.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold text-foreground mb-4 font-[family-name:var(--font-oswald)]">Product</h4>
              <ul className="space-y-2 text-sm text-foreground/60 font-[family-name:var(--font-inter)]">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Distribution
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Analytics
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Sync Licensing
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold text-foreground mb-4 font-[family-name:var(--font-oswald)]">Company</h4>
              <ul className="space-y-2 text-sm text-foreground/60 font-[family-name:var(--font-inter)]">
                <li>
                  <a href="/" className="hover:text-primary transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/about" className="hover:text-primary transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold text-foreground mb-4 font-[family-name:var(--font-oswald)]">Connect</h4>
              <ul className="space-y-2 text-sm text-foreground/60 font-[family-name:var(--font-inter)]">
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    YouTube
                  </a>
                </li>
                <li>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    Twitter
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-sm text-foreground/50 font-[family-name:var(--font-inter)]">
            <p>&copy; 2026 Tuned Music Group. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  )
}
