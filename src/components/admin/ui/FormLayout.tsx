import Link from "next/link"
import type { ReactNode } from "react"
import { AdminButton } from "./AdminButton"

export function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-lg border border-ash bg-charcoal/50 p-4 sm:p-6">
      <h2 className="mb-5 font-[family-name:var(--font-cinzel)] text-sm uppercase tracking-[0.25em] text-gold/70">
        {title}
      </h2>
      <div className="space-y-5">{children}</div>
    </section>
  )
}

/** Two columns from md up, one column on phones. */
export function FieldGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-1 gap-5 md:grid-cols-2">{children}</div>
}

interface FormActionsProps {
  cancelHref: string
  pending: boolean
  submitLabel: string
  error?: string
}

/** Sticky on phones so Save is always reachable. */
export function FormActions({ cancelHref, pending, submitLabel, error }: FormActionsProps) {
  return (
    <div className="sticky bottom-0 z-10 -mx-4 border-t border-ash bg-obsidian/95 px-4 py-3 backdrop-blur sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:px-0 sm:py-0">
      {error && (
        <p role="alert" className="mb-3 rounded-md border border-crimson/40 bg-crimson/10 px-3 py-2 text-sm text-crimson">
          {error}
        </p>
      )}
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Link
          href={cancelHref}
          className="inline-flex min-h-10 items-center justify-center rounded-md px-4 text-sm text-bone/60 hover:bg-white/5 hover:text-bone"
        >
          Cancel
        </Link>
        <AdminButton type="submit" loading={pending} className="sm:min-w-36">
          {pending ? "Saving…" : submitLabel}
        </AdminButton>
      </div>
    </div>
  )
}
