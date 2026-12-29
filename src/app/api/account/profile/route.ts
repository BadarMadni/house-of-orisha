import { readJson, ok } from "@/lib/api/http"
import { customerRoute } from "@/lib/api/customer-route"
import { getProfile, updateProfile } from "@/lib/customer/account"
import { parseProfile } from "@/lib/customer/validate"

/** GET /api/account/profile — the signed-in customer (401 when signed out). */
export async function GET(req: Request) {
  return customerRoute(req, async (token) => ok(await getProfile(token)))
}

/** PUT /api/account/profile { firstName, lastName } */
export async function PUT(req: Request) {
  return customerRoute(req, async (token) => {
    const input = parseProfile(await readJson(req))
    return ok(await updateProfile(token, input), { message: "Your details were saved." })
  })
}
