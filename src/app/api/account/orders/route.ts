import { BadRequest, ok } from "@/lib/api/http"
import { customerRoute } from "@/lib/api/customer-route"
import { getOrders } from "@/lib/customer/account"
import { isCursor } from "@/lib/customer/validate"

/** GET /api/account/orders?after=<cursor> — newest first, 10 per page. */
export async function GET(req: Request) {
  return customerRoute(req, async (token) => {
    const after = new URL(req.url).searchParams.get("after")
    if (after !== null && !isCursor(after)) throw new BadRequest("Invalid page cursor")
    return ok(await getOrders(token, after))
  })
}
