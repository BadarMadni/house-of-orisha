import { adminRoute } from "@/lib/api/guard"
import { jsonToFormData, ok, readJson } from "@/lib/api/http"
import { respond } from "@/lib/api/crud"
import { getRadio, updateRadio } from "@/lib/services/radio"

/** GET · PUT /api/admin/radio — single settings record */
export const GET = adminRoute(async () => ok(await getRadio()))
export const PUT = adminRoute(async (req) => respond(await updateRadio(jsonToFormData(await readJson(req)))))
