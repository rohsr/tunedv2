"use client"

import Link from "next/link"
import { BlurredBackground } from "@/components/blurred-background"

export default function AdminDashboard() {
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

          <h1 className="text-4xl font-semibold text-foreground mb-12">Admin Dashboard</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Card 1 */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
              <div className="text-primary text-sm font-mono mb-2">TOTAL CREATORS</div>
              <div className="text-3xl font-semibold text-foreground mb-2">127</div>
              <p className="text-foreground/60 text-sm">Active creators</p>
            </div>

            {/* Card 2 */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
              <div className="text-primary text-sm font-mono mb-2">TOTAL TRACKS</div>
              <div className="text-3xl font-semibold text-foreground mb-2">1.2K</div>
              <p className="text-foreground/60 text-sm">Tracks on platform</p>
            </div>

            {/* Card 3 */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
              <div className="text-primary text-sm font-mono mb-2">TOTAL REVENUE</div>
              <div className="text-3xl font-semibold text-foreground mb-2">$48K</div>
              <p className="text-foreground/60 text-sm">Monthly revenue</p>
            </div>

            {/* Card 4 */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
              <div className="text-primary text-sm font-mono mb-2">GROWTH</div>
              <div className="text-3xl font-semibold text-primary mb-2">+24%</div>
              <p className="text-foreground/60 text-sm">Month over month</p>
            </div>
          </div>

          {/* Management Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Creator Management */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
              <h2 className="text-xl font-semibold text-foreground mb-6">Creator Requests</h2>
              <div className="space-y-4">
                {[
                  { name: "Artist Name 1", status: "Pending" },
                  { name: "Artist Name 2", status: "Pending" },
                  { name: "Artist Name 3", status: "Approved" },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <div>
                      <p className="text-foreground">{item.name}</p>
                      <p className={`text-sm ${item.status === "Pending" ? "text-yellow-400" : "text-green-400"}`}>
                        {item.status}
                      </p>
                    </div>
                    <button className="px-3 py-1 text-sm bg-primary/20 text-primary rounded hover:bg-primary/30 transition-colors">
                      Review
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Platform Stats */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
              <h2 className="text-xl font-semibold text-foreground mb-6">Platform Health</h2>
              <div className="space-y-4">
                {[
                  { label: "Server Status", value: "Optimal" },
                  { label: "API Uptime", value: "99.98%" },
                  { label: "Last Backup", value: "2 hours ago" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <p className="text-foreground/80">{item.label}</p>
                    <p className="font-mono text-foreground text-sm">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
