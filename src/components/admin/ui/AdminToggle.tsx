interface AdminToggleProps {
  label: string
  name: string
  defaultChecked?: boolean
  description?: string
}

/** Accessible switch built on a native checkbox (works without JS). */
export function AdminToggle({ label, name, defaultChecked, description }: AdminToggleProps) {
  const id = `field-${name}`
  return (
    <label
      htmlFor={id}
      className="flex min-h-12 cursor-pointer items-center justify-between gap-4 rounded-md border border-ash bg-charcoal px-4 py-3"
    >
      <span className="min-w-0">
        <span className="block text-sm text-bone">{label}</span>
        {description && <span className="block text-xs text-bone/40">{description}</span>}
      </span>
      <span className="relative inline-flex shrink-0">
        <input id={id} name={name} type="checkbox" defaultChecked={defaultChecked} className="peer sr-only" />
        <span className="h-6 w-11 rounded-full bg-ash transition-colors peer-checked:bg-gold peer-focus-visible:ring-2 peer-focus-visible:ring-gold/60" />
        <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-bone transition-transform peer-checked:translate-x-5" />
      </span>
    </label>
  )
}
