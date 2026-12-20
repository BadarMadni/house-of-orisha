import { publicList } from "@/lib/api/public"
import { getPublishedOrishas } from "@/lib/content/orisha"

/** GET /api/orisha — published Orisha profiles */
export const { GET } = publicList(getPublishedOrishas)
