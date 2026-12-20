import "server-only"
import { handleErrors } from "./guard"
import { fail, publicJson } from "./http"

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

/** GET for a public collection (published content only). */
export function publicList(load: () => Promise<unknown>) {
  return { GET: () => handleErrors(async () => publicJson(await load())) }
}

/** GET for one public item by slug. */
export function publicItem(load: (slug: string) => Promise<unknown | null>, label: string) {
  return {
    GET: (_req: Request, { params }: { params: Promise<{ slug: string }> }) =>
      handleErrors(async () => {
        const { slug } = await params
        const item = SLUG.test(slug) && slug.length <= 120 ? await load(slug) : null
        return item ? publicJson(item) : fail(404, `${label} not found`)
      }),
  }
}
