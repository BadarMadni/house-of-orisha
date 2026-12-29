import { Suspense } from "react"
import type { Metadata } from "next"
import { AccountApp } from "@/components/account/AccountApp"
import { AccountShell } from "@/components/account/AccountShell"
import { PanelSkeleton } from "@/components/account/PanelSkeleton"

export const metadata: Metadata = {
  title: "My Account | House of Orisha",
  description: "Sign in to see your House of Orisha orders, tracking and saved addresses.",
  robots: { index: false, follow: false },
}

export default function AccountPage() {
  return (
    <AccountShell title="My Account">
      <Suspense fallback={<PanelSkeleton rows={3} />}>
        <AccountApp />
      </Suspense>
    </AccountShell>
  )
}
