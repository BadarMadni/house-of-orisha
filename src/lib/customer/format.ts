/** Client-safe display helpers for account pages. */

export function formatDate(iso: string | null | undefined, withTime = false) {
  if (!iso) return ""
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ""
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    ...(withTime ? { hour: "numeric", minute: "2-digit" } : {}),
  })
}

export type Tone = "gold" | "green" | "red" | "muted"

const FULFILLMENT: Record<string, [string, Tone]> = {
  FULFILLED: ["Shipped", "green"],
  PARTIALLY_FULFILLED: ["Partly shipped", "gold"],
  IN_PROGRESS: ["Processing", "gold"],
  PENDING_FULFILLMENT: ["Processing", "gold"],
  SCHEDULED: ["Scheduled", "gold"],
  ON_HOLD: ["On hold", "muted"],
  UNFULFILLED: ["Processing", "gold"],
  OPEN: ["Processing", "gold"],
  RESTOCKED: ["Restocked", "muted"],
}

const SHIPMENT: Record<string, [string, Tone]> = {
  DELIVERED: ["Delivered", "green"],
  OUT_FOR_DELIVERY: ["Out for delivery", "gold"],
  IN_TRANSIT: ["In transit", "gold"],
  READY_FOR_PICKUP: ["Ready for pickup", "gold"],
  PICKED_UP: ["Picked up", "green"],
  LABEL_PRINTED: ["Label created", "muted"],
  LABEL_PURCHASED: ["Label created", "muted"],
  CONFIRMED: ["Confirmed", "muted"],
  ATTEMPTED_DELIVERY: ["Delivery attempted", "red"],
  DELAYED: ["Delayed", "red"],
  FAILURE: ["Delivery failed", "red"],
}

const titleCase = (s: string) => s.charAt(0) + s.slice(1).toLowerCase().replace(/_/g, " ")

export function orderStatus(fulfillment: string, cancelled: boolean): [string, Tone] {
  if (cancelled) return ["Cancelled", "red"]
  return FULFILLMENT[fulfillment] ?? [titleCase(fulfillment), "muted"]
}

export function shipmentStatus(status: string | null): [string, Tone] {
  if (!status) return ["Shipped", "gold"]
  return SHIPMENT[status] ?? [titleCase(status), "muted"]
}

export function paymentLabel(status: string | null) {
  return status ? titleCase(status) : ""
}
