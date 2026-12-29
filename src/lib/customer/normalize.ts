import "server-only"
import type { Address, Money, OrderDetail, OrderSummary, Profile } from "./types"

type RawImage = { url: string; altText: string | null } | null
type RawAddress = Omit<Address, "isDefault" | "formatted"> & { formatted: string[] | null }
type RawOrderBase = {
  id: string
  name: string
  processedAt: string
  financialStatus: string | null
  fulfillmentStatus: string
  cancelledAt: string | null
  totalPrice: Money
}
export type RawOrder = RawOrderBase & { lineItems: { nodes: { quantity: number; image: RawImage }[] } }
export type RawOrderDetail = RawOrderBase & {
  subtotal: Money | null
  totalShipping: Money
  totalTax: Money | null
  totalRefunded: Money
  shippingAddress: { formatted: string[] | null } | null
  lineItems: {
    nodes: { title: string; variantTitle: string | null; quantity: number; image: RawImage; totalPrice: Money | null }[]
  }
  fulfillments: {
    nodes: {
      status: string | null
      latestShipmentStatus: string | null
      createdAt: string
      estimatedDeliveryAt: string | null
      trackingInformation: { company: string | null; number: string | null; url: string | null }[]
    }[]
  }
}
export type RawProfile = {
  firstName: string | null
  lastName: string | null
  displayName: string
  emailAddress: { emailAddress: string | null } | null
}

const toImage = (i: RawImage) => (i ? { url: i.url, alt: i.altText ?? "" } : null)
const str = (v: string | null | undefined) => v ?? ""

/** gid://shopify/Order/123 → "123" (the only id that appears in our URLs). */
export const orderNumberId = (gid: string) => gid.split("/").pop()?.split("?")[0] ?? ""

/** Only http(s) tracking links are passed on — never javascript: or data: URLs. */
const safeUrl = (u: string | null) => (u && /^https?:\/\//i.test(u) ? u : null)

export const toProfile = (c: RawProfile): Profile => ({
  firstName: str(c.firstName),
  lastName: str(c.lastName),
  displayName: c.displayName,
  email: str(c.emailAddress?.emailAddress),
})

export const toAddress = (a: RawAddress, defaultId: string | null): Address => ({
  id: a.id,
  firstName: str(a.firstName),
  lastName: str(a.lastName),
  company: str(a.company),
  address1: str(a.address1),
  address2: str(a.address2),
  city: str(a.city),
  zoneCode: str(a.zoneCode),
  countryCode: str(a.countryCode),
  zip: str(a.zip),
  phoneNumber: str(a.phoneNumber),
  formatted: a.formatted ?? [],
  isDefault: a.id === defaultId,
})

const base = (o: RawOrderBase) => ({
  id: orderNumberId(o.id),
  name: o.name,
  processedAt: o.processedAt,
  financialStatus: o.financialStatus,
  fulfillmentStatus: o.fulfillmentStatus,
  cancelled: Boolean(o.cancelledAt),
  total: o.totalPrice,
})

export const toOrderSummary = (o: RawOrder): OrderSummary => ({
  ...base(o),
  itemCount: o.lineItems.nodes.reduce((n, l) => n + l.quantity, 0),
  image: toImage(o.lineItems.nodes.find((l) => l.image)?.image ?? null),
})

export const toOrderDetail = (o: RawOrderDetail): OrderDetail => ({
  ...base(o),
  subtotal: o.subtotal,
  shipping: o.totalShipping,
  tax: o.totalTax,
  refunded: o.totalRefunded,
  shippingAddress: o.shippingAddress?.formatted ?? [],
  lines: o.lineItems.nodes.map((l) => ({
    title: l.title,
    variantTitle: l.variantTitle && l.variantTitle !== "Default Title" ? l.variantTitle : null,
    quantity: l.quantity,
    image: toImage(l.image),
    total: l.totalPrice,
  })),
  shipments: o.fulfillments.nodes.map((f) => ({
    status: f.status,
    shipmentStatus: f.latestShipmentStatus,
    createdAt: f.createdAt,
    estimatedDeliveryAt: f.estimatedDeliveryAt,
    tracking: f.trackingInformation.map((t) => ({ company: t.company, number: t.number, url: safeUrl(t.url) })),
  })),
})
