"use client"

import type { AdminEndpoint } from "@/lib/api/client"
import { FILM_STATUSES } from "@/lib/admin/schemas/film"
import { AdminInput } from "@/components/admin/ui/AdminInput"
import { AdminSelect } from "@/components/admin/ui/AdminSelect"
import { AdminTextarea } from "@/components/admin/ui/AdminTextarea"
import { AdminToggle } from "@/components/admin/ui/AdminToggle"
import { FileUpload } from "@/components/admin/ui/FileUpload"
import { FieldGrid, FormActions, FormSection } from "@/components/admin/ui/FormLayout"
import { useAdminForm } from "@/components/admin/ui/useAdminForm"
import { AwardsEditor, type AwardRow } from "./AwardsEditor"
import { VideoField } from "./VideoField"

export interface FilmFormValues {
  title: string
  slug: string
  description: string
  videoUrl: string
  posterImage: string
  status: string
  relatedBookId: string | null
  published: boolean
  sortOrder: number
  awards: AwardRow[]
}

interface FilmFormProps {
  /** REST endpoint the form is sent to (POST to create, PUT to update) */
  endpoint: AdminEndpoint
  film?: FilmFormValues
  books: { id: string; label: string }[]
}

export function FilmForm({ endpoint, film, books }: FilmFormProps) {
  const { state, pending, onSubmit, err } = useAdminForm(endpoint, "/admin/films")
  const awardError = Object.entries(state.fieldErrors ?? {}).find(([k]) => k.startsWith("awards"))?.[1]

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <FormSection title="Film">
        <FieldGrid>
          <AdminInput label="Title" name="title" required defaultValue={film?.title} error={err("title")} />
          <AdminSelect label="Status" name="status" required options={FILM_STATUSES} defaultValue={film?.status ?? "Released"} error={err("status")} />
        </FieldGrid>
        <AdminTextarea label="Description" name="description" required rows={5} defaultValue={film?.description} error={err("description")} />
        <AdminSelect
          label="Related Book"
          name="relatedBookId"
          placeholder="— None —"
          options={books.map((b) => ({ value: b.id, label: b.label }))}
          defaultValue={film?.relatedBookId ?? ""}
        />
      </FormSection>

      <FormSection title="Media">
        <FileUpload kind="image" name="posterImage" label="Poster Image" required defaultValue={film?.posterImage} error={err("posterImage")} />
        <VideoField defaultValue={film?.videoUrl} error={err("videoUrl")} />
      </FormSection>

      <FormSection title="Awards & Recognition">
        <AwardsEditor initial={film?.awards ?? []} error={awardError} />
      </FormSection>

      <FormSection title="Visibility">
        <FieldGrid>
          <AdminToggle label="Published" name="published" description="Visible on the website" defaultChecked={film?.published ?? true} />
          <AdminInput label="Sort Order" name="sortOrder" type="number" min={0} hint="Lower numbers appear first" defaultValue={film?.sortOrder ?? 0} error={err("sortOrder")} />
          <AdminInput label="URL Slug" name="slug" hint="Leave blank to generate from the title" defaultValue={film?.slug} error={err("slug")} />
        </FieldGrid>
      </FormSection>

      <FormActions cancelHref="/admin/films" pending={pending} submitLabel={film ? "Save Changes" : "Create Film"} error={state.error} />
    </form>
  )
}
