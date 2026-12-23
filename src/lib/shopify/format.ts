import type { Money } from "./types"

/** "25.0" + "USD" → "$25.00" (falls back to "25.00 USD" for odd codes). */
export function formatMoney({ amount, currencyCode }: Money): string {
  const value = Number(amount)
  if (!Number.isFinite(value)) return ""
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: currencyCode }).format(value)
  } catch {
    return `${value.toFixed(2)} ${currencyCode}`
  }
}
