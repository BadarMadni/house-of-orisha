import type { Metadata } from "next"
import { getPublishedOrishas } from "@/lib/content/orisha"
import { OrishaPageView } from "@/components/orisha/OrishaPageView"

export const metadata: Metadata = {
  title: "The Chambers — Orisha",
  description: "Meet the Orisha of the House of Orisha universe.",
}

export default async function OrishaPage() {
  return <OrishaPageView orishas={await getPublishedOrishas()} />
}
