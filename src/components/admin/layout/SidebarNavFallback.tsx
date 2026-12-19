import { ADMIN_NAV } from "./nav-items"

/** Static placeholder shown while the active route resolves. */
export function SidebarNavFallback() {
  return (
    <div className="flex flex-1 flex-col gap-1 px-3 py-4" aria-hidden>
      {ADMIN_NAV.map(({ label, icon: Icon }) => (
        <div key={label} className="flex min-h-11 items-center gap-3 px-3 text-sm text-bone/40">
          <Icon className="h-4 w-4" />
          {label}
        </div>
      ))}
    </div>
  )
}
