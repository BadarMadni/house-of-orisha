import { readJson, ok } from "@/lib/api/http"
import { customerRoute } from "@/lib/api/customer-route"
import { createAddress, getAddresses } from "@/lib/customer/account"
import { parseAddress } from "@/lib/customer/validate"

/** GET /api/account/addresses — default address first. */
export async function GET(req: Request) {
  return customerRoute(req, async (token) => ok(await getAddresses(token)))
}

/** POST /api/account/addresses — add an address. */
export async function POST(req: Request) {
  return customerRoute(req, async (token) => {
    const input = parseAddress(await readJson(req))
    return ok(await createAddress(token, input), { status: 201, message: "Address added." })
  })
}
