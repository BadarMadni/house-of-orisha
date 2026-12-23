import type { Product, ProductVariant } from "./types"

/** Helpers for picking a variant from option values (client-safe). */

export type Selection = Record<string, string>

/** Products without real options have one variant called "Default Title". */
export function hasRealOptions(p: Product) {
  return !(p.variants.length === 1 && p.options.length === 1 && p.options[0].values.length === 1)
}

export function initialSelection(p: Product): Selection {
  const start = p.variants.find((v) => v.availableForSale) ?? p.variants[0]
  return Object.fromEntries((start?.selectedOptions ?? []).map((o) => [o.name, o.value]))
}

export function findVariant(p: Product, sel: Selection): ProductVariant | undefined {
  return p.variants.find((v) => v.selectedOptions.every((o) => sel[o.name] === o.value))
}

/** Could this value be bought, given the other options already chosen? */
export function isValueAvailable(p: Product, sel: Selection, option: string, value: string) {
  const next = { ...sel, [option]: value }
  return p.variants.some(
    (v) => v.availableForSale && v.selectedOptions.every((o) => o.name === option || next[o.name] === o.value),
  )
}
