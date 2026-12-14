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

  // Floating pill, bottom-right on every page (rendered from app/layout.tsx).
  return (
    <a
      href={track.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${track.playing ? "Listening to" : "Last played"} ${track.title} by ${track.artist} on Spotify`}
      className="fixed right-3 bottom-3 z-40 flex max-w-[min(22rem,calc(100vw-1.5rem))] items-center gap-2 rounded-full border border-border bg-card/90 py-1.5 pr-3.5 pl-2 text-xs shadow-[0_6px_20px_-6px_rgb(0_0_0/0.45)] backdrop-blur transition-colors hover:bg-card sm:right-5 sm:bottom-5"
    >
      <svg viewBox="0 0 24 24" className="size-4 shrink-0" aria-hidden>
        <path fill="#1ed760" d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
      </svg>
      {track.playing && <span className="live-dot size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />}
      <span className="min-w-0 truncate">
        <span className="text-muted-foreground">{track.playing ? "listening to" : "last played"} · </span>
        <span className="font-medium">{track.title}</span>
        <span className="text-muted-foreground"> · {track.artist}</span>
      </span>
    </a>
  )
}
