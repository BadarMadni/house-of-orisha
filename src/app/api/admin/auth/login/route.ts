import { headers } from "next/headers"
import { publicRoute } from "@/lib/api/guard"
import { readJson } from "@/lib/api/http"
import { respond } from "@/lib/api/crud"
import { clientIp } from "@/lib/auth/rate-limit"
import { login } from "@/lib/services/auth"

/** POST /api/admin/auth/login  { email, password } → sets the session cookie */
export const POST = publicRoute(async (req) => respond(await login(await readJson(req), clientIp(await headers()))))
