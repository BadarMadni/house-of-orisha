import { Suspense } from "react"
import type { Metadata } from "next"
import { AdminShell } from "@/components/admin/layout/AdminShell"
import { ToastProvider } from "@/components/admin/toast/ToastProvider"
import { AccountMenu, AccountMenuSkeleton } from "@/components/admin/layout/AccountMenu"

export const metadata: Metadata = {
  title: { default: "Admin | House of Orisha", template: "%s | HoO Admin" },
  robots: { index: false, follow: false },
}

export default function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      <AdminShell
        account={
          <Suspense fallback={<AccountMenuSkeleton />}>
            <AccountMenu />
          </Suspense>
        }
      >
        {children}
      </AdminShell>
    </ToastProvider>
  )
}
