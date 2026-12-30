import type { Tone } from "@/lib/customer/format"

const TONES: Record<Tone, string> = {
  gold: "border-gold/40 text-gold",
  green: "border-emerald-500/40 text-emerald-400",
  red: "border-crimson/50 text-red-400",
  muted: "border-bone/20 text-bone/50",
}

/** Small outlined pill for order / shipment status. */
export function StatusBadge({ label, tone }: { label: string; tone: Tone }) {
  return (
    <span className={`inline-block border px-2.5 py-1 text-[10px] tracking-[0.15em] uppercase ${TONES[tone]}`}>
      {label}
    </span>
  )
}
