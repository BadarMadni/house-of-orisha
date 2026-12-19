import type { ButtonHTMLAttributes } from "react"
import { Loader2 } from "lucide-react"

type Variant = "primary" | "secondary" | "danger" | "ghost"

interface AdminButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  loading?: boolean
}

const VARIANTS: Record<Variant, string> = {
  primary: "bg-gold text-obsidian hover:bg-gold-light",
  secondary: "border border-gold/40 text-gold hover:bg-gold/10",
  danger: "border border-crimson/50 text-crimson hover:bg-crimson/10",
  ghost: "text-bone/70 hover:bg-white/5 hover:text-bone",
}

export function AdminButton({
  variant = "primary",
  loading = false,
  className = "",
  children,
  disabled,
  ...props
}: AdminButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${className}`}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
      {children}
    </button>
  )
}
