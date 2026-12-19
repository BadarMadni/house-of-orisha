import { MusicPageView } from "@/components/music/MusicPageView"
import { getPublishedTracks } from "@/lib/content/music"

export default async function MusicPage() {
  const tracks = await getPublishedTracks()
  return <MusicPageView tracks={tracks} />
}
