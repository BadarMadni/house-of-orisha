import { z } from "zod"
import { adminRoute } from "@/lib/api/guard"
import { fail, ok, readJson } from "@/lib/api/http"
import { createPresignedUpload } from "@/lib/r2"
import { validateUpload } from "@/lib/upload-rules"

const Schema = z.object({
  kind: z.enum(["image", "audio", "video"]),
  contentType: z.string().max(100),
  size: z.number().int().positive(),
})

/**
 * POST /api/admin/uploads — returns a short-lived presigned R2 URL.
 * The browser then PUTs the file straight to storage.
 */
export const POST = adminRoute(async (req) => {
  const parsed = Schema.safeParse(await readJson(req))
  if (!parsed.success) return fail(422, "Invalid upload request")

  const { kind, contentType, size } = parsed.data
  const problem = validateUpload(kind, contentType, size)
  if (problem) return fail(422, problem)

  try {
    return ok(await createPresignedUpload(kind, contentType), { status: 201 })
  } catch {
    return fail(502, "Could not prepare upload. Please try again.")
  }
})
