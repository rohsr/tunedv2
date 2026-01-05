"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { BlurredBackground } from "@/components/blurred-background"
import { useAuth } from "@/lib/auth-context"

export default function AdminLogin() {
  const router = useRouter()
  const { login } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      setError("Please fill in all fields")
      return
    }
    const name = email.split("@")[0]
    login(name, email, "admin")
    router.push("/admin-dashboard")
  }

  return (
    <>
      <BlurredBackground />
      <div className="min-h-screen bg-background/30 flex items-center justify-center px-4 relative z-10">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <Link href="/" className="text-primary hover:text-primary/80 transition-colors">
              ← Back to Home
            </Link>
          </div>

          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-2xl">
            <h1 className="text-3xl font-semibold text-foreground mb-2">Admin Login</h1>
            <p className="text-foreground/60 text-sm mb-8">Secure access</p>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm text-foreground/80 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-foreground placeholder-foreground/40 focus:outline-none focus:border-primary transition-colors"
                  placeholder="admin@example.com"
                />
              </div>

              <div>
                <label className="block text-sm text-foreground/80 mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-foreground placeholder-foreground/40 focus:outline-none focus:border-primary transition-colors"
                  placeholder="Enter password"
                />
              </div>

              {error && <p className="text-red-400 text-sm">{error}</p>}

              <button
                type="submit"
                className="w-full py-3 bg-primary hover:bg-primary/90 text-background rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary/50"
              >
                Enter as Admin
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}
