import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ProductDetail } from "@/components/marketplace/ProductDetail"
import { getProduct } from "@/lib/shopify/products"
import { isHandle } from "@/lib/shopify/validate"

async function loadProduct(handle: string) {
  return isHandle(handle) ? getProduct(handle).catch(() => null) : null
}

export async function generateMetadata({ params }: PageProps<"/marketplace/[handle]">): Promise<Metadata> {
  const product = await loadProduct((await params).handle)
  if (!product) return { title: "Product | House of Orisha" }
  return {
    title: `${product.title} | House of Orisha Marketplace`,
    description: product.description.slice(0, 160),
    openGraph: product.image ? { images: [product.image.url] } : undefined,
  }
}

async function ProductContent({ params }: { params: Promise<{ handle: string }> }) {
  const product = await loadProduct((await params).handle)
  if (!product) notFound()
  return <ProductDetail product={product} />
}

export default function ProductPage({ params }: PageProps<"/marketplace/[handle]">) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-obsidian" />}>
      <ProductContent params={params} />
    </Suspense>
  )
}
