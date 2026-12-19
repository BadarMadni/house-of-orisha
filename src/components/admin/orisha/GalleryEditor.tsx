"use client"

import { useState } from "react"
import { Plus, Trash2 } from "lucide-react"
import { CONTROL_CLASS } from "@/components/admin/ui/FieldShell"
import { FileUpload } from "@/components/admin/ui/FileUpload"

export interface GalleryRow {
  key: string
  imageUrl: string
  altText: string
}

let counter = 0

/** Multiple gallery images with alt text (PRD 6.5), serialised to hidden JSON. */
export function GalleryEditor({ initial, error }: { initial: GalleryRow[]; error?: string }) {
  const [rows, setRows] = useState<GalleryRow[]>(initial)
  const update = (key: string, patch: Partial<GalleryRow>) =>
    setRows((list) => list.map((r) => (r.key === key ? { ...r, ...patch } : r)))
  const payload = rows.map(({ imageUrl, altText }) => ({ imageUrl, altText }))

  return (
    <div className="space-y-4">
      <input type="hidden" name="gallery" value={JSON.stringify(payload)} />
      {error && <p role="alert" className="text-xs text-crimson">{error}</p>}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {rows.map((r, i) => (
          <div key={r.key} className="space-y-3 rounded-md border border-ash bg-charcoal p-3">
            <div className="flex items-center justify-between">
              <span className="font-[family-name:var(--font-cinzel)] text-xs text-gold/70">Image {i + 1}</span>
              <button
                type="button"
                onClick={() => setRows((list) => list.filter((x) => x.key !== r.key))}
                aria-label={`Remove image ${i + 1}`}
                className="flex h-9 w-9 items-center justify-center rounded text-bone/40 hover:bg-crimson/10 hover:text-crimson"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
            <FileUpload kind="image" label="Image" defaultValue={r.imageUrl} onChange={(url) => update(r.key, { imageUrl: url })} />
            <input
              aria-label={`Alt text for image ${i + 1}`}
              placeholder="Describe the image (for accessibility)"
              value={r.altText}
              onChange={(e) => update(r.key, { altText: e.target.value })}
              className={`${CONTROL_CLASS} min-h-11`}
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setRows((list) => [...list, { key: `new-${++counter}`, imageUrl: "", altText: "" }])}
        className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-md border border-dashed border-gold/40 text-sm text-gold hover:bg-gold/5 sm:w-auto sm:px-4"
      >
        <Plus className="h-4 w-4" aria-hidden /> Add Gallery Image
      </button>
    </div>
  )
}
