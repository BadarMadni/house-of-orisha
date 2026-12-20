import "server-only"
import { z } from "zod"
import { prisma } from "@/lib/prisma"
import { checkbox, text } from "@/lib/admin/form-state"
import { httpsUrl } from "@/lib/admin/validators"
import { CONTENT_TAGS } from "@/lib/content/tags"
import { invalid, refresh, type ServiceResult } from "./shared"

/** PRD 6.7 — radio settings (single row). */
const RadioSchema = z.object({
  streamUrl: httpsUrl.refine((v) => /\.m3u8(\?|$)|\.mp3(\?|$)|\/stream/i.test(v), "Use an HLS (.m3u8) or MP3 stream URL"),
  stationName: z.string().min(1, "Station name is required").max(80),
  tagline: z.string().min(1, "Tagline is required").max(160),
  enabled: z.boolean(),
})

export const RADIO_DEFAULTS = {
  streamUrl: "https://api.nobexradio.com/hls/hoorradio/playlist.m3u8",
  stationName: "HOOR RADIO",
  tagline: "Your Music. Your Stories. Your World.",
  enabled: true,
}

export async function getRadio() {
  const row = await prisma.radioSettings.findUnique({ where: { id: "singleton" } })
  return row ?? { id: "singleton", ...RADIO_DEFAULTS }
}

export async function updateRadio(fd: FormData): Promise<ServiceResult> {
  const parsed = RadioSchema.safeParse({
    streamUrl: text(fd, "streamUrl"),
    stationName: text(fd, "stationName"),
    tagline: text(fd, "tagline"),
    enabled: checkbox(fd, "enabled"),
  })
  if (!parsed.success) return invalid(parsed.error)

  await prisma.radioSettings.upsert({
    where: { id: "singleton" },
    update: parsed.data,
    create: { id: "singleton", ...parsed.data },
  })
  refresh([CONTENT_TAGS.radio], "/admin/radio")
  return { status: 200, ok: true, id: "singleton", message: "Radio settings saved" }
}
