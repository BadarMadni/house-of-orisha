import { LogOut } from "lucide-react"
import { logoutAction } from "@/app/admin/actions/auth"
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
      <form action={logoutAction}>
        <button
          type="submit"
          aria-label="Sign out"
          title="Sign out"
          className="flex h-10 w-10 items-center justify-center rounded-md text-bone/50 transition-colors hover:bg-crimson/10 hover:text-crimson"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </form>
    </div>
  )
}

export function AccountMenuSkeleton() {
  return <div className="h-10 animate-pulse rounded-md bg-ash/40" />
}
