/**
 * Puts clothing sizes in their natural order (XS, S, M, L, XL, 2XL…),
 * because Shopify returns option values in the order they were created.
 * Any option that is not made only of known sizes keeps the store's order.
 */

const SIZE_ORDER = ["XXS", "XS", "S", "M", "L", "XL", "XXL", "2XL", "XXXL", "3XL", "4XL", "5XL"]
const rank = (v: string) => SIZE_ORDER.indexOf(v.trim().toUpperCase())

export function sortOptionValues(values: string[]): string[] {
  if (values.length < 2 || values.some((v) => rank(v) === -1)) return values
  return [...values].sort((a, b) => rank(a) - rank(b))
}
