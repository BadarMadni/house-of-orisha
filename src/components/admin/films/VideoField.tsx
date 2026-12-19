"use client"

import { useState } from "react"
import { AdminInput } from "@/components/admin/ui/AdminInput"
import { FileUpload } from "@/components/admin/ui/FileUpload"

/** PRD 6.4 "Video URL / Embed": paste a YouTube/Vimeo/MP4 link OR upload a clip. */
export function VideoField({ defaultValue, error }: { defaultValue?: string; error?: string }) {
  const [url, setUrl] = useState(defaultValue ?? "")

  return (
    <div className="space-y-3">
      <AdminInput
        label="Video URL"
        name="videoUrl"
        type="url"
        required
        placeholder="https://www.youtube.com/watch?v=… or upload below"
        hint="YouTube, Vimeo or a direct MP4 link"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        error={error}
      />
      <FileUpload kind="video" label="…or upload a video clip" onChange={setUrl} />
    </div>
  )
}
