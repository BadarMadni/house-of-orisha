import { publicList } from "@/lib/api/public"
import { getPublishedBooks } from "@/lib/content/books"

/** GET /api/books — published books */
export const { GET } = publicList(getPublishedBooks)
