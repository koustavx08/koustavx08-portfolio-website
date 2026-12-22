"use client"

import Image from "next/image"
import { useState } from "react"
import { DATA } from "@/data/resume"

// Local copy of the 64px GitHub portrait for slow or unavailable avatar requests.
export function Portrait() {
  const [failed, setFailed] = useState(false)
  return (
    <Image
      src={failed ? "/images/koustav.webp" : DATA.avatarUrl}
      unoptimized={failed}
      onError={() => setFailed(true)}
      alt=""
      width={64}
      height={64}
      priority
      className="size-16 shrink-0 rounded-full bg-card bg-[url(/images/koustav.webp)] bg-cover ring-4 ring-background"
    />
  )
}
