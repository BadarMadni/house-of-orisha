"use client"

import type { AdminEndpoint } from "@/lib/api/client"
import { ANNOUNCEMENT_CATEGORIES } from "@/lib/admin/schemas/announcement"
import { AdminInput } from "@/components/admin/ui/AdminInput"
import { AdminSelect } from "@/components/admin/ui/AdminSelect"
import { AdminTextarea } from "@/components/admin/ui/AdminTextarea"
import { AdminToggle } from "@/components/admin/ui/AdminToggle"
import { FileUpload } from "@/components/admin/ui/FileUpload"
import { FieldGrid, FormActions, FormSection } from "@/components/admin/ui/FormLayout"
import { useAdminForm } from "@/components/admin/ui/useAdminForm"

export interface AnnouncementFormValues {
  title: string
  slug: string
  content: string
  featuredImage: string | null
  category: string
  publishDate: Date
  published: boolean
}

interface AnnouncementFormProps {
  /** REST endpoint the form is sent to (POST to create, PUT to update) */
  endpoint: AdminEndpoint
  announcement?: AnnouncementFormValues
  today: string
}

export function AnnouncementForm({ endpoint, announcement, today }: AnnouncementFormProps) {
  const { state, pending, onSubmit, err } = useAdminForm(endpoint, "/admin/announcements")
  const date = announcement ? announcement.publishDate.toISOString().slice(0, 10) : today

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <FormSection title="Announcement">
        <AdminInput label="Title" name="title" required defaultValue={announcement?.title} error={err("title")} />
        <FieldGrid>
          <AdminSelect
            label="Category"
            name="category"
            required
            placeholder="Choose a category"
            options={ANNOUNCEMENT_CATEGORIES}
            defaultValue={announcement?.category ?? ""}
            error={err("category")}
          />
          <AdminInput label="Publish Date" name="publishDate" type="date" required defaultValue={date} error={err("publishDate")} />
        </FieldGrid>
        <AdminTextarea label="Content" name="content" required rows={10} defaultValue={announcement?.content} error={err("content")} />
      </FormSection>

      <FormSection title="Image">
        <FileUpload kind="image" name="featuredImage" label="Featured Image" hint="Best size: 1920 × 1080 px (16:9 landscape)" defaultValue={announcement?.featuredImage} error={err("featuredImage")} />
      </FormSection>

      <FormSection title="Visibility">
        <FieldGrid>
          <AdminToggle label="Published" name="published" description="Visible on the website" defaultChecked={announcement?.published ?? true} />
          <AdminInput label="URL Slug" name="slug" hint="Leave blank to generate from the title" defaultValue={announcement?.slug} error={err("slug")} />
        </FieldGrid>
      </FormSection>

      <FormActions cancelHref="/admin/announcements" pending={pending} submitLabel={announcement ? "Save Changes" : "Publish Announcement"} error={state.error} />
    </form>
  )
}
