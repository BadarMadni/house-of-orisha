import { publicList } from "@/lib/api/public"
import { getPublishedFilms } from "@/lib/content/films"

/** GET /api/films — published films with awards */
export const { GET } = publicList(getPublishedFilms)
