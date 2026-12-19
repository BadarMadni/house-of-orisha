"use client"

interface CategoryFilterProps {
  categories: string[]
  active: string
  onChange: (category: string) => void
}

export function CategoryFilter({ categories, active, onChange }: CategoryFilterProps) {
  return (
    <div role="tablist" aria-label="Filter by category" className="flex flex-wrap justify-center gap-2 sm:gap-3">
      {["All", ...categories].map((c) => {
        const selected = c === active
        return (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(c)}
            className={`min-h-10 border px-4 font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.25em] uppercase transition-colors duration-300 sm:px-5 ${
              selected
                ? "border-gold bg-gold/10 text-gold"
                : "border-gold/15 text-bone/50 hover:border-gold/40 hover:text-gold"
            }`}
          >
            {c}
          </button>
        )
      })}
    </div>
  )
}
