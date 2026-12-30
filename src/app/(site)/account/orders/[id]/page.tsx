import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { AccountShell } from "@/components/account/AccountShell"
import { OrderDetailView } from "@/components/account/OrderDetailView"
import { PanelSkeleton } from "@/components/account/PanelSkeleton"

export const metadata: Metadata = {
  title: "Order Details | House of Orisha",
  robots: { index: false, follow: false },
}

async function OrderContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!/^\d{1,20}$/.test(id)) notFound()
  return <OrderDetailView orderId={id} />
}

export default function OrderPage({ params }: PageProps<"/account/orders/[id]">) {
  return (
    <AccountShell title="Order Details" back={{ href: "/account", label: "Back to My Account" }}>
      <Suspense fallback={<PanelSkeleton rows={3} />}>
        <OrderContent params={params} />
      </Suspense>
    </AccountShell>
  )
}
