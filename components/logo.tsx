import type React from "react"

export const Logo = (props: React.SVGProps<SVGSVGElement>) => {
  return (
    <div
      className="text-2xl md:text-3xl font-bold text-primary"
      style={{ fontFamily: "'Sentient', sans-serif", fontWeight: 200 }}
      {...(props as any)}
    >
      Tuned
    </div>
  )
}
