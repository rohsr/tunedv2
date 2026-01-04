import type React from "react"

export const Logo = (props: React.SVGProps<SVGSVGElement>) => {
  return (
    <div
      className="text-lg md:text-xl font-bold text-white tracking-wider whitespace-nowrap"
      style={{
        fontFamily: "var(--font-oswald), sans-serif",
        fontWeight: 700,
        letterSpacing: "0.15em",
      }}
      {...(props as any)}
    >
      TUNED COLLECTIVE
    </div>
  )
}
