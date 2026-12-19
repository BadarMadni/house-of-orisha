interface RelationPickerProps {
  label: string
  name: string
  options: { id: string; label: string }[]
  selected?: string[]
  hint?: string
}

/** Multi-select as a checkbox grid — touch-friendly and works without JS. */
export function RelationPicker({ label, name, options, selected = [], hint }: RelationPickerProps) {
  return (
    <fieldset className="space-y-2">
      <legend className="font-[family-name:var(--font-cinzel)] text-[11px] uppercase tracking-[0.2em] text-gold/80">
        {label}
      </legend>
      {hint && <p className="text-xs text-bone/40">{hint}</p>}
      {options.length === 0 ? (
        <p className="text-sm text-bone/40">Nothing to link yet.</p>
      ) : (
        <div className="grid max-h-60 grid-cols-1 gap-2 overflow-y-auto rounded-md border border-ash bg-charcoal p-2 sm:grid-cols-2">
          {options.map((o) => (
            <label
              key={o.id}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded px-2 text-sm text-bone/80 hover:bg-white/5"
            >
              <input
                type="checkbox"
                name={name}
                value={o.id}
                defaultChecked={selected.includes(o.id)}
                className="h-4 w-4 shrink-0 accent-[#C9A84C]"
              />
              <span className="truncate">{o.label}</span>
            </label>
          ))}
        </div>
      )}
    </fieldset>
  )
}
