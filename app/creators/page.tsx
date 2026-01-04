"use client"

import { Creators } from "@/components/sections/creators"
import { BlurredBackground } from "@/components/blurred-background"
import { Leva } from "leva"

export default function CreatorsPage() {
  return (
    <>
      <BlurredBackground />
      <Creators />
      <Leva hidden />
    </>
  )
}
