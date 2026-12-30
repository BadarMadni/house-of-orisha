import { fail, readJson, ok } from "@/lib/api/http"
import { customerRoute } from "@/lib/api/customer-route"
import { deleteAddress, updateAddress } from "@/lib/customer/account"
import { isAddressId, parseAddress } from "@/lib/customer/validate"

type Ctx = { params: Promise<{ id: string }> }

/** The address gid travels URL-encoded in the path segment. */
async function addressId({ params }: Ctx) {
  const id = decodeURIComponent((await params).id)
  return isAddressId(id) ? id : null
}

/** PUT /api/account/addresses/:id — edit (optionally make default). */
export async function PUT(req: Request, ctx: Ctx) {
  const id = await addressId(ctx)
  return customerRoute(req, async (token) => {
    if (!id) return fail(404, "Address not found")
    const input = parseAddress(await readJson(req))
    return ok(await updateAddress(token, id, input), { message: "Address updated." })
  })
}

/** DELETE /api/account/addresses/:id */
export async function DELETE(req: Request, ctx: Ctx) {
  const id = await addressId(ctx)
  return customerRoute(req, async (token) => {
    if (!id) return fail(404, "Address not found")
    return ok(await deleteAddress(token, id), { message: "Address removed." })
  })
}
