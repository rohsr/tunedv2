"use client"

import type React from "react"

import { createContext, useContext, useState, useEffect } from "react"

interface User {
  name: string
  email: string
  role: "creator" | "admin"
}

interface AuthContextType {
  user: User | null
  login: (name: string, email: string, role: "creator" | "admin") => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("tunedUser")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
  }, [])

  const login = (name: string, email: string, role: "creator" | "admin") => {
    const newUser = { name, email, role }
    setUser(newUser)
    localStorage.setItem("tunedUser", JSON.stringify(newUser))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("tunedUser")
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
