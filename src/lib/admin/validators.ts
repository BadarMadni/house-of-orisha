import { z } from "zod"

const R2_PUBLIC = "https://pub-af61dd960fbb4f08be7eaa4526d2b2ac.r2.dev/"

export const slugSchema = z
  .string()
  .min(1, "Slug is required")
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens only")

/** Any https URL (Amazon, Lulu, video embeds…). Blocks javascript:/data: URLs. */
export const httpsUrl = z
  .string()
  .max(2048)
  .url("Enter a valid URL")
  .refine((v) => v.startsWith("https://"), "URL must start with https://")

/** Media must live on our own R2 bucket. */
export const mediaUrl = httpsUrl.refine((v) => v.startsWith(R2_PUBLIC), "Upload the file using the uploader")

export const sortOrder = z.coerce.number().int().min(0).max(9999).default(0)

/** Turn a title into a URL slug. Strips Yoruba diacritics for the URL only. */
export function slugify(input: string) {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120)
}

/** Prisma unique-constraint error check without importing runtime types. */
export function isUniqueViolation(e: unknown) {
  return typeof e === "object" && e !== null && "code" in e && (e as { code: string }).code === "P2002"
}
