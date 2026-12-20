import "server-only"
import { revalidatePath, revalidateTag } from "next/cache"
import type { ZodError } from "zod"
import { fromZodError, type FormState } from "@/lib/admin/form-state"
import { isUniqueViolation } from "@/lib/admin/validators"

/** What every admin write returns; `status` becomes the HTTP status. */
export type ServiceResult = FormState & { status: number; id?: string }

export const notFound = (what: string): ServiceResult => ({ status: 404, error: `This ${what} no longer exists.` })
export const invalid = (err: ZodError): ServiceResult => ({ status: 422, ...fromZodError(err) })
export const deleted = (id: string): ServiceResult => ({ status: 200, ok: true, id, message: "Deleted" })

/**
 * Expire cached public data immediately (route-handler equivalent of
 * updateTag) and refresh the matching admin list.
 */
export function refresh(tags: string[], adminPath: string) {
  for (const tag of tags) revalidateTag(tag, { expire: 0 })
  revalidatePath(adminPath)
}

/** Runs a create/update, mapping a duplicate slug to 409 instead of a crash. */
export async function saveUnique(
  what: string,
  run: () => Promise<{ id: string }>,
  success: { status: number; message: string },
): Promise<ServiceResult> {
  try {
    const { id } = await run()
    return { ...success, ok: true, id }
  } catch (e) {
    if (!isUniqueViolation(e)) throw e
    return {
      status: 409,
      error: `Another ${what} already uses this slug.`,
      fieldErrors: { slug: "This slug is already taken" },
    }
  }
}
