"use server"

import { revalidatePath, updateTag } from "next/cache"
import { z } from "zod"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth/session"
import { checkbox, fromZodError, text, type FormState } from "@/lib/admin/form-state"
import { httpsUrl } from "@/lib/admin/validators"
import { CONTENT_TAGS } from "@/lib/content/tags"

/** PRD 6.7 — radio settings (single row). */
const RadioSchema = z.object({
  streamUrl: httpsUrl.refine((v) => /\.m3u8(\?|$)|\.mp3(\?|$)|\/stream/i.test(v), "Use an HLS (.m3u8) or MP3 stream URL"),
  stationName: z.string().min(1, "Station name is required").max(80),
  tagline: z.string().min(1, "Tagline is required").max(160),
  enabled: z.boolean(),
})

export async function updateRadio(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin()
  const parsed = RadioSchema.safeParse({
    streamUrl: text(fd, "streamUrl"),
    stationName: text(fd, "stationName"),
    tagline: text(fd, "tagline"),
    enabled: checkbox(fd, "enabled"),
  })
  if (!parsed.success) return fromZodError(parsed.error)

  await prisma.radioSettings.upsert({
    where: { id: "singleton" },
    update: parsed.data,
    create: { id: "singleton", ...parsed.data },
  })
  updateTag(CONTENT_TAGS.radio)
  revalidatePath("/admin/radio")
  return { ok: true, message: "Radio settings saved" }
}
