import type { InputHTMLAttributes } from "react"
import { CONTROL_CLASS, FieldShell } from "./FieldShell"

interface AdminInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  name: string
  hint?: string
  error?: string
}

export function AdminInput({ label, name, hint, error, className = "", ...props }: AdminInputProps) {
  const id = props.id ?? `field-${name}`
  return (
    <FieldShell id={id} label={label} required={props.required} hint={hint} error={error}>
      <input
        id={id}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={`${CONTROL_CLASS} min-h-11 ${className}`}
        {...props}
      />
    </FieldShell>
  )
}
