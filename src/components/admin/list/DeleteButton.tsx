"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Trash2 } from "lucide-react"
import { api, isSignedOut } from "@/lib/api/client"
import { useToast } from "@/components/admin/toast/ToastProvider"

interface DeleteButtonProps {
  label: string
  /** REST endpoint, e.g. /api/admin/books/<id> — sent a DELETE */
  url: string
}

/** Two-step inline confirm — no browser dialogs, works on touch. */
export function DeleteButton({ label, url }: DeleteButtonProps) {
  const [confirming, setConfirming] = useState(false)
  const [pending, startTransition] = useTransition()
  const toast = useToast()
  const router = useRouter()

  function handleDelete() {
    startTransition(async () => {
      const res = await api("DELETE", url)
      if (res.ok) {
        toast.success(`"${label}" deleted`)
        router.refresh()
      } else {
        if (isSignedOut(res)) router.replace("/admin/login")
        toast.error(`Could not delete "${label}": ${res.error}`)
      }
      setConfirming(false)
    })
  }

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
        onClick={handleDelete}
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
    </div>
  )
}
