import { LogoutButton } from "./LogoutButton"
import { getAdmin } from "@/lib/auth/session"

/** Server component — reads the session, so render inside <Suspense>. */
export async function AccountMenu() {
  const admin = await getAdmin()
  if (!admin) return null

  return (
    <div className="flex items-center gap-3">
      <div
        aria-hidden
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 font-[family-name:var(--font-cinzel)] text-sm text-gold"
      >
        {admin.name.charAt(0).toUpperCase()}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm text-bone">{admin.name}</p>
        <p className="truncate text-xs text-bone/40">{admin.email}</p>
      </div>
      <LogoutButton />
    </div>
  )
}

export function AccountMenuSkeleton() {
  return <div className="h-10 animate-pulse rounded-md bg-ash/40" />
}
