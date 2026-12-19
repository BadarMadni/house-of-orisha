import type { ReactNode } from "react"

/** Inline status box used by the auth forms. */
export function AuthNotice({ tone, children }: { tone: "error" | "success"; children: ReactNode }) {
  const styles =
    tone === "error"
      ? "border-crimson/40 bg-crimson/10 text-crimson"
      : "border-gold/30 bg-gold/10 text-bone/80"
  return (
    <p role={tone === "error" ? "alert" : "status"} className={`rounded-md border px-3 py-2 text-sm leading-relaxed ${styles}`}>
      {children}
    </p>
  )
}
