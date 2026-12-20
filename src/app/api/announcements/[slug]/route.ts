import { publicItem } from "@/lib/api/public"
import { getAnnouncementBySlug } from "@/lib/content/announcements"

/** GET /api/announcements/:slug — one live announcement */
export const { GET } = publicItem(getAnnouncementBySlug, "Announcement")
