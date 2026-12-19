import type { InputHTMLAttributes } from "react"

interface AdminInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  name: string
  hint?: string
  error?: string
}

export function AdminInput({ label, name, hint, error, className = "", ...props }: AdminInputProps) {
  const id = props.id ?? `field-${name}`
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block font-[family-name:var(--font-cinzel)] text-[11px] uppercase tracking-[0.2em] text-gold/80"
      >
        {label}
        {props.required && <span className="ml-1 text-crimson">*</span>}
      </label>
      <input
        id={id}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={`w-full rounded-md border border-ash bg-charcoal px-3.5 py-2.5 text-sm text-bone placeholder:text-bone/30 transition-colors focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold/40 disabled:opacity-50 aria-[invalid=true]:border-crimson ${className}`}
        {...props}
      />
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-bone/40">{hint}</p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-xs text-crimson">{error}</p>
      )}
    </div>
  )
}
