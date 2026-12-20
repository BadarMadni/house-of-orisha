import { Suspense } from "react"
import type { Metadata } from "next"
import { getRadio } from "@/lib/services/radio"
import { requireAdmin } from "@/lib/auth/session"
import { RadioForm } from "@/components/admin/radio/RadioForm"
import { PageHeader } from "@/components/admin/ui/PageHeader"
import { ListSkeleton } from "@/components/admin/list/ContentList"

export const metadata: Metadata = { title: "Radio Settings" }

async function RadioSettingsForm() {
  await requireAdmin()
  return <RadioForm settings={await getRadio()} />
}

export default function AdminRadioPage() {
  return (
    <>
      <PageHeader title="Radio Settings" description="Control the HOOR Radio stream and homepage section." />
      <Suspense fallback={<ListSkeleton rows={2} />}>
        <RadioSettingsForm />
      </Suspense>
    </>
  )
}
