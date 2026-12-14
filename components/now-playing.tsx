// Spotify now-playing. Needs SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET and SPOTIFY_REFRESH_TOKEN
// (scopes: user-read-currently-playing user-read-recently-played). Renders nothing without them.

type Track = { title: string; artist: string; url: string; playing: boolean }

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
    cache: "no-store",
  })
  if (!res.ok) return null
  return (await res.json()).access_token ?? null
}

function toTrack(item: { name: string; artists: { name: string }[]; external_urls: { spotify: string } }, playing: boolean): Track {
  return { title: item.name, artist: item.artists.map((a) => a.name).join(", "), url: item.external_urls.spotify, playing }
}

async function getTrack(): Promise<Track | null> {
  try {
    const token = await getAccessToken()
    if (!token) return null
    const headers = { Authorization: `Bearer ${token}` }
    const now = await fetch("https://api.spotify.com/v1/me/player/currently-playing", { headers, next: { revalidate: 60 } })
    if (now.status === 200) {
      const data = await now.json()
      if (data?.item && data.currently_playing_type === "track") return toTrack(data.item, data.is_playing)
    }
    const recent = await fetch("https://api.spotify.com/v1/me/player/recently-played?limit=1", { headers, next: { revalidate: 60 } })
    if (!recent.ok) return null
    const item = (await recent.json())?.items?.[0]?.track
    return item ? toTrack(item, false) : null
  } catch {
    return null
  }
}

export async function NowPlaying() {
  const track = await getTrack()
  if (!track) return null

  return (
    <p className="flex items-center gap-2 text-sm">
      <span
        className={`size-1.5 shrink-0 rounded-full ${track.playing ? "live-dot bg-primary" : "bg-muted-foreground/50"}`}
        aria-hidden
      />
      <span className="text-muted-foreground">{track.playing ? "listening to" : "last played"}</span>
      <a href={track.url} target="_blank" rel="noopener noreferrer" className="min-w-0 truncate font-medium hover:text-taxi-ink">
        {track.title} <span className="font-normal text-muted-foreground">by {track.artist}</span>
      </a>
    </p>
  )
}
