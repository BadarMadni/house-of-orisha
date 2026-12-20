import { publicList } from "@/lib/api/public"
import { getPublishedTracks } from "@/lib/content/music"

/** GET /api/music — published tracks */
export const { GET } = publicList(getPublishedTracks)
