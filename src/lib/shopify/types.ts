/**
 * Clean shapes used by the marketplace UI. Shopify's raw GraphQL
 * (edges / nodes) is converted into these in normalize.ts, so
 * components never depend on Shopify's response format.
 * Safe to import from client components (no secrets, no server code).
 */

export type Money = { amount: string; currencyCode: string }

export type ShopImage = { url: string; alt: string; width: number; height: number }

export type ProductOption = { name: string; values: string[] }

export type ProductVariant = {
  id: string
  title: string
  availableForSale: boolean
  price: Money
  compareAtPrice: Money | null
  selectedOptions: { name: string; value: string }[]
  image: ShopImage | null
}

export type ProductCard = {
  id: string
  handle: string
  title: string
  image: ShopImage | null
  price: Money
  availableForSale: boolean
  /** Set only when the product has exactly one variant (quick add-to-cart). */
  singleVariantId: string | null
}

export type Product = ProductCard & {
  description: string
  images: ShopImage[]
  options: ProductOption[]
  variants: ProductVariant[]
}

export type Collection = { handle: string; title: string }

export type ProductPage = {
  products: ProductCard[]
  hasNextPage: boolean
  endCursor: string | null
}

export type CartLine = {
  id: string
  quantity: number
  variantId: string
  variantTitle: string
  productHandle: string
  productTitle: string
  image: ShopImage | null
  unitPrice: Money
  total: Money
}

export type Cart = {
  totalQuantity: number
  subtotal: Money
  checkoutUrl: string
  lines: CartLine[]
}

export const EMPTY_CART: Cart = {
  totalQuantity: 0,
  subtotal: { amount: "0", currencyCode: "USD" },
  checkoutUrl: "",
  lines: [],
}
