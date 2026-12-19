"use server"

import { z } from "zod"
import { requireAdmin } from "@/lib/auth/session"
import { createPresignedUpload } from "@/lib/r2"
import { validateUpload } from "@/lib/upload-rules"

const Schema = z.object({
  kind: z.enum(["image", "audio", "video"]),
  contentType: z.string().max(100),
  size: z.number().int().positive(),
})

export type UploadTicket =
  | { ok: true; uploadUrl: string; publicUrl: string }
  | { ok: false; error: string }

export async function requestUpload(input: z.input<typeof Schema>): Promise<UploadTicket> {
  await requireAdmin()

  const parsed = Schema.safeParse(input)
  if (!parsed.success) return { ok: false, error: "Invalid upload request" }

  const { kind, contentType, size } = parsed.data
  const problem = validateUpload(kind, contentType, size)
  if (problem) return { ok: false, error: problem }

  try {
    const { uploadUrl, publicUrl } = await createPresignedUpload(kind, contentType)
    return { ok: true, uploadUrl, publicUrl }
  } catch {
    return { ok: false, error: "Could not prepare upload. Please try again." }
  }
}
