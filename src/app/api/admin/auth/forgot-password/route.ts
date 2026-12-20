import { headers } from "next/headers"
import { publicRoute } from "@/lib/api/guard"
import { readJson } from "@/lib/api/http"
import { respond } from "@/lib/api/crud"
import { clientIp } from "@/lib/auth/rate-limit"
import { requestReset } from "@/lib/services/auth"

/** POST /api/admin/auth/forgot-password  { email } → 202, same answer for any email */
export const POST = publicRoute(async (req) => respond(await requestReset(await readJson(req), clientIp(await headers()))))
