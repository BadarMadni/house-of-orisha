"use client"

import { useId, useRef, useState } from "react"
import { Trash2, UploadCloud } from "lucide-react"
import { UPLOAD_RULES, type UploadKind } from "@/lib/upload-rules"
import { FieldShell } from "./FieldShell"
import { MediaPreview } from "./MediaPreview"
import { uploadFile } from "./upload-file"
import { useToast } from "@/components/admin/toast/ToastProvider"

interface FileUploadProps {
  kind: UploadKind
  /** Omit when the value is managed by a parent via onChange. */
  name?: string
  label: string
  defaultValue?: string | null
  required?: boolean
  error?: string
  onChange?: (url: string) => void
  /** Extra guidance shown before the file-type rule, e.g. recommended size. */
  hint?: string
}

export function FileUpload({ kind, name, label, defaultValue, required, error, onChange, hint }: FileUploadProps) {
  const id = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [url, setUrl] = useState(defaultValue ?? "")
  const [progress, setProgress] = useState<number | null>(null)
  const [uploadError, setUploadError] = useState<string>()
  const rule = UPLOAD_RULES[kind]
  const toast = useToast()

  function update(next: string) {
    setUrl(next)
    onChange?.(next)
  }

  async function handleFile(file: File | undefined) {
    if (!file) return
    setUploadError(undefined)
    setProgress(0)
    try {
      update(await uploadFile(kind, file, setProgress))
      toast.success(`${label} uploaded — remember to save`)
    } catch (e) {
      const message = e instanceof Error ? e.message : "Upload failed"
      setUploadError(message)
      toast.error(`${label} upload failed: ${message}`)
    } finally {
      setProgress(null)
      if (inputRef.current) inputRef.current.value = ""
    }
  }

  const uploading = progress !== null

  return (
    <FieldShell id={id} label={label} required={required} hint={hint ? `${hint} · ${rule.label}` : rule.label} error={uploadError ?? error}>
      {name && <input type="hidden" name={name} value={url} />}
      <div className="flex flex-col gap-3 rounded-md border border-dashed border-ash bg-charcoal/60 p-3 sm:flex-row sm:items-center sm:p-4">
        {url && <MediaPreview kind={kind} url={url} alt={label} />}

        <div className="flex flex-1 flex-wrap items-center gap-2">
          <input
            ref={inputRef}
            id={id}
            type="file"
            accept={rule.accept}
            className="sr-only"
            disabled={uploading}
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
          <label
            htmlFor={id}
            className={`inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-md border border-gold/40 px-4 text-sm text-gold transition-colors hover:bg-gold/10 ${uploading ? "pointer-events-none opacity-50" : ""}`}
          >
            <UploadCloud className="h-4 w-4" aria-hidden />
            {url ? "Replace" : "Upload"}
          </label>
          {url && !uploading && !required && (
            <button
              type="button"
              onClick={() => update("")}
              className="inline-flex min-h-10 items-center gap-2 rounded-md px-3 text-sm text-bone/50 hover:text-crimson"
            >
              <Trash2 className="h-4 w-4" aria-hidden /> Remove
            </button>
          )}
          {uploading && (
            <div className="flex w-full items-center gap-3" aria-live="polite">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ash">
                <div className="h-full bg-gold transition-all" style={{ width: `${progress}%` }} />
              </div>
              <span className="w-10 text-right text-xs text-bone/60">{progress}%</span>
            </div>
          )}
        </div>
      </div>
    </FieldShell>
  )
}
