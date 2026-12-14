import { getTrack, type Track } from "@/lib/spotify"

export const dynamic = "force-dynamic"

// ponytail: per-instance 5s cache so every open tab polling doesn't each hit Spotify;
// move to a shared store if traffic ever makes Spotify rate-limit us.
let last: { t: number; track: Track | null } | null = null

export async function GET() {
  if (!last || Date.now() - last.t > 5000) last = { t: Date.now(), track: await getTrack() }
  return Response.json(last.track, { headers: { "Cache-Control": "no-store" } })
}
