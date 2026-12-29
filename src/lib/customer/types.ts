/** Client-safe shapes returned by /api/account/* (no tokens, ever). */

export type Money = { amount: string; currencyCode: string }

export type Profile = { firstName: string; lastName: string; email: string; displayName: string }

export type Address = {
  id: string
  firstName: string
  lastName: string
  company: string
  address1: string
  address2: string
  city: string
  zoneCode: string
  countryCode: string
  zip: string
  phoneNumber: string
  formatted: string[]
  isDefault: boolean
}

export type AddressInput = Omit<Address, "id" | "formatted" | "isDefault"> & { isDefault: boolean }

export type OrderSummary = {
  id: string // numeric part only, used in /account/orders/[id]
  name: string
  processedAt: string
  financialStatus: string | null
  fulfillmentStatus: string
  cancelled: boolean
  total: Money
  itemCount: number
  image: { url: string; alt: string } | null
}

export type OrderPage = { orders: OrderSummary[]; hasNextPage: boolean; endCursor: string | null }

export type OrderLine = {
  title: string
  variantTitle: string | null
  quantity: number
  image: { url: string; alt: string } | null
  total: Money | null
}

export type Shipment = {
  status: string | null
  shipmentStatus: string | null
  createdAt: string
  estimatedDeliveryAt: string | null
  tracking: { company: string | null; number: string | null; url: string | null }[]
}

export type OrderDetail = Omit<OrderSummary, "itemCount" | "image"> & {
  subtotal: Money | null
  shipping: Money
  tax: Money | null
  refunded: Money
  lines: OrderLine[]
  shipments: Shipment[]
  shippingAddress: string[]
}
