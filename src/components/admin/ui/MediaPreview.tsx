import Image from "next/image"
import { Music2 } from "lucide-react"
import type { UploadKind } from "@/lib/upload-rules"

interface MediaPreviewProps {
  kind: UploadKind
  url: string
  alt: string
}

export function MediaPreview({ kind, url, alt }: MediaPreviewProps) {
  if (kind === "video") {
    return (
      <video
        controls
        preload="metadata"
        src={url}
        className="aspect-video w-full max-w-xs rounded border border-ash bg-obsidian"
      />
    )
  }

  if (kind === "audio") {
    return (
      <div className="flex w-full items-center gap-3">
        <Music2 className="h-5 w-5 shrink-0 text-gold" aria-hidden />
        <audio controls preload="none" src={url} className="h-10 w-full min-w-0" />
      </div>
    )
  }

  return (
    <div className="relative h-28 w-20 shrink-0 overflow-hidden rounded border border-ash bg-obsidian sm:h-32 sm:w-24">
      <Image src={url} alt={alt} fill sizes="96px" className="object-contain" />
    </div>
  )
}
