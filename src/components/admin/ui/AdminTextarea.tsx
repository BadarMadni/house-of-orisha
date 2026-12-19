import type { TextareaHTMLAttributes } from "react"
import { CONTROL_CLASS, FieldShell } from "./FieldShell"

interface AdminTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  name: string
  hint?: string
  error?: string
}

export function AdminTextarea({ label, name, hint, error, rows = 5, ...props }: AdminTextareaProps) {
  const id = props.id ?? `field-${name}`
  return (
    <FieldShell id={id} label={label} required={props.required} hint={hint} error={error}>
      <textarea
        id={id}
        name={name}
        rows={rows}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={`${CONTROL_CLASS} min-h-28 resize-y leading-relaxed`}
        {...props}
      />
    </FieldShell>
  )
}
