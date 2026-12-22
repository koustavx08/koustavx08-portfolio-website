import Image from "next/image"
import { DATA } from "@/data/resume"

export function Portrait({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-full bg-card ring-1 ring-foreground/10 ${compact ? "size-14" : "size-16"}`}>
      {/* Keep the face centred in both circular frames. */}
      <Image
        src={DATA.avatarUrl}
        alt=""
        width={144}
        height={192}
        priority={!compact}
        className="absolute left-1/2 top-1/2 h-auto w-[225%] max-w-none -translate-x-[44.5%] -translate-y-[63%]"
      />
    </span>
  )
}
