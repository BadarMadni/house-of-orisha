import { HeroSection } from "@/components/home/HeroSection"
import { FeaturedWorlds } from "@/components/home/FeaturedWorlds"
import { FeaturedBooks } from "@/components/home/FeaturedBooks"
import { FilmSection } from "@/components/home/FilmSection"
import { MusicSection } from "@/components/home/MusicSection"
import { HoorRadioSection } from "@/components/home/HoorRadioSection"
import { NewsletterSection } from "@/components/home/NewsletterSection"
import { getFeaturedBooks } from "@/lib/content/books"
import { getPublishedTracks } from "@/lib/content/music"

export default async function Home() {
  const [featuredBooks, tracks] = await Promise.all([getFeaturedBooks(), getPublishedTracks()])

  return (
    <>
      <HeroSection />
      <FeaturedWorlds />
      <FeaturedBooks books={featuredBooks} />
      <HoorRadioSection />
      <FilmSection />
      <MusicSection tracks={tracks} />
      <NewsletterSection />
    </>
  )
}
