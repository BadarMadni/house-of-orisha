import { publicItem } from "@/lib/api/public"
import { getBookBySlug } from "@/lib/content/books"

/** GET /api/books/:slug — one published book */
export const { GET } = publicItem(getBookBySlug, "Book")
