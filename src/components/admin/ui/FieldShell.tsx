import type { ReactNode } from "react"

interface FieldShellProps {
  id: string
  label: string
  required?: boolean
  hint?: string
  error?: string
  children: ReactNode
}

/** Label + hint + error wrapper shared by all admin form controls. */
export function FieldShell({ id, label, required, hint, error, children }: FieldShellProps) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block font-[family-name:var(--font-cinzel)] text-[11px] uppercase tracking-[0.2em] text-gold/80"
      >
        {label}
        {required && <span className="ml-1 text-crimson">*</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="text-xs text-bone/40">{hint}</p>}
      {error && <p id={`${id}-error`} role="alert" className="text-xs text-crimson">{error}</p>}
    </div>
  )
}

export const CONTROL_CLASS =
  "w-full rounded-md border border-ash bg-charcoal px-3.5 py-2.5 text-sm text-bone placeholder:text-bone/30 transition-colors focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/40 disabled:opacity-50 aria-[invalid=true]:border-crimson"
