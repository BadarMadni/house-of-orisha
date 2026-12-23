"use client"

import { Minus, Plus } from "lucide-react"

const MAX = 20 // matches the server-side limit

type Props = {
  value: number
  onChange: (next: number) => void
  min?: number
  disabled?: boolean
  size?: "sm" | "md"
}

/** − [n] + stepper. Buttons are at least 36px for touch screens. */
export function QuantityControl({ value, onChange, min = 1, disabled, size = "md" }: Props) {
  const box = size === "sm" ? "h-9 w-9" : "h-12 w-12"
  const btn = `flex ${box} items-center justify-center text-bone/60 transition-colors hover:text-gold disabled:opacity-30 disabled:hover:text-bone/60`

  return (
    <div className="inline-flex items-center border border-gold/20" role="group" aria-label="Quantity">
      <button
        type="button"
        className={btn}
        disabled={disabled || value <= min}
        onClick={() => onChange(value - 1)}
        aria-label="Decrease quantity"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className={`min-w-8 text-center text-sm text-bone ${size === "sm" ? "" : "min-w-10"}`} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={btn}
        disabled={disabled || value >= MAX}
        onClick={() => onChange(value + 1)}
        aria-label="Increase quantity"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
