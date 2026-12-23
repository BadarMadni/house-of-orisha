import { Suspense } from "react"
import type { Metadata } from "next"
import { PageHero } from "@/components/ui/PageHero"
import { GridSkeleton } from "@/components/marketplace/GridSkeleton"
import { MarketplaceResults } from "@/components/marketplace/MarketplaceResults"

export const metadata: Metadata = {
  title: "The Marketplace | House of Orisha",
  description: "Apparel, art and collectibles from the House of Orisha universe.",
}

export default function MarketplacePage({ searchParams }: PageProps<"/marketplace">) {
  return (
    <>
      <PageHero
        title="The Marketplace"
        subtitle="Treasures of the House"
        image="https://pub-af61dd960fbb4f08be7eaa4526d2b2ac.r2.dev/images/scenes/village-celebration.png"
      />
      <section className="relative bg-[#0D0D0D] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <Suspense fallback={<GridSkeleton />}>
            <MarketplaceResults searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </>
  )
}
