import "server-only"
import type { Cart, CartLine, Money, Product, ProductCard, ProductPage, ShopImage } from "./types"
import { sortOptionValues } from "./sort-options"

/* Raw Storefront API shapes (only the fields we query) */
type Edges<T> = { edges: { node: T }[] }
type RawImage = { url: string; altText: string | null; width: number | null; height: number | null } | null

export type RawCard = {
  id: string
  handle: string
  title: string
  availableForSale: boolean
  featuredImage: RawImage
  priceRange: { minVariantPrice: Money }
  /** Aliased in the query so it never clashes with a product's full variant list. */
  variantIds: Edges<{ id: string }>
}

export type RawProduct = RawCard & {
  description: string
  images: Edges<NonNullable<RawImage>>
  options: { name: string; optionValues: { name: string }[] }[]
  variants: Edges<{
    id: string
    title: string
    availableForSale: boolean
    price: Money
    compareAtPrice: Money | null
    selectedOptions: { name: string; value: string }[]
    image: RawImage
  }>
}

export type RawPage = { pageInfo: { hasNextPage: boolean; endCursor: string | null }; edges: { node: RawCard }[] }

type RawLine = {
  id: string
  quantity: number
  cost: { totalAmount: Money; amountPerQuantity: Money }
  merchandise: {
    id: string
    title: string
    image: RawImage
    product: { handle: string; title: string; featuredImage: RawImage }
  }
}

export type RawCart = {
  id: string
  checkoutUrl: string
  totalQuantity: number
  cost: { subtotalAmount: Money }
  lines: Edges<RawLine>
}

const nodes = <T>(c: Edges<T>) => c.edges.map((e) => e.node)

export function toImage(img: RawImage, fallbackAlt: string): ShopImage | null {
  if (!img?.url) return null
  return { url: img.url, alt: img.altText || fallbackAlt, width: img.width ?? 1000, height: img.height ?? 1000 }
}

export function toCard(p: RawCard): ProductCard {
  const variants = nodes(p.variantIds)
  return {
    id: p.id,
    handle: p.handle,
    title: p.title,
    image: toImage(p.featuredImage, p.title),
    price: p.priceRange.minVariantPrice,
    availableForSale: p.availableForSale,
    singleVariantId: variants.length === 1 ? variants[0].id : null,
  }
}

export function toPage(page: RawPage): ProductPage {
  return {
    products: page.edges.map((e) => toCard(e.node)),
    hasNextPage: page.pageInfo.hasNextPage,
    endCursor: page.pageInfo.endCursor,
  }
}

export function toProduct(p: RawProduct): Product {
  const images = nodes(p.images)
    .map((img) => toImage(img, p.title))
    .filter((img): img is ShopImage => img !== null)
  return {
    ...toCard(p),
    description: p.description,
    images,
    options: p.options.map((o) => ({ name: o.name, values: sortOptionValues(o.optionValues.map((v) => v.name)) })),
    variants: nodes(p.variants).map((v) => ({
      id: v.id,
      title: v.title,
      availableForSale: v.availableForSale,
      price: v.price,
      compareAtPrice: v.compareAtPrice,
      selectedOptions: v.selectedOptions,
      image: toImage(v.image, p.title),
    })),
  }
}

function toLine(l: RawLine): CartLine {
  const m = l.merchandise
  return {
    id: l.id,
    quantity: l.quantity,
    variantId: m.id,
    variantTitle: m.title,
    productHandle: m.product.handle,
    productTitle: m.product.title,
    image: toImage(m.image ?? m.product.featuredImage, m.product.title),
    unitPrice: l.cost.amountPerQuantity,
    total: l.cost.totalAmount,
  }
}

/** The cart id is deliberately left out: it lives only in an httpOnly cookie. */
export function toCart(c: RawCart): Cart {
  return {
    totalQuantity: c.totalQuantity,
    subtotal: c.cost.subtotalAmount,
    checkoutUrl: c.checkoutUrl,
    lines: nodes(c.lines).map(toLine),
  }
}
