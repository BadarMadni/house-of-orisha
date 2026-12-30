import Link from "next/link"
import { UserRound } from "lucide-react"

/** Header link to the customer account (sign in or dashboard). */
export function AccountButton() {
  return (
    <Link
      href="/account"
      aria-label="My account"
      className="relative z-50 flex h-10 w-10 items-center justify-center text-bone/70 transition-colors hover:text-gold"
    >
      <UserRound className="h-5 w-5" strokeWidth={1.5} />
    </Link>
  )
}
