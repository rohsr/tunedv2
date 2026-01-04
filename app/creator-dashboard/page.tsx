"use client"

import Link from "next/link"
import { BlurredBackground } from "@/components/blurred-background"

export default function CreatorDashboard() {
  return (
    <>
      <BlurredBackground />
      <div className="min-h-screen bg-background/30 relative z-10 pt-24">
        <div className="container max-w-7xl">
          <div className="mb-8">
            <Link href="/" className="text-primary hover:text-primary/80 transition-colors text-sm font-mono">
              ← Back to Home
            </Link>
          </div>

          <h1 className="text-4xl font-semibold text-foreground mb-12">Creator Dashboard</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* Card 1 */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
              <div className="text-primary text-sm font-mono mb-2">UPLOADS</div>
              <div className="text-3xl font-semibold text-foreground mb-2">12</div>
              <p className="text-foreground/60 text-sm">Tracks uploaded this month</p>
            </div>

            {/* Card 2 */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
              <div className="text-primary text-sm font-mono mb-2">LISTENERS</div>
              <div className="text-3xl font-semibold text-foreground mb-2">2.4K</div>
              <p className="text-foreground/60 text-sm">Monthly active listeners</p>
            </div>

            {/* Card 3 */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
              <div className="text-primary text-sm font-mono mb-2">EARNINGS</div>
              <div className="text-3xl font-semibold text-foreground mb-2">$1.2K</div>
              <p className="text-foreground/60 text-sm">Revenue this month</p>
            </div>
          </div>

          {/* Activity Section */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
            <h2 className="text-xl font-semibold text-foreground mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {[
                { title: "New track published", time: "2 hours ago" },
                { title: "Playlist added", time: "5 hours ago" },
                { title: "Listener milestone reached", time: "1 day ago" },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <div>
                    <p className="text-foreground">{item.title}</p>
                    <p className="text-foreground/60 text-sm">{item.time}</p>
                  </div>
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
