import type { Metadata } from "next"
import { PageHero } from "@/components/ui/PageHero"
import { NewsList } from "@/components/news/NewsList"
import { getPublishedAnnouncements } from "@/lib/content/announcements"

export const metadata: Metadata = {
  title: "Announcements",
  description: "Releases, news, events and festival updates from House of Orisha.",
}

export default async function NewsPage() {
  const items = await getPublishedAnnouncements()

  return (
    <>
      <PageHero
        title="The Herald"
        subtitle="Announcements"
        image="https://pub-af61dd960fbb4f08be7eaa4526d2b2ac.r2.dev/images/author/houston-sunset.png"
      />
      <NewsList items={items} />
    </>
  )
}
