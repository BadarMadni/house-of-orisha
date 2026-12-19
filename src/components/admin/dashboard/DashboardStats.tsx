import { BookOpen, Clapperboard, Megaphone, Music2, Sparkles } from "lucide-react"
import { prisma } from "@/lib/prisma"
import { requireAdmin } from "@/lib/auth/session"
import { StatCard, StatCardSkeleton } from "./StatCard"

const GRID = "grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-5"

export async function DashboardStats() {
  await requireAdmin()

  const [books, booksDraft, music, films, awards, orishas, announcements] = await Promise.all([
    prisma.book.count(),
    prisma.book.count({ where: { published: false } }),
    prisma.music.count(),
    prisma.film.count(),
    prisma.award.count(),
    prisma.orisha.count(),
    prisma.announcement.count(),
  ])

  return (
    <div className={GRID}>
      <StatCard label="Books" value={books} sub={`${booksDraft} drafts`} href="/admin/books" icon={BookOpen} />
      <StatCard label="Music" value={music} sub="tracks" href="/admin/music" icon={Music2} />
      <StatCard label="Films" value={films} sub={`${awards} awards`} href="/admin/films" icon={Clapperboard} />
      <StatCard label="Orisha" value={orishas} sub="characters" href="/admin/orisha" icon={Sparkles} />
      <StatCard label="News" value={announcements} sub="announcements" href="/admin/announcements" icon={Megaphone} />
    </div>
  )
}

export function DashboardStatsSkeleton() {
  return (
    <div className={GRID}>
      {Array.from({ length: 5 }, (_, i) => <StatCardSkeleton key={i} />)}
    </div>
  )
}
