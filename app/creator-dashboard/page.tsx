"use client"

import Link from "next/link"
import { BlurredBackground } from "@/components/blurred-background"
import { useState } from "react"
import { Music, FileText, DollarSign, MessageSquare, Upload, Eye, BarChart3 } from "lucide-react"

export default function CreatorDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const tabs = [
    { id: "overview", label: "Overview", icon: Eye },
    { id: "upload", label: "Upload & Submissions", icon: Upload },
    { id: "contracts", label: "Contract Center", icon: FileText },
    { id: "earnings", label: "Earnings & Royalties", icon: DollarSign },
    { id: "communication", label: "Communication", icon: MessageSquare },
  ]

  return (
    <>
      <BlurredBackground />
      <div className="min-h-screen bg-background/30 relative z-10 pt-20 sm:pt-24 pb-8 px-4 sm:px-6 md:px-8">
        <div className="container max-w-7xl mx-auto">
          <div className="mb-6 sm:mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <Link href="/" className="text-primary hover:text-primary/80 transition-colors text-xs sm:text-sm">
                ← Back to Home
              </Link>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mt-2 sm:mt-4 font-[family-name:var(--font-inter)]">
                Creator Dashboard
              </h1>
            </div>
            <div className="text-right w-full sm:w-auto">
              <p className="text-xs sm:text-sm text-foreground/60 font-[family-name:var(--font-inter)]">
                Welcome, Artist
              </p>
              <p className="text-sm sm:text-base text-foreground font-[family-name:var(--font-inter)]">
                Profile Completeness: 85%
              </p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 mb-6 sm:mb-8 overflow-x-auto pb-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg font-[family-name:var(--font-inter)] text-xs sm:text-sm transition-all duration-300 whitespace-nowrap ${
                    activeTab === tab.id
                      ? "bg-primary/20 text-primary border border-primary"
                      : "bg-white/5 text-foreground/60 border border-white/10 hover:bg-white/10"
                  }`}
                >
                  <Icon size={16} />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              )
            })}
          </div>

          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <div className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 sm:p-6 hover:bg-white/10 transition-all duration-300">
                  <Music className="w-6 h-6 sm:w-8 sm:h-8 text-primary mb-2 sm:mb-4" />
                  <div className="text-primary text-xs font-[family-name:var(--font-inter)] mb-2 uppercase tracking-wide">
                    Uploaded Tracks
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-foreground font-[family-name:var(--font-inter)]">
                    24
                  </div>
                  <p className="text-foreground/60 text-xs mt-2 font-[family-name:var(--font-inter)]">
                    Active on platform
                  </p>
                </div>

                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 sm:p-6 hover:bg-white/10 transition-all duration-300">
                  <FileText className="w-6 h-6 sm:w-8 sm:h-8 text-primary mb-2 sm:mb-4" />
                  <div className="text-primary text-xs font-[family-name:var(--font-inter)] mb-2 uppercase tracking-wide">
                    Active Contracts
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-foreground font-[family-name:var(--font-inter)]">
                    3
                  </div>
                  <p className="text-foreground/60 text-xs mt-2 font-[family-name:var(--font-inter)]">
                    Awaiting signature
                  </p>
                </div>

                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 sm:p-6 hover:bg-white/10 transition-all duration-300">
                  <BarChart3 className="w-6 h-6 sm:w-8 sm:h-8 text-primary mb-2 sm:mb-4" />
                  <div className="text-primary text-xs font-[family-name:var(--font-inter)] mb-2 uppercase tracking-wide">
                    Pending Reviews
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-foreground font-[family-name:var(--font-inter)]">
                    2
                  </div>
                  <p className="text-foreground/60 text-xs mt-2 font-[family-name:var(--font-inter)]">
                    Awaiting feedback
                  </p>
                </div>

                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 sm:p-6 hover:bg-white/10 transition-all duration-300">
                  <DollarSign className="w-6 h-6 sm:w-8 sm:h-8 text-primary mb-2 sm:mb-4" />
                  <div className="text-primary text-xs font-[family-name:var(--font-inter)] mb-2 uppercase tracking-wide">
                    Earnings
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold text-foreground font-[family-name:var(--font-inter)]">
                    $2.4K
                  </div>
                  <p className="text-foreground/60 text-xs mt-2 font-[family-name:var(--font-inter)]">This month</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
                <div className="lg:col-span-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 sm:p-8">
                  <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6 font-[family-name:var(--font-inter)]">
                    Recent Notifications
                  </h2>
                  <div className="space-y-3 sm:space-y-4">
                    {[
                      { title: "Contract ready for review", time: "2 hours ago", type: "contract" },
                      { title: "New royalty payment processed", time: "5 hours ago", type: "payment" },
                      { title: "Track review completed", time: "1 day ago", type: "review" },
                    ].map((notif, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-3 sm:p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                      >
                        <div>
                          <p className="text-foreground text-sm sm:text-base font-[family-name:var(--font-inter)]">
                            {notif.title}
                          </p>
                          <p className="text-foreground/60 text-xs font-[family-name:var(--font-inter)]">
                            {notif.time}
                          </p>
                        </div>
                        <div
                          className={`w-3 h-3 rounded-full ${notif.type === "contract" ? "bg-yellow-400" : notif.type === "payment" ? "bg-green-400" : "bg-blue-400"}`}
                        ></div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 sm:p-8">
                  <h2 className="text-lg sm:text-xl font-bold text-foreground mb-4 sm:mb-6 font-[family-name:var(--font-inter)]">
                    Quick Actions
                  </h2>
                  <div className="space-y-2 sm:space-y-3">
                    <button className="w-full py-2 sm:py-3 bg-primary/20 hover:bg-primary/30 text-primary rounded-lg font-[family-name:var(--font-inter)] text-xs sm:text-sm transition-colors">
                      Upload Track
                    </button>
                    <button className="w-full py-2 sm:py-3 bg-white/5 hover:bg-white/10 text-foreground rounded-lg font-[family-name:var(--font-inter)] text-xs sm:text-sm transition-colors border border-white/10">
                      Review Contracts
                    </button>
                    <button className="w-full py-2 sm:py-3 bg-white/5 hover:bg-white/10 text-foreground rounded-lg font-[family-name:var(--font-inter)] text-xs sm:text-sm transition-colors border border-white/10">
                      View Analytics
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* UPLOAD & SUBMISSIONS TAB */}
          {activeTab === "upload" && (
            <div className="space-y-6">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6 font-[family-name:var(--font-inter)]">
                  Upload New Track
                </h2>
                <div className="border-2 border-dashed border-white/20 rounded-xl p-12 text-center hover:border-primary/40 transition-colors">
                  <Upload className="w-16 h-16 text-primary mx-auto mb-4 opacity-50" />
                  <p className="text-foreground font-[family-name:var(--font-inter)] mb-2">Drop your audio file here</p>
                  <p className="text-foreground/60 text-sm font-[family-name:var(--font-inter)]">
                    Supports MP3, WAV, FLAC (Max 500MB)
                  </p>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6 font-[family-name:var(--font-inter)]">
                  Submission History
                </h2>
                <div className="space-y-4">
                  {[
                    { title: "Midnight Echo", date: "2 days ago", status: "Approved" },
                    { title: "Neon Dreams", date: "1 week ago", status: "In Review" },
                    { title: "Electric Pulse", date: "2 weeks ago", status: "Changes Requested" },
                  ].map((track, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <div>
                        <p className="text-foreground font-[family-name:var(--font-inter)]">{track.title}</p>
                        <p className="text-foreground/60 text-xs font-[family-name:var(--font-inter)]">{track.date}</p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded text-xs font-[family-name:var(--font-inter)] ${
                          track.status === "Approved"
                            ? "bg-green-400/20 text-green-400"
                            : track.status === "In Review"
                              ? "bg-yellow-400/20 text-yellow-400"
                              : "bg-orange-400/20 text-orange-400"
                        }`}
                      >
                        {track.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* CONTRACTS TAB */}
          {activeTab === "contracts" && (
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6 font-[family-name:var(--font-inter)]">
                Contract Center
              </h2>
              <div className="space-y-4">
                {[
                  { title: "Distribution Agreement", status: "Signed", signedDate: "Jan 15, 2025" },
                  { title: "Publishing Rights", status: "Pending", dueDate: "Jan 25, 2025" },
                  { title: "Streaming License", status: "Signed", signedDate: "Dec 1, 2024" },
                ].map((contract, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-6 bg-white/5 rounded-lg hover:bg-white/10 transition-colors border border-white/5"
                  >
                    <div>
                      <p className="text-foreground font-[family-name:var(--font-inter)]">{contract.title}</p>
                      <p className="text-foreground/60 text-xs mt-1 font-[family-name:var(--font-inter)]">
                        {contract.status === "Signed" ? `Signed ${contract.signedDate}` : `Due ${contract.dueDate}`}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 bg-primary/20 hover:bg-primary/30 text-primary rounded text-xs font-[family-name:var(--font-inter)] transition-colors">
                        View
                      </button>
                      {contract.status === "Pending" && (
                        <button className="px-4 py-2 bg-primary hover:bg-primary/80 text-background rounded text-xs font-[family-name:var(--font-inter)] transition-colors">
                          Sign
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EARNINGS & ROYALTIES TAB */}
          {activeTab === "earnings" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6 font-[family-name:var(--font-inter)]">
                    Streaming Analytics
                  </h2>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-foreground/60 font-[family-name:var(--font-inter)]">Total Streams</span>
                      <span className="text-2xl font-bold text-foreground font-[family-name:var(--font-inter)]">
                        124.5K
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-foreground/60 font-[family-name:var(--font-inter)]">This Month</span>
                      <span className="text-2xl font-bold text-foreground font-[family-name:var(--font-inter)]">
                        12.3K
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-foreground/60 font-[family-name:var(--font-inter)]">Top Track</span>
                      <span className="text-foreground font-[family-name:var(--font-inter)] text-sm">
                        Midnight Echo (4.2K)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6 font-[family-name:var(--font-inter)]">
                    Revenue Breakdown
                  </h2>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-foreground/60 font-[family-name:var(--font-inter)]">
                        Streaming Royalties
                      </span>
                      <span className="text-lg font-bold text-green-400 font-[family-name:var(--font-inter)]">
                        $1.8K
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-foreground/60 font-[family-name:var(--font-inter)]">Sync Fees</span>
                      <span className="text-lg font-bold text-green-400 font-[family-name:var(--font-inter)]">
                        $400
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-foreground/60 font-[family-name:var(--font-inter)]">Pending Payouts</span>
                      <span className="text-lg font-bold text-yellow-400 font-[family-name:var(--font-inter)]">
                        $600
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6 font-[family-name:var(--font-inter)]">
                  Payout History
                </h2>
                <div className="space-y-3">
                  {[
                    { amount: "$1,200", date: "Jan 1, 2025", status: "Completed" },
                    { amount: "$950", date: "Dec 1, 2024", status: "Completed" },
                    { amount: "$1,100", date: "Nov 1, 2024", status: "Completed" },
                  ].map((payout, idx) => (
                    <div key={idx} className="flex justify-between items-center p-4 bg-white/5 rounded-lg">
                      <span className="text-foreground font-[family-name:var(--font-inter)]">{payout.date}</span>
                      <div className="text-right">
                        <p className="text-lg font-bold text-green-400 font-[family-name:var(--font-inter)]">
                          {payout.amount}
                        </p>
                        <p className="text-xs text-foreground/60 font-[family-name:var(--font-inter)]">
                          {payout.status}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* COMMUNICATION TAB */}
          {activeTab === "communication" && (
            <div className="space-y-6">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6 font-[family-name:var(--font-inter)]">
                  Messages
                </h2>
                <div className="space-y-4">
                  {[
                    { from: "Admin Team", message: "Your contract is ready for signature", time: "2 hours ago" },
                    { from: "Review Team", message: "Changes requested on track submission", time: "1 day ago" },
                    { from: "Payouts", message: "Your monthly payout has been processed", time: "3 days ago" },
                  ].map((msg, idx) => (
                    <div key={idx} className="p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                      <p className="text-foreground font-[family-name:var(--font-inter)] font-semibold">{msg.from}</p>
                      <p className="text-foreground/80 text-sm mt-1 font-[family-name:var(--font-inter)]">
                        {msg.message}
                      </p>
                      <p className="text-foreground/60 text-xs mt-2 font-[family-name:var(--font-inter)]">{msg.time}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Placeholder for other tabs */}
          {activeTab !== "overview" && (
            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-4 sm:p-8 text-center">
              <p className="text-foreground/60 font-[family-name:var(--font-inter)]">
                Content for {tabs.find((t) => t.id === activeTab)?.label} coming soon
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
