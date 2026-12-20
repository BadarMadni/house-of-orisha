import { publicRoute } from "@/lib/api/guard"
import { ok } from "@/lib/api/http"
import { destroySession } from "@/lib/auth/session"

/** POST /api/admin/auth/logout — clears the session cookie */
export const POST = publicRoute(async () => {
  await destroySession()
  return ok(null, { message: "Signed out" })
})
