import { Suspense } from "react"
import type { Metadata } from "next"
import { PageHeader } from "@/components/admin/ui/PageHeader"
import { DashboardStats, DashboardStatsSkeleton } from "@/components/admin/dashboard/DashboardStats"
import { QuickActions } from "@/components/admin/dashboard/QuickActions"

export const metadata: Metadata = { title: "Dashboard" }

export default function AdminDashboardPage() {
  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Manage books, music, films, Orisha characters and announcements."
      />
      <Suspense fallback={<DashboardStatsSkeleton />}>
        <DashboardStats />
      </Suspense>
      <QuickActions />
    </>
  )
}
