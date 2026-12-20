"use client"

import type { AdminEndpoint } from "@/lib/api/client"
import { MUSIC_CATEGORIES } from "@/lib/admin/schemas/music"
import { AdminInput } from "@/components/admin/ui/AdminInput"
import { AdminToggle } from "@/components/admin/ui/AdminToggle"
import { FileUpload } from "@/components/admin/ui/FileUpload"
import { RelationPicker } from "@/components/admin/ui/RelationPicker"
import { FieldGrid, FormActions, FormSection } from "@/components/admin/ui/FormLayout"
import { useAdminForm } from "@/components/admin/ui/useAdminForm"

export interface MusicFormValues {
  title: string
  slug: string
  category: string
  relatedProject: string | null
  audioFile: string | null
  duration: string | null
  featured: boolean
  published: boolean
  sortOrder: number
  bookIds: string[]
  orishaIds: string[]
}

type Option = { id: string; label: string }

interface MusicFormProps {
  /** REST endpoint the form is sent to (POST to create, PUT to update) */
  endpoint: AdminEndpoint
  track?: MusicFormValues
  books: Option[]
  orishas: Option[]
}

export function MusicForm({ endpoint, track, books, orishas }: MusicFormProps) {
  const { state, pending, onSubmit, err } = useAdminForm(endpoint, "/admin/music")
  const v = (x: string | null | undefined) => x ?? ""

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <FormSection title="Track">
        <FieldGrid>
          <AdminInput label="Song Title" name="title" required defaultValue={v(track?.title)} error={err("title")} />
          <AdminInput
            label="Category"
            name="category"
            required
            list="music-categories"
            placeholder="Book / Film Soundtrack"
            defaultValue={v(track?.category)}
            error={err("category")}
          />
          <AdminInput label="Related Project" name="relatedProject" placeholder="House of Orisha — Book Series" defaultValue={v(track?.relatedProject)} error={err("relatedProject")} />
          <AdminInput label="Duration" name="duration" placeholder="3:45" inputMode="numeric" defaultValue={v(track?.duration)} error={err("duration")} />
        </FieldGrid>
        <datalist id="music-categories">
          {MUSIC_CATEGORIES.map((c) => <option key={c} value={c} />)}
        </datalist>
      </FormSection>

      <FormSection title="Audio">
        <FileUpload kind="audio" name="audioFile" label="Audio File" defaultValue={track?.audioFile} error={err("audioFile")} />
      </FormSection>

      <FormSection title="Connections">
        <RelationPicker label="Related Books" name="bookIds" options={books} selected={track?.bookIds} />
        <RelationPicker label="Related Orisha" name="orishaIds" options={orishas} selected={track?.orishaIds} />
      </FormSection>

      <FormSection title="Visibility">
        <FieldGrid>
          <AdminToggle label="Published" name="published" description="Visible on the website" defaultChecked={track?.published ?? true} />
          <AdminToggle label="Featured" name="featured" description="Highlighted on the homepage" defaultChecked={track?.featured ?? false} />
          <AdminInput label="URL Slug" name="slug" hint="Leave blank to generate from the title" defaultValue={v(track?.slug)} error={err("slug")} />
          <AdminInput label="Sort Order" name="sortOrder" type="number" min={0} hint="Lower numbers appear first" defaultValue={track?.sortOrder ?? 0} error={err("sortOrder")} />
        </FieldGrid>
      </FormSection>

      <FormActions cancelHref="/admin/music" pending={pending} submitLabel={track ? "Save Changes" : "Create Track"} error={state.error} />
    </form>
  )
}
