"use client"

import { GL } from "@/components/gl"

export function BlurredBackground() {
  return (
    <div className="fixed inset-0 -z-10 blur-lg pointer-events-none">
      <GL />
    </div>
  )
}
