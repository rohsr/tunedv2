"use client"

import Link from "next/link"
import { useState, useRef, useEffect } from "react"
import { Logo } from "./logo"
import { MobileMenu } from "./mobile-menu"
import { useAuth } from "@/lib/auth-context"
import { LogOut } from "lucide-react"

export const Header = () => {
  const [loginOpen, setLoginOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const { user, logout } = useAuth()

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLoginOpen(false)
      }
    }

    if (loginOpen) {
      document.addEventListener("mousedown", handleClickOutside)
      return () => document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [loginOpen])

  const handleLogout = () => {
    logout()
    setLoginOpen(false)
  }

  return (
    <div className="fixed z-50 pt-8 md:pt-14 top-0 left-0 w-full">
      <header className="flex items-center justify-between container">
        <Link href="/">
          <Logo />
        </Link>
        <nav className="flex max-lg:hidden absolute left-1/2 -translate-x-1/2 items-center justify-center gap-x-10">
          <Link
            className="uppercase inline-block font-mono text-foreground/60 hover:text-foreground/100 duration-150 transition-colors ease-out"
            href="/"
          >
            Home
          </Link>
          <Link
            className="uppercase inline-block font-mono text-foreground/60 hover:text-foreground/100 duration-150 transition-colors ease-out"
            href="/about"
          >
            About
          </Link>
          <Link
            className="uppercase inline-block font-mono text-foreground/60 hover:text-foreground/100 duration-150 transition-colors ease-out"
            href="/creators"
          >
            Creators
          </Link>
        </nav>

        <div className="relative max-lg:hidden" ref={dropdownRef}>
          {user ? (
            <button
              onClick={() => setLoginOpen(!loginOpen)}
              className="uppercase transition-colors ease-out duration-150 font-mono text-primary hover:text-primary/80 flex items-center gap-2"
              aria-label="User menu"
              aria-expanded={loginOpen}
            >
              {user.name}
            </button>
          ) : (
            <button
              onClick={() => setLoginOpen(!loginOpen)}
              className="uppercase transition-colors ease-out duration-150 font-mono text-primary hover:text-primary/80"
              aria-label="Open login menu"
              aria-expanded={loginOpen}
            >
              Login
            </button>
          )}
          {loginOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-background/95 backdrop-blur border border-foreground/20 rounded-lg shadow-lg overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              {user ? (
                <>
                  <div className="px-4 py-3 text-foreground/80 border-b border-foreground/20">
                    <p className="text-xs text-foreground/60">Logged in as</p>
                    <p className="font-semibold">{user.role === "creator" ? "Creator" : "Admin"}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="block w-full px-4 py-3 text-left text-foreground/80 hover:text-foreground hover:bg-red-500/10 transition-colors flex items-center gap-2"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/creator-login"
                    className="block w-full px-4 py-3 text-left text-foreground/80 hover:text-foreground hover:bg-primary/10 transition-colors"
                  >
                    For Creator
                  </Link>
                  <Link
                    href="/admin-login"
                    className="block w-full px-4 py-3 text-left text-foreground/80 hover:text-foreground hover:bg-primary/10 transition-colors border-t border-foreground/20"
                  >
                    For Admin
                  </Link>
                </>
              )}
            </div>
          )}
        </div>
        <MobileMenu />
      </header>
    </div>
  )
}
