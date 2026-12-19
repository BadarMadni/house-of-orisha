"use client"

import { updateRadio } from "@/app/admin/actions/radio"
import { AdminInput } from "@/components/admin/ui/AdminInput"
import { AdminToggle } from "@/components/admin/ui/AdminToggle"
import { FormActions, FormSection } from "@/components/admin/ui/FormLayout"
import { useAdminForm } from "@/components/admin/ui/useAdminForm"

interface RadioFormProps {
  settings: { streamUrl: string; stationName: string; tagline: string; enabled: boolean }
}

export function RadioForm({ settings }: RadioFormProps) {
  const { state, pending, onSubmit, err } = useAdminForm(updateRadio, "/admin/radio")

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <FormSection title="Station">
        <AdminInput label="Station Name" name="stationName" required defaultValue={settings.stationName} error={err("stationName")} />
        <AdminInput label="Tagline" name="tagline" required defaultValue={settings.tagline} error={err("tagline")} />
        <AdminInput
          label="Stream URL"
          name="streamUrl"
          type="url"
          required
          hint="HLS (.m3u8) or MP3 stream from your radio provider (Nobex)"
          defaultValue={settings.streamUrl}
          error={err("streamUrl")}
        />
      </FormSection>

      <FormSection title="Homepage">
        <AdminToggle
          label="Show radio on homepage"
          name="enabled"
          description="Turn off to hide the HOOR Radio section from the homepage"
          defaultChecked={settings.enabled}
        />
      </FormSection>

      <FormActions cancelHref="/admin" pending={pending} submitLabel="Save Settings" error={state.error} />
    </form>
  )
}
