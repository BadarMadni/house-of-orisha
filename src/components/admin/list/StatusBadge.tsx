type Tone = "gold" | "green" | "muted" | "red"

const TONES: Record<Tone, string> = {
  gold: "border-gold/40 bg-gold/10 text-gold",
  green: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  muted: "border-ash bg-ash/40 text-bone/50",
  red: "border-crimson/40 bg-crimson/10 text-crimson",
}

export interface Badge {
  label: string
  tone: Tone
}

export function StatusBadge({ label, tone }: Badge) {
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${TONES[tone]}`}>
      {label}
    </span>
  )
}

export function publishBadges(published: boolean, featured?: boolean): Badge[] {
  const out: Badge[] = [published ? { label: "Published", tone: "green" } : { label: "Draft", tone: "muted" }]
  if (featured) out.push({ label: "Featured", tone: "gold" })
  return out
}
