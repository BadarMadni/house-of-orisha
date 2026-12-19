import { HeroSection } from "@/components/home/HeroSection"
import { FeaturedWorlds } from "@/components/home/FeaturedWorlds"
import { FeaturedBooks } from "@/components/home/FeaturedBooks"
import { FilmSection } from "@/components/home/FilmSection"
import { MusicSection } from "@/components/home/MusicSection"
import { HoorRadioSection } from "@/components/home/HoorRadioSection"
import { NewsletterSection } from "@/components/home/NewsletterSection"
import { getFeaturedBooks } from "@/lib/content/books"
import { getPublishedTracks } from "@/lib/content/music"
import { getFeaturedOrishas } from "@/lib/content/orisha"
import { getFilmSpotlight } from "@/lib/content/films"
import { getRadioSettings } from "@/lib/content/radio"

export default async function Home() {
  const [orishas, featuredBooks, radio, spotlight, tracks] = await Promise.all([
    getFeaturedOrishas(),
    getFeaturedBooks(),
    getRadioSettings(),
    getFilmSpotlight(),
    getPublishedTracks(),
  ])

  return (
    <>
      <HeroSection />
      <FeaturedWorlds orishas={orishas} />
      <FeaturedBooks books={featuredBooks} />
      <HoorRadioSection radio={radio} />
      <FilmSection spotlight={spotlight} />
      <MusicSection tracks={tracks} />
      <NewsletterSection />
    </>
  )
}
