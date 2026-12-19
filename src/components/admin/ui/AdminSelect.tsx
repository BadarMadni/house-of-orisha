import type { SelectHTMLAttributes } from "react"
import { CONTROL_CLASS, FieldShell } from "./FieldShell"

interface AdminSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  name: string
  options: readonly string[] | { value: string; label: string }[]
  placeholder?: string
  hint?: string
  error?: string
}

export function AdminSelect({ label, name, options, placeholder, hint, error, ...props }: AdminSelectProps) {
  const id = props.id ?? `field-${name}`
  const items = options.map((o) => (typeof o === "string" ? { value: o, label: o } : o))

  return (
    <FieldShell id={id} label={label} required={props.required} hint={hint} error={error}>
      <select
        id={id}
        name={name}
        aria-invalid={!!error}
        className={`${CONTROL_CLASS} min-h-11 appearance-none bg-[length:16px] bg-[right_0.75rem_center] bg-no-repeat pr-10`}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23C9A84C'%3E%3Cpath stroke-linecap='round' stroke-width='2' d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
        }}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {items.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </FieldShell>
  )
}
