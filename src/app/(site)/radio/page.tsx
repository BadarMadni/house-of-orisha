import type { Metadata } from "next"
import { getRadioSettings } from "@/lib/content/radio"
import { RadioPageView } from "@/components/radio/RadioPageView"

export const metadata: Metadata = {
  title: "HOOR Radio",
  description: "The official internet radio station of House of Orisha.",
}

export default async function RadioPage() {
  return <RadioPageView radio={await getRadioSettings()} />
}
