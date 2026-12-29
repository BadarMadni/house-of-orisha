import { fail, ok } from "@/lib/api/http"
import { customerRoute } from "@/lib/api/customer-route"
import { getOrder } from "@/lib/customer/account"
import { isOrderId } from "@/lib/customer/validate"

type Ctx = { params: Promise<{ id: string }> }

/** GET /api/account/orders/:id — one of the customer's own orders. */
export async function GET(req: Request, { params }: Ctx) {
  const { id } = await params
  return customerRoute(req, async (token) => {
    if (!isOrderId(id)) return fail(404, "Order not found")
    const order = await getOrder(token, id)
    return order ? ok(order) : fail(404, "Order not found")
  })
}
