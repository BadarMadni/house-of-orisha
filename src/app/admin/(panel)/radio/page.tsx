import { Suspense } from "react"
import type { Metadata } from "next"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth/session"
import { RadioForm } from "@/components/admin/radio/RadioForm"
import { PageHeader } from "@/components/admin/ui/PageHeader"
import { ListSkeleton } from "@/components/admin/list/ContentList"

export const metadata: Metadata = { title: "Radio Settings" }

const DEFAULTS = {
  streamUrl: "https://api.nobexradio.com/hls/hoorradio/playlist.m3u8",
  stationName: "HOOR RADIO",
  tagline: "Your Music. Your Stories. Your World.",
  enabled: true,
}

async function RadioSettingsForm() {
  await requireAdmin()
  const settings = await prisma.radioSettings.findUnique({ where: { id: "singleton" } })
  return <RadioForm settings={settings ?? DEFAULTS} />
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
