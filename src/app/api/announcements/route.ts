import { publicList } from "@/lib/api/public"
import { getPublishedAnnouncements } from "@/lib/content/announcements"

/** GET /api/announcements — live announcements (scheduled posts stay hidden) */
export const { GET } = publicList(getPublishedAnnouncements)
