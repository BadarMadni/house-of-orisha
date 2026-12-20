import { headers } from "next/headers"
import { publicRoute } from "@/lib/api/guard"
import { readJson } from "@/lib/api/http"
import { respond } from "@/lib/api/crud"
import { clientIp } from "@/lib/auth/rate-limit"
import { resetPassword } from "@/lib/services/auth"

/** POST /api/admin/auth/reset-password  { token, password, confirm } */
export const POST = publicRoute(async (req) => respond(await resetPassword(await readJson(req), clientIp(await headers()))))
