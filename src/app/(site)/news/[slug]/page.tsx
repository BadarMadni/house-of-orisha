import { Suspense } from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { NewsArticle } from "@/components/news/NewsArticle"
import { getAnnouncementBySlug, getPublishedAnnouncements } from "@/lib/content/announcements"

export async function generateStaticParams() {
  const items = await getPublishedAnnouncements()
  return items.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const item = await getAnnouncementBySlug((await params).slug)
  return item ? { title: item.title, description: item.excerpt } : {}
}

async function ArticleContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const all = await getPublishedAnnouncements()
  const item = all.find((a) => a.slug === slug)
  if (!item) notFound()
  return <NewsArticle item={item} more={all.filter((a) => a.slug !== slug).slice(0, 3)} />
}

export default function NewsArticlePage({ params }: PageProps<"/news/[slug]">) {
  return (
    <Suspense>
      <ArticleContent params={params} />
    </Suspense>
  )
}
