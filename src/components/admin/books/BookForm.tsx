"use client"

import type { AdminEndpoint } from "@/lib/api/client"
import { AdminInput } from "@/components/admin/ui/AdminInput"
import { AdminTextarea } from "@/components/admin/ui/AdminTextarea"
import { AdminToggle } from "@/components/admin/ui/AdminToggle"
import { FileUpload } from "@/components/admin/ui/FileUpload"
import { RelationPicker } from "@/components/admin/ui/RelationPicker"
import { FieldGrid, FormActions, FormSection } from "@/components/admin/ui/FormLayout"
import { useAdminForm } from "@/components/admin/ui/useAdminForm"

export interface BookFormValues {
  title: string
  slug: string
  subtitle: string | null
  tagline: string | null
  series: string | null
  bookNumber: string | null
  author: string
  genre: string
  description: string
  coverImage: string
  amazonLink: string | null
  luluLink: string | null
  featured: boolean
  published: boolean
  sortOrder: number
  orishaIds: string[]
  musicIds: string[]
}

type Option = { id: string; label: string }

interface BookFormProps {
  /** REST endpoint the form is sent to (POST to create, PUT to update) */
  endpoint: AdminEndpoint
  book?: BookFormValues
  orishas: Option[]
  music: Option[]
}

export function BookForm({ endpoint, book, orishas, music }: BookFormProps) {
  const { state, pending, onSubmit, err } = useAdminForm(endpoint, "/admin/books")
  const v = (x: string | null | undefined) => x ?? ""

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <FormSection title="Details">
        <FieldGrid>
          <AdminInput label="Title" name="title" required defaultValue={v(book?.title)} error={err("title")} />
          <AdminInput label="Subtitle" name="subtitle" defaultValue={v(book?.subtitle)} error={err("subtitle")} />
        </FieldGrid>
        <AdminInput label="Tagline" name="tagline" defaultValue={v(book?.tagline)} error={err("tagline")} />
        <FieldGrid>
          <AdminInput label="Author" name="author" required defaultValue={book?.author ?? "Oriyomi Ismail"} error={err("author")} />
          <AdminInput label="Genre" name="genre" required placeholder="Epic Historical Fantasy" defaultValue={v(book?.genre)} error={err("genre")} />
          <AdminInput label="Series" name="series" placeholder="House of Orisha Series" defaultValue={v(book?.series)} error={err("series")} />
          <AdminInput label="Book Number" name="bookNumber" placeholder="Book One" defaultValue={v(book?.bookNumber)} error={err("bookNumber")} />
        </FieldGrid>
        <AdminTextarea label="Description" name="description" required rows={6} defaultValue={v(book?.description)} error={err("description")} />
      </FormSection>

      <FormSection title="Cover & Links">
        <FileUpload kind="image" name="coverImage" label="Cover Image" required defaultValue={book?.coverImage} error={err("coverImage")} />
        <FieldGrid>
          <AdminInput label="Amazon Link" name="amazonLink" type="url" hint="Leave blank if not on Amazon yet" placeholder="https://www.amazon.com/dp/…" defaultValue={v(book?.amazonLink)} error={err("amazonLink")} />
          <AdminInput label="Lulu Link" name="luluLink" type="url" placeholder="https://www.lulu.com/…" defaultValue={v(book?.luluLink)} error={err("luluLink")} />
        </FieldGrid>
      </FormSection>

      <FormSection title="Connections">
        <RelationPicker label="Related Orisha" name="orishaIds" options={orishas} selected={book?.orishaIds} />
        <RelationPicker label="Related Music" name="musicIds" options={music} selected={book?.musicIds} />
      </FormSection>

      <FormSection title="Visibility">
        <FieldGrid>
          <AdminToggle label="Published" name="published" description="Visible on the website" defaultChecked={book?.published ?? true} />
          <AdminToggle label="Featured" name="featured" description="Highlighted on the homepage" defaultChecked={book?.featured ?? false} />
          <AdminInput label="URL Slug" name="slug" hint="Leave blank to generate from the title" defaultValue={v(book?.slug)} error={err("slug")} />
          <AdminInput label="Sort Order" name="sortOrder" type="number" min={0} hint="Lower numbers appear first" defaultValue={book?.sortOrder ?? 0} error={err("sortOrder")} />
        </FieldGrid>
      </FormSection>

      <FormActions cancelHref="/admin/books" pending={pending} submitLabel={book ? "Save Changes" : "Create Book"} error={state.error} />
    </form>
  )
}
