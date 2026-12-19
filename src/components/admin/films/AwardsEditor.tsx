"use client"

import { useState } from "react"
import { Plus, Trash2 } from "lucide-react"
import { CONTROL_CLASS } from "@/components/admin/ui/FieldShell"
import { FileUpload } from "@/components/admin/ui/FileUpload"

export interface AwardRow {
  key: string
  title: string
  organisation: string
  year: string
  image: string
  featured: boolean
}

let counter = 0
const blank = (): AwardRow => ({ key: `new-${++counter}`, title: "", organisation: "", year: "", image: "", featured: false })

/** Repeatable award rows, serialised to a hidden JSON field (PRD 6.4). */
export function AwardsEditor({ initial, error }: { initial: AwardRow[]; error?: string }) {
  const [rows, setRows] = useState<AwardRow[]>(initial)
  const update = (key: string, patch: Partial<AwardRow>) =>
    setRows((list) => list.map((r) => (r.key === key ? { ...r, ...patch } : r)))
  const payload = rows.map(({ title, organisation, year, image, featured }) => ({ title, organisation, year, image, featured }))

  return (
    <div className="space-y-4">
      <input type="hidden" name="awards" value={JSON.stringify(payload)} />
      <p className="text-xs text-bone/40">Enter award wording exactly as issued — it is shown word for word.</p>
      {error && <p role="alert" className="text-xs text-crimson">{error}</p>}

      {rows.map((r, i) => (
        <div key={r.key} className="space-y-3 rounded-md border border-ash bg-charcoal p-3 sm:p-4">
          <div className="flex items-center justify-between">
            <span className="font-[family-name:var(--font-cinzel)] text-xs text-gold/70">Award {i + 1}</span>
            <button
              type="button"
              onClick={() => setRows((list) => list.filter((x) => x.key !== r.key))}
              aria-label={`Remove award ${i + 1}`}
              className="flex h-9 w-9 items-center justify-center rounded text-bone/40 hover:bg-crimson/10 hover:text-crimson"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <input aria-label="Award title" placeholder="Winner — Best Feature Screenplay" value={r.title} onChange={(e) => update(r.key, { title: e.target.value })} className={`${CONTROL_CLASS} min-h-11`} />
            <input aria-label="Organisation" placeholder="World Class Film Awards" value={r.organisation} onChange={(e) => update(r.key, { organisation: e.target.value })} className={`${CONTROL_CLASS} min-h-11`} />
            <input aria-label="Year" placeholder="Year (optional)" inputMode="numeric" value={r.year} onChange={(e) => update(r.key, { year: e.target.value })} className={`${CONTROL_CLASS} min-h-11`} />
            <label className="flex min-h-11 cursor-pointer items-center gap-3 px-1 text-sm text-bone/80">
              <input type="checkbox" checked={r.featured} onChange={(e) => update(r.key, { featured: e.target.checked })} className="h-4 w-4 accent-[#C9A84C]" />
              Show on homepage
            </label>
          </div>
          <FileUpload kind="image" label="Laurel / Certificate Image" defaultValue={r.image} onChange={(url) => update(r.key, { image: url })} />
        </div>
      ))}

      <button
        type="button"
        onClick={() => setRows((list) => [...list, blank()])}
        className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-md border border-dashed border-gold/40 text-sm text-gold hover:bg-gold/5 sm:w-auto sm:px-4"
      >
        <Plus className="h-4 w-4" aria-hidden /> Add Award
      </button>
    </div>
  )
}
