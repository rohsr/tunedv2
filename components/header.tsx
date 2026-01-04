"use client"

import Link from "next/link"
import { useState } from "react"
import { Logo } from "./logo"
import { MobileMenu } from "./mobile-menu"

export const Header = () => {
  const [loginOpen, setLoginOpen] = useState(false)

  return (
    <div className="fixed z-50 pt-8 md:pt-14 top-0 left-0 w-full">
      <header className="flex items-center justify-between container">
        <Link href="/">
          <Logo className="w-[100px] md:w-[120px]" />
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

        <div className="relative max-lg:hidden">
          <button
            onClick={() => setLoginOpen(!loginOpen)}
            className="uppercase transition-colors ease-out duration-150 font-mono text-primary hover:text-primary/80"
          >
            Login
          </button>
          {loginOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-background/95 backdrop-blur border border-foreground/20 rounded-lg shadow-lg overflow-hidden">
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
            </div>
          )}
        </div>
        <MobileMenu />
      </header>
    </div>
  )
}
