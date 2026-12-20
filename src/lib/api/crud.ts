import "server-only"
import type { ServiceResult } from "@/lib/services/shared"
import { adminRoute } from "./guard"
import { fail, jsonToFormData, ok, readJson } from "./http"

interface CrudService {
  list: () => Promise<unknown[]>
  get: (id: string) => Promise<unknown | null>
  create: (fd: FormData) => Promise<ServiceResult>
  update: (id: string, fd: FormData) => Promise<ServiceResult>
  remove: (id: string) => Promise<ServiceResult>
}

type IdParams = { id: string }
const ID = /^[a-z0-9]{10,40}$/i

/** Maps a service result to the standard JSON response. */
export function respond(res: ServiceResult) {
  if (!res.ok) return fail(res.status, res.error ?? "Request failed", res.fieldErrors)
  return ok({ id: res.id }, { status: res.status, message: res.message })
}

/** GET /api/admin/<resource>  ·  POST /api/admin/<resource> */
export function collectionRoutes(s: CrudService) {
  return {
    GET: adminRoute(async () => ok(await s.list())),
    POST: adminRoute(async (req) => respond(await s.create(jsonToFormData(await readJson(req))))),
  }
}

/** GET · PUT · DELETE /api/admin/<resource>/<id> */
export function itemRoutes(s: CrudService, label: string) {
  const withId = (run: (id: string, req: Request) => Promise<Response>) =>
    adminRoute<IdParams>(async (req, { params }) => {
      const { id } = await params
      return ID.test(id) ? run(id, req) : fail(404, `${label} not found`)
    })

  return {
    GET: withId(async (id) => {
      const row = await s.get(id)
      return row ? ok(row) : fail(404, `${label} not found`)
    }),
    PUT: withId(async (id, req) => respond(await s.update(id, jsonToFormData(await readJson(req))))),
    DELETE: withId(async (id) => respond(await s.remove(id))),
  }
}
