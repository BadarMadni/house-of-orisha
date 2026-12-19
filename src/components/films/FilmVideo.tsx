/** Plays an MP4 directly, or embeds YouTube / Vimeo links (PRD 6.4 "Video URL / Embed"). */

function embedUrl(url: string): string | null {
  try {
    const u = new URL(url)
    const host = u.hostname.replace(/^www\./, "")
    if (host === "youtu.be") return `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}`
    if (host.endsWith("youtube.com")) {
      const id = u.searchParams.get("v") ?? u.pathname.split("/").pop()
      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null
    }
    if (host.endsWith("vimeo.com")) {
      const id = u.pathname.split("/").filter(Boolean).pop()
      return id && /^\d+$/.test(id) ? `https://player.vimeo.com/video/${id}` : null
    }
  } catch {
    /* fall through to <video> */
  }
  return null
}

interface FilmVideoProps {
  src: string
  poster?: string
  title: string
}

export function FilmVideo({ src, poster, title }: FilmVideoProps) {
  const embed = embedUrl(src)

  if (embed) {
    return (
      <iframe
        src={embed}
        title={title}
        className="h-full w-full"
        loading="lazy"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    )
  }

  return (
    <video className="h-full w-full object-cover" poster={poster} controls preload="metadata" playsInline>
      <source src={src} />
    </video>
  )
}
