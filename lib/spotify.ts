// Spotify now-playing. Needs SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET and SPOTIFY_REFRESH_TOKEN
// (scopes: user-read-currently-playing user-read-recently-played). Returns null without them.

export type Track = {
  title: string
  artist: string
  album: string
  art: string | null
  url: string
  playing: boolean
  /** playback position and length in ms, when Spotify reports them (currently playing only) */
  progress: number | null
  duration: number | null
  /** when this snapshot was taken (ms since epoch); progress is valid at this moment */
  at: number
}

async function getAccessToken(): Promise<string | null> {
  const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret, SPOTIFY_REFRESH_TOKEN: refresh } = process.env
  if (!id || !secret || !refresh) return null
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: refresh }),
    // token lives 60 min; cache it 50 so pages stay static (ISR) instead of rendering per visit
    cache: "force-cache",
    next: { revalidate: 3000 },
  })
  if (!res.ok) return null
  return (await res.json()).access_token ?? null
}

type SpotifyTrack = {
  name: string
  artists: { name: string }[]
  external_urls: { spotify: string }
  album: { name: string; images: { url: string; width: number }[] }
  duration_ms: number
}

function toTrack(item: SpotifyTrack, playing: boolean, progress: number | null = null): Track {
  // smallest cover that is still sharp at 64px on 2x screens
  const art = [...item.album.images].sort((a, b) => a.width - b.width).find((i) => i.width >= 128) ?? item.album.images[0]
  return {
    title: item.name,
    artist: item.artists.map((a) => a.name).join(", "),
    album: item.album.name,
    art: art?.url ?? null,
    url: item.external_urls.spotify,
    playing,
    progress,
    duration: progress === null ? null : item.duration_ms,
    at: Date.now(),
  }
}

export async function getTrack(): Promise<Track | null> {
  try {
    const token = await getAccessToken()
    if (!token) return null
    const headers = { Authorization: `Bearer ${token}` }
    // live: never cached, the caller (api/now-playing) holds a few-second shared cache instead
    const now = await fetch("https://api.spotify.com/v1/me/player/currently-playing", { headers, cache: "no-store" })
    if (now.status === 200) {
      const data = await now.json()
      if (data?.item && data.currently_playing_type === "track") return toTrack(data.item, data.is_playing, data.progress_ms ?? null)
    }
    const recent = await fetch("https://api.spotify.com/v1/me/player/recently-played?limit=1", { headers, cache: "no-store" })
    if (!recent.ok) return null
    const item = (await recent.json())?.items?.[0]?.track
    return item ? toTrack(item, false) : null
  } catch {
    return null
  }
}

