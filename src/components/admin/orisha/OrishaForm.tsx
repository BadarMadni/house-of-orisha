"use client"

import type { FormState } from "@/lib/admin/form-state"
import { AdminInput } from "@/components/admin/ui/AdminInput"
import { AdminTextarea } from "@/components/admin/ui/AdminTextarea"
import { AdminToggle } from "@/components/admin/ui/AdminToggle"
import { FileUpload } from "@/components/admin/ui/FileUpload"
import { RelationPicker } from "@/components/admin/ui/RelationPicker"
import { FieldGrid, FormActions, FormSection } from "@/components/admin/ui/FormLayout"
import { useAdminForm } from "@/components/admin/ui/useAdminForm"
import { GalleryEditor, type GalleryRow } from "./GalleryEditor"

export interface OrishaFormValues {
  name: string
  slug: string
  epithet: string
  description: string
  profileImage: string
  domain: string | null
  numeral: string | null
  summary: string | null
  featured: boolean
  published: boolean
  sortOrder: number
  bookIds: string[]
  musicIds: string[]
  gallery: GalleryRow[]
}

type Option = { id: string; label: string }

interface OrishaFormProps {
  action: (prev: FormState, fd: FormData) => Promise<FormState>
  orisha?: OrishaFormValues
  books: Option[]
  music: Option[]
}

export function OrishaForm({ action, orisha, books, music }: OrishaFormProps) {
  const { state, pending, onSubmit, err } = useAdminForm(action, "/admin/orisha")
  const v = (x: string | null | undefined) => x ?? ""
  const galleryError = Object.entries(state.fieldErrors ?? {}).find(([k]) => k.startsWith("gallery"))?.[1]

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <FormSection title="Character">
        <FieldGrid>
          <AdminInput label="Name" name="name" required hint="Keep Yoruba diacritics exactly, e.g. Sàngó, Ọ̀ṣun" defaultValue={v(orisha?.name)} error={err("name")} />
          <AdminInput label="Title / Epithet" name="epithet" required placeholder="The Thunder King" defaultValue={v(orisha?.epithet)} error={err("epithet")} />
          <AdminInput label="Domain / Powers" name="domain" placeholder="Thunder, Lightning, Justice" defaultValue={v(orisha?.domain)} error={err("domain")} />
          <AdminInput label="Numeral" name="numeral" placeholder="I, II, III…" defaultValue={v(orisha?.numeral)} error={err("numeral")} />
        </FieldGrid>
        <AdminTextarea label="Description" name="description" required rows={5} defaultValue={v(orisha?.description)} error={err("description")} />
      </FormSection>

      <FormSection title="Images">
        <FileUpload kind="image" name="profileImage" label="Profile Image" required defaultValue={orisha?.profileImage} error={err("profileImage")} />
        <GalleryEditor initial={orisha?.gallery ?? []} error={galleryError} />
      </FormSection>

      <FormSection title="Connections">
        <RelationPicker label="Related Books" name="bookIds" options={books} selected={orisha?.bookIds} />
        <RelationPicker label="Related Music" name="musicIds" options={music} selected={orisha?.musicIds} />
      </FormSection>

      <FormSection title="Homepage & Visibility">
        <FieldGrid>
          <AdminToggle label="Published" name="published" description="Visible on The Chambers page" defaultChecked={orisha?.published ?? true} />
          <AdminToggle label="Featured" name="featured" description="Shown in homepage Worlds section" defaultChecked={orisha?.featured ?? false} />
        </FieldGrid>
        <AdminInput label="Homepage Tagline" name="summary" placeholder="God of Thunder, Lightning, and Justice" hint="Short line under the name on the homepage card" defaultValue={v(orisha?.summary)} error={err("summary")} />
        <FieldGrid>
          <AdminInput label="Sort Order" name="sortOrder" type="number" min={0} hint="Lower numbers appear first" defaultValue={orisha?.sortOrder ?? 0} error={err("sortOrder")} />
          <AdminInput label="URL Slug" name="slug" hint="Leave blank to generate from the name" defaultValue={v(orisha?.slug)} error={err("slug")} />
        </FieldGrid>
      </FormSection>

      <FormActions cancelHref="/admin/orisha" pending={pending} submitLabel={orisha ? "Save Changes" : "Create Orisha"} error={state.error} />
    </form>
  )
}
