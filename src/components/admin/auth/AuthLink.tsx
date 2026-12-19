import Link from "next/link"

/** Small gold text link under auth forms (≥44px tap target on touch screens). */
export function AuthLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center text-sm text-gold/70 underline-offset-4 transition-colors hover:text-gold hover:underline"
    >
      {children}
    </Link>
  )
}
