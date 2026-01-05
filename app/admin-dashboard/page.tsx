"use client"

import Link from "next/link"
import { BlurredBackground } from "@/components/blurred-background"
import { useState } from "react"
import { Users, Music, TrendingUp, DollarSign, FileCheck, Settings, Eye, BarChart3 } from "lucide-react"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const tabs = [
    { id: "overview", label: "Admin Overview", icon: Eye },
    { id: "artists", label: "Artist Management", icon: Users },
    { id: "review", label: "Music Review Pipeline", icon: FileCheck },
    { id: "contracts", label: "Contract Engine", icon: Music },
    { id: "financials", label: "Financials", icon: DollarSign },
    { id: "settings", label: "Platform Settings", icon: Settings },
  ]

  return (
    <>
      <BlurredBackground />
      <div className="min-h-screen bg-background/30 relative z-10 pt-24">
        <div className="container max-w-7xl">
          <div className="mb-8 flex justify-between items-center">
            <div>
              <Link href="/" className="text-primary hover:text-primary/80 transition-colors text-sm">
                ← Back to Home
              </Link>
              <h1 className="text-5xl font-bold text-foreground mt-4 font-[family-name:var(--font-impact)]">
                Admin Dashboard
              </h1>
            </div>
            <div className="text-right">
              <p className="text-foreground/60 text-sm">Admin Control Panel</p>
              <p className="text-foreground font-[family-name:var(--font-antonio)]">System Status: Optimal</p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 mb-8 overflow-x-auto pb-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-[family-name:var(--font-antonio)] text-sm transition-all duration-300 whitespace-nowrap ${
                    activeTab === tab.id
                      ? "bg-primary/20 text-primary border border-primary"
                      : "bg-white/5 text-foreground/60 border border-white/10 hover:bg-white/10"
                  }`}
                >
                  <Icon size={16} />
                  {tab.label}
                </button>
              )
            })}
          </div>

          {/* ADMIN OVERVIEW TAB */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
                  <Users className="w-8 h-8 text-primary mb-4" />
                  <div className="text-primary text-xs font-[family-name:var(--font-antonio)] mb-2 uppercase tracking-wide">
                    Total Creators
                  </div>
                  <div className="text-3xl font-bold text-foreground font-[family-name:var(--font-impact)]">342</div>
                  <p className="text-foreground/60 text-xs mt-2">Active on platform</p>
                </div>

                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
                  <Music className="w-8 h-8 text-primary mb-4" />
                  <div className="text-primary text-xs font-[family-name:var(--font-antonio)] mb-2 uppercase tracking-wide">
                    Total Tracks
                  </div>
                  <div className="text-3xl font-bold text-foreground font-[family-name:var(--font-impact)]">5.2K</div>
                  <p className="text-foreground/60 text-xs mt-2">On platform</p>
                </div>

                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
                  <TrendingUp className="w-8 h-8 text-primary mb-4" />
                  <div className="text-primary text-xs font-[family-name:var(--font-antonio)] mb-2 uppercase tracking-wide">
                    Growth
                  </div>
                  <div className="text-3xl font-bold text-green-400 font-[family-name:var(--font-impact)]">+32%</div>
                  <p className="text-foreground/60 text-xs mt-2">Month over month</p>
                </div>

                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
                  <DollarSign className="w-8 h-8 text-primary mb-4" />
                  <div className="text-primary text-xs font-[family-name:var(--font-antonio)] mb-2 uppercase tracking-wide">
                    Total Revenue
                  </div>
                  <div className="text-3xl font-bold text-foreground font-[family-name:var(--font-impact)]">$187K</div>
                  <p className="text-foreground/60 text-xs mt-2">This month</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6 font-[family-name:var(--font-impact)]">
                    Pending Submissions
                  </h2>
                  <div className="space-y-4">
                    {[
                      { artist: "Luna Studio", tracks: 3, submissionDate: "Jan 18, 2025" },
                      { artist: "Neon Collective", tracks: 2, submissionDate: "Jan 17, 2025" },
                      { artist: "Echo Records", tracks: 5, submissionDate: "Jan 16, 2025" },
                    ].map((sub, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                      >
                        <div>
                          <p className="text-foreground font-[family-name:var(--font-antonio)]">{sub.artist}</p>
                          <p className="text-foreground/60 text-xs font-[family-name:var(--font-antonio)]">
                            {sub.tracks} tracks • {sub.submissionDate}
                          </p>
                        </div>
                        <button className="px-3 py-1 text-sm bg-primary/20 text-primary hover:bg-primary/30 rounded transition-colors font-[family-name:var(--font-antonio)]">
                          Review
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6 font-[family-name:var(--font-impact)]">
                    New Creators
                  </h2>
                  <div className="space-y-4">
                    {[
                      { name: "Alex Rivera", joinDate: "Today", status: "Pending KYC" },
                      { name: "Sofia Blake", joinDate: "2 days ago", status: "Verified" },
                      { name: "Marcus Webb", joinDate: "1 week ago", status: "Verified" },
                    ].map((creator, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                      >
                        <div>
                          <p className="text-foreground font-[family-name:var(--font-antonio)]">{creator.name}</p>
                          <p className="text-foreground/60 text-xs font-[family-name:var(--font-antonio)]">
                            {creator.joinDate}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded text-xs font-[family-name:var(--font-antonio)] ${
                            creator.status === "Verified"
                              ? "bg-green-400/20 text-green-400"
                              : "bg-yellow-400/20 text-yellow-400"
                          }`}
                        >
                          {creator.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ARTIST MANAGEMENT TAB */}
          {activeTab === "artists" && (
            <div className="space-y-6">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6 font-[family-name:var(--font-impact)]">
                  Artist Profiles
                </h2>
                <div className="space-y-4">
                  {[
                    { name: "Luna Studio", tracks: 24, status: "Verified", kyc: "Complete", joined: "6 months ago" },
                    {
                      name: "Neon Collective",
                      tracks: 18,
                      status: "Verified",
                      kyc: "Complete",
                      joined: "4 months ago",
                    },
                    { name: "Echo Records", tracks: 31, status: "Suspended", kyc: "Failed", joined: "8 months ago" },
                    { name: "Pulse Audio", tracks: 12, status: "Pending", kyc: "In Review", joined: "2 weeks ago" },
                  ].map((artist, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-6 bg-white/5 rounded-lg hover:bg-white/10 transition-colors border border-white/5"
                    >
                      <div>
                        <p className="text-foreground font-[family-name:var(--font-antonio)]">{artist.name}</p>
                        <p className="text-foreground/60 text-xs font-[family-name:var(--font-antonio)] mt-1">
                          {artist.tracks} tracks • Joined {artist.joined}
                        </p>
                        <p className="text-foreground/60 text-xs font-[family-name:var(--font-antonio)]">
                          KYC: {artist.kyc}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-3 py-1 rounded text-xs font-[family-name:var(--font-antonio)] ${
                            artist.status === "Verified"
                              ? "bg-green-400/20 text-green-400"
                              : artist.status === "Suspended"
                                ? "bg-red-400/20 text-red-400"
                                : "bg-yellow-400/20 text-yellow-400"
                          }`}
                        >
                          {artist.status}
                        </span>
                        <button className="px-3 py-1 text-sm bg-primary/20 text-primary hover:bg-primary/30 rounded font-[family-name:var(--font-antonio)] transition-colors">
                          Manage
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* MUSIC REVIEW PIPELINE TAB */}
          {activeTab === "review" && (
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6 font-[family-name:var(--font-impact)]">
                Review Queue
              </h2>
              <div className="space-y-4">
                {[
                  { title: "Midnight Echo", artist: "Luna Studio", date: "Today", status: "In Review" },
                  {
                    title: "Electric Dreams",
                    artist: "Neon Collective",
                    date: "Yesterday",
                    status: "Pending Decision",
                  },
                  { title: "Digital Horizon", artist: "Pulse Audio", date: "2 days ago", status: "Awaiting Upload" },
                ].map((track, idx) => (
                  <div
                    key={idx}
                    className="p-6 bg-white/5 rounded-lg hover:bg-white/10 transition-colors border border-white/5"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-foreground font-[family-name:var(--font-antonio)] font-semibold">
                          {track.title}
                        </p>
                        <p className="text-foreground/60 text-sm font-[family-name:var(--font-antonio)]">
                          by {track.artist}
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded text-xs font-[family-name:var(--font-antonio)] ${
                          track.status === "In Review"
                            ? "bg-blue-400/20 text-blue-400"
                            : track.status === "Pending Decision"
                              ? "bg-yellow-400/20 text-yellow-400"
                              : "bg-orange-400/20 text-orange-400"
                        }`}
                      >
                        {track.status}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 bg-primary/20 hover:bg-primary/30 text-primary rounded text-sm font-[family-name:var(--font-antonio)] transition-colors">
                        Play Waveform
                      </button>
                      <button className="px-4 py-2 bg-green-400/20 hover:bg-green-400/30 text-green-400 rounded text-sm font-[family-name:var(--font-antonio)] transition-colors">
                        Accept
                      </button>
                      <button className="px-4 py-2 bg-red-400/20 hover:bg-red-400/30 text-red-400 rounded text-sm font-[family-name:var(--font-antonio)] transition-colors">
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CONTRACT ENGINE TAB */}
          {activeTab === "contracts" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6 font-[family-name:var(--font-impact)]">
                    Contract Templates
                  </h2>
                  <div className="space-y-3">
                    {[
                      { name: "Distribution Agreement", version: "v2.1" },
                      { name: "Publishing Rights", version: "v1.8" },
                      { name: "Streaming License", version: "v3.0" },
                    ].map((template, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-between"
                      >
                        <div>
                          <p className="text-foreground font-[family-name:var(--font-antonio)]">{template.name}</p>
                          <p className="text-foreground/60 text-xs font-[family-name:var(--font-antonio)]">
                            Version {template.version}
                          </p>
                        </div>
                        <button className="px-3 py-1 text-sm bg-primary/20 text-primary hover:bg-primary/30 rounded font-[family-name:var(--font-antonio)] transition-colors">
                          Edit
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6 font-[family-name:var(--font-impact)]">
                    Active Contracts
                  </h2>
                  <div className="space-y-3">
                    {[
                      { artist: "Luna Studio", template: "Distribution", status: "Signed" },
                      { artist: "Neon Collective", template: "Publishing Rights", status: "Pending" },
                      { artist: "Pulse Audio", template: "Streaming License", status: "Signed" },
                    ].map((contract, idx) => (
                      <div key={idx} className="p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                        <p className="text-foreground font-[family-name:var(--font-antonio)]">{contract.artist}</p>
                        <p className="text-foreground/60 text-xs font-[family-name:var(--font-antonio)] mt-1">
                          {contract.template}
                        </p>
                        <span
                          className={`inline-block mt-2 px-2 py-1 rounded text-xs font-[family-name:var(--font-antonio)] ${
                            contract.status === "Signed"
                              ? "bg-green-400/20 text-green-400"
                              : "bg-yellow-400/20 text-yellow-400"
                          }`}
                        >
                          {contract.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* FINANCIALS TAB */}
          {activeTab === "financials" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
                  <DollarSign className="w-8 h-8 text-primary mb-4" />
                  <div className="text-primary text-xs font-[family-name:var(--font-antonio)] mb-2 uppercase tracking-wide">
                    Total Revenue
                  </div>
                  <div className="text-3xl font-bold text-foreground font-[family-name:var(--font-impact)]">$187K</div>
                  <p className="text-foreground/60 text-xs mt-2">This month</p>
                </div>

                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
                  <TrendingUp className="w-8 h-8 text-primary mb-4" />
                  <div className="text-primary text-xs font-[family-name:var(--font-antonio)] mb-2 uppercase tracking-wide">
                    Pending Payouts
                  </div>
                  <div className="text-3xl font-bold text-yellow-400 font-[family-name:var(--font-impact)]">$42K</div>
                  <p className="text-foreground/60 text-xs mt-2">To be distributed</p>
                </div>

                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
                  <BarChart3 className="w-8 h-8 text-primary mb-4" />
                  <div className="text-primary text-xs font-[family-name:var(--font-antonio)] mb-2 uppercase tracking-wide">
                    Avg Payout
                  </div>
                  <div className="text-3xl font-bold text-foreground font-[family-name:var(--font-impact)]">$547</div>
                  <p className="text-foreground/60 text-xs mt-2">Per creator</p>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6 font-[family-name:var(--font-impact)]">
                  Recent Payouts
                </h2>
                <div className="space-y-3">
                  {[
                    { artist: "Luna Studio", amount: "$1,240", date: "Jan 15, 2025", status: "Completed" },
                    { artist: "Neon Collective", amount: "$890", date: "Jan 15, 2025", status: "Completed" },
                    { artist: "Pulse Audio", amount: "$756", date: "Jan 15, 2025", status: "Completed" },
                  ].map((payout, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <div>
                        <p className="text-foreground font-[family-name:var(--font-antonio)]">{payout.artist}</p>
                        <p className="text-foreground/60 text-xs font-[family-name:var(--font-antonio)]">
                          {payout.date}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-400 font-[family-name:var(--font-impact)]">
                          {payout.amount}
                        </p>
                        <p className="text-xs text-foreground/60 font-[family-name:var(--font-antonio)]">
                          {payout.status}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PLATFORM SETTINGS TAB */}
          {activeTab === "settings" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6 font-[family-name:var(--font-impact)]">
                    Roles & Permissions
                  </h2>
                  <div className="space-y-3">
                    {[
                      { role: "Super Admin", permissions: "All access" },
                      { role: "Admin", permissions: "Artists, Financials, Reviews" },
                      { role: "Moderator", permissions: "Reviews, Support" },
                    ].map((item, idx) => (
                      <div key={idx} className="p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                        <p className="text-foreground font-[family-name:var(--font-antonio)]">{item.role}</p>
                        <p className="text-foreground/60 text-xs font-[family-name:var(--font-antonio)] mt-1">
                          {item.permissions}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6 font-[family-name:var(--font-impact)]">
                    System Configuration
                  </h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                      <span className="text-foreground font-[family-name:var(--font-antonio)]">Maintenance Mode</span>
                      <div className="w-10 h-6 bg-white/10 rounded-full relative cursor-pointer">
                        <div className="absolute left-1 top-1 w-4 h-4 bg-foreground rounded-full"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                      <span className="text-foreground font-[family-name:var(--font-antonio)]">
                        Email Notifications
                      </span>
                      <div className="w-10 h-6 bg-primary rounded-full relative cursor-pointer">
                        <div className="absolute right-1 top-1 w-4 h-4 bg-foreground rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
