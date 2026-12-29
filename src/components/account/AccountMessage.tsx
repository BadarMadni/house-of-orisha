type Props = { tone?: "error" | "success"; children: React.ReactNode }

/** Inline message box (announced to screen readers). */
export function AccountMessage({ tone = "error", children }: Props) {
  const color = tone === "error" ? "border-crimson/40 bg-crimson/10 text-red-300" : "border-gold/30 bg-gold/5 text-gold"
  return (
    <p role={tone === "error" ? "alert" : "status"} className={`border px-4 py-3 text-sm ${color}`}>
      {children}
    </p>
  )
}
