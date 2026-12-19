import type { Metadata } from "next"
import { getPublishedFilms } from "@/lib/content/films"
import { FilmsPageView } from "@/components/films/FilmsPageView"

export const metadata: Metadata = {
  title: "Film & Television",
  description: "Award-winning screenplays bringing Yoruba mythology to the screen.",
}

export default async function FilmsPage() {
  return <FilmsPageView films={await getPublishedFilms()} />
}
