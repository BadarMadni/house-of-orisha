import { adminRoute } from "@/lib/api/guard"
import { ok } from "@/lib/api/http"

/** GET /api/admin/auth/me — the signed-in admin (401 when signed out) */
export const GET = adminRoute(async (_req, _ctx, admin) => ok(admin))
