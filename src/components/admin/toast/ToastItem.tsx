"use client"

import { CheckCircle2, X, XCircle } from "lucide-react"

export type ToastTone = "success" | "error"

export interface Toast {
  id: number
  tone: ToastTone
  message: string
}

const STYLES: Record<ToastTone, string> = {
  success: "border-emerald-500/40 text-emerald-300",
  error: "border-crimson/50 text-crimson",
}

export function ToastItem({ toast, onClose }: { toast: Toast; onClose: () => void }) {
  const Icon = toast.tone === "success" ? CheckCircle2 : XCircle

  return (
    <div
      role={toast.tone === "error" ? "alert" : "status"}
      className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-lg border bg-charcoal/95 px-4 py-3 shadow-2xl backdrop-blur animate-[toast-in_200ms_ease-out] sm:w-96 ${STYLES[toast.tone]}`}
    >
      <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
      <p className="flex-1 text-sm leading-snug text-bone">{toast.message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="-mr-1 flex h-7 w-7 shrink-0 items-center justify-center rounded text-bone/40 hover:bg-white/5 hover:text-bone"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}
