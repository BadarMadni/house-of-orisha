import "server-only"
import { cacheLife, cacheTag } from "next/cache"
import { shopifyFetch } from "./client"
import { isShopifyConfigured } from "./config"
import { toCard, toPage, toProduct, type RawCard, type RawPage, type RawProduct } from "./normalize"
import {
  ALL_PRODUCTS_QUERY,
  COLLECTION_PRODUCTS_QUERY,
  COLLECTIONS_QUERY,
  PRODUCT_QUERY,
  PRODUCTS_QUERY,
  RECOMMENDATIONS_QUERY,
} from "./queries"
import type { Collection, Product, ProductCard, ProductPage } from "./types"
import { PAGE_SIZE } from "./validate"

/**
 * Catalogue loaders. Results are cached for a few minutes so the
 * marketplace stays fast and well inside Shopify's rate limits.
 * Callers must validate input first (see validate.ts).
 */

export const SHOPIFY_TAG = "shopify:products"
// "frontpage" is Shopify's built-in "Home page" collection, not a real category
const HIDDEN_COLLECTIONS = new Set(["frontpage"])
const EMPTY_PAGE: ProductPage = { products: [], hasNextPage: false, endCursor: null }

export type ProductFilter = { search?: string; collection?: string; after?: string }

export async function getProducts({ search, collection, after }: ProductFilter): Promise<ProductPage> {
  "use cache"
  cacheTag(SHOPIFY_TAG)
  cacheLife("minutes")
  if (!isShopifyConfigured()) return EMPTY_PAGE

  const vars = { first: PAGE_SIZE, after: after ?? null }

  if (search) {
    const d = await shopifyFetch<{ products: RawPage }>(PRODUCTS_QUERY, { ...vars, query: search })
    return toPage(d.products)
  }
  if (collection) {
    const d = await shopifyFetch<{ collection: { products: RawPage } | null }>(COLLECTION_PRODUCTS_QUERY, {
      ...vars,
      handle: collection,
    })
    return d.collection ? toPage(d.collection.products) : EMPTY_PAGE
  }
  const d = await shopifyFetch<{ products: RawPage }>(ALL_PRODUCTS_QUERY, vars)
  return toPage(d.products)
}

export async function getCollections(): Promise<Collection[]> {
  "use cache"
  cacheTag(SHOPIFY_TAG)
  cacheLife("hours")
  if (!isShopifyConfigured()) return []

  const d = await shopifyFetch<{ collections: { edges: { node: Collection }[] } }>(COLLECTIONS_QUERY)
  return d.collections.edges
    .filter((e) => !HIDDEN_COLLECTIONS.has(e.node.handle))
    .map((e) => ({ handle: e.node.handle, title: e.node.title }))
}

export async function getProduct(handle: string): Promise<Product | null> {
  "use cache"
  cacheTag(SHOPIFY_TAG)
  cacheLife("minutes")
  if (!isShopifyConfigured()) return null

  const d = await shopifyFetch<{ product: RawProduct | null }>(PRODUCT_QUERY, { handle })
  return d.product ? toProduct(d.product) : null
}

export async function getRelatedProducts(handle: string, limit = 4): Promise<ProductCard[]> {
  "use cache"
  cacheTag(SHOPIFY_TAG)
  cacheLife("hours")
  if (!isShopifyConfigured()) return []

  const d = await shopifyFetch<{ productRecommendations: RawCard[] | null }>(RECOMMENDATIONS_QUERY, { handle })
  return (d.productRecommendations ?? [])
    .filter((p) => p.handle !== handle)
    .slice(0, limit)
    .map(toCard)
}
