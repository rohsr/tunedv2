"use client"

import Link from "next/link"
import { BlurredBackground } from "@/components/blurred-background"
import { MapPin, Briefcase, Clock } from "lucide-react"

export default function Careers() {
  return (
    <>
      <BlurredBackground />
      <div className="min-h-screen bg-background/30 relative z-10 pt-32">
        <div className="container max-w-4xl">
          <div className="mb-12">
            <Link href="/" className="text-primary hover:text-primary/80 transition-colors text-sm">
              ← Back to Home
            </Link>
            <h1 className="text-5xl font-bold text-foreground mt-6 font-[family-name:var(--font-impact)]">
              Join Our Team
            </h1>
            <p className="text-foreground/60 mt-4 font-[family-name:var(--font-antonio)]">
              Help us shape the future of music technology
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                title: "Product Manager",
                department: "Product",
                location: "San Francisco, CA",
                type: "Full-time",
                description:
                  "Lead product strategy for our creator platform. You'll work directly with artists and engineers to shape the future of music distribution.",
              },
              {
                title: "Backend Engineer",
                department: "Engineering",
                location: "Remote",
                type: "Full-time",
                description:
                  "Build scalable systems for our music streaming and royalty platform. Experience with Node.js and cloud infrastructure required.",
              },
              {
                title: "Music Curator",
                department: "Content",
                location: "Los Angeles, CA",
                type: "Full-time",
                description:
                  "Discover and curate emerging artists for our platform. Deep knowledge of music trends and artist development required.",
              },
              {
                title: "Customer Support Specialist",
                department: "Support",
                location: "Remote",
                type: "Full-time",
                description:
                  "Provide exceptional support to our creator community. Help artists succeed on our platform through education and support.",
              },
              {
                title: "Data Analyst",
                department: "Analytics",
                location: "New York, NY",
                type: "Full-time",
                description:
                  "Analyze platform data to drive business decisions. Build dashboards and reports for artist insights and platform optimization.",
              },
            ].map((job, idx) => (
              <div
                key={idx}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8 hover:bg-white/10 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-foreground font-[family-name:var(--font-impact)]">
                      {job.title}
                    </h2>
                    <p className="text-primary text-sm font-[family-name:var(--font-antonio)] mt-1">{job.department}</p>
                  </div>
                  <button className="px-6 py-2 bg-primary hover:bg-primary/80 text-background rounded-lg font-[family-name:var(--font-antonio)] transition-colors">
                    Apply
                  </button>
                </div>

                <p className="text-foreground/80 text-sm font-[family-name:var(--font-antonio)] mb-4">
                  {job.description}
                </p>

                <div className="flex flex-wrap gap-6 text-sm text-foreground/60 font-[family-name:var(--font-antonio)]">
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-primary" />
                    {job.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <Briefcase size={16} className="text-primary" />
                    {job.department}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-primary" />
                    {job.type}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4 font-[family-name:var(--font-impact)]">
              Why Join Tuned?
            </h2>
            <ul className="space-y-3 text-foreground/80 font-[family-name:var(--font-antonio)]">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>Be part of a team revolutionizing the music industry</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>Work with passionate musicians and creators</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>Competitive salary and benefits package</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                <span>Remote-first culture with collaboration opportunities</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}
