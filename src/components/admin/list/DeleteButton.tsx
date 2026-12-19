"use client"

import { useState, useTransition } from "react"
import { Trash2 } from "lucide-react"

interface DeleteButtonProps {
  label: string
  action: () => Promise<{ error?: string } | void>
}

/** Two-step inline confirm — no browser dialogs, works on touch. */
export function DeleteButton({ label, action }: DeleteButtonProps) {
  const [confirming, setConfirming] = useState(false)
  const [error, setError] = useState<string>()
  const [pending, startTransition] = useTransition()

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        aria-label={`Delete ${label}`}
        className="inline-flex h-10 w-10 items-center justify-center rounded-md text-bone/40 transition-colors hover:bg-crimson/10 hover:text-crimson"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    )
  }

  return (
    <div className="flex items-center gap-1" role="group" aria-label={`Confirm delete ${label}`}>
      <button
        type="button"
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            const res = await action()
            if (res && res.error) {
              setError(res.error)
              setConfirming(false)
            }
          })
        }
        className="inline-flex min-h-10 items-center rounded-md bg-crimson px-3 text-xs font-semibold text-bone disabled:opacity-50"
      >
        {pending ? "Deleting…" : "Delete"}
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() => setConfirming(false)}
        className="inline-flex min-h-10 items-center rounded-md px-3 text-xs text-bone/60 hover:bg-white/5"
      >
        Cancel
      </button>
      {error && <span role="alert" className="text-xs text-crimson">{error}</span>}
    </div>
  )
}
