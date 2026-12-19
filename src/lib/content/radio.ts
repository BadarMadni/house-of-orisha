import "server-only"
import { cacheLife, cacheTag } from "next/cache"
import { prisma } from "@/lib/prisma"
import type { RadioConfig } from "@/types/content"
import { CONTENT_TAGS } from "./tags"

const DEFAULTS: RadioConfig = {
  streamUrl: "https://api.nobexradio.com/hls/hoorradio/playlist.m3u8",
  stationName: "HOOR RADIO",
  tagline: "Your Music. Your Stories. Your World.",
  enabled: true,
}

export async function getRadioSettings(): Promise<RadioConfig> {
  "use cache"
  cacheTag(CONTENT_TAGS.radio)
  cacheLife("days")

  const row = await prisma.radioSettings.findUnique({ where: { id: "singleton" } })
  if (!row) return DEFAULTS
  return { streamUrl: row.streamUrl, stationName: row.stationName, tagline: row.tagline, enabled: row.enabled }
}
