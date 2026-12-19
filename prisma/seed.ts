import "dotenv/config"
import { randomBytes } from "node:crypto"
import bcrypt from "bcryptjs"
import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "../src/lib/generated/prisma/client"
import { books } from "../src/data/books"
import { tracks } from "../src/data/music"
import { seedFilms } from "./seed-data/films"
import { seedOrishas } from "./seed-data/orishas"

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }),
})

async function seedContent() {
  for (const [i, b] of books.entries()) {
    const data = {
      title: b.title, subtitle: b.subtitle, tagline: b.tagline, series: b.series,
      bookNumber: b.bookNumber, author: b.author, genre: b.genre,
      description: b.shortDescription, coverImage: b.cover, amazonLink: b.amazonLink === "#" ? null : b.amazonLink,
      luluLink: b.luluLink, featured: b.featured ?? false, sortOrder: i,
    }
    await prisma.book.upsert({ where: { slug: b.slug }, update: data, create: { slug: b.slug, ...data } })
  }

  for (const [i, t] of tracks.entries()) {
    const data = {
      title: t.title, category: t.category, relatedProject: t.relatedProject,
      audioFile: t.audioSrc, duration: t.duration, sortOrder: i,
    }
    await prisma.music.upsert({ where: { slug: t.slug }, update: data, create: { slug: t.slug, ...data } })
  }

  for (const [i, o] of seedOrishas.entries()) {
    const { slug, ...rest } = o
    const data = { ...rest, sortOrder: i }
    await prisma.orisha.upsert({ where: { slug }, update: data, create: { slug, ...data } })
  }

  for (const [i, f] of seedFilms.entries()) {
    const { slug, awards, relatedBookSlug, ...rest } = f
    const book = await prisma.book.findUnique({ where: { slug: relatedBookSlug } })
    const data = { ...rest, relatedBookId: book?.id ?? null, sortOrder: i }
    const film = await prisma.film.upsert({ where: { slug }, update: data, create: { slug, ...data } })
    await prisma.award.deleteMany({ where: { filmId: film.id } })
    await prisma.award.createMany({
      data: awards.map((a, j) => ({ ...a, filmId: film.id, sortOrder: j })),
    })
  }

  await prisma.radioSettings.upsert({
    where: { id: "singleton" },
    update: {},
    create: {
      streamUrl: "https://api.nobexradio.com/hls/hoorradio/playlist.m3u8",
      stationName: "HOOR RADIO",
      tagline: "Your Music. Your Stories. Your World.",
    },
  })
}

async function seedAdmin() {
  const email = (process.env.ADMIN_EMAIL ?? "").toLowerCase().trim()
  if (!email) return console.log("ADMIN_EMAIL not set — skipping admin seed")
  if (await prisma.admin.findUnique({ where: { email } })) return console.log("Admin exists")

  const password = process.env.ADMIN_PASSWORD || randomBytes(12).toString("base64url")
  await prisma.admin.create({
    data: { email, name: "Site Owner", passwordHash: await bcrypt.hash(password, 12) },
  })
  console.log(`Admin created: ${email}`)
  if (!process.env.ADMIN_PASSWORD) console.log(`Generated password (save it now): ${password}`)
}

seedContent()
  .then(seedAdmin)
  .then(async () => {
    const counts = await Promise.all([
      prisma.book.count(), prisma.music.count(), prisma.film.count(),
      prisma.award.count(), prisma.orisha.count(),
    ])
    console.log("Seeded books/music/films/awards/orishas:", counts.join("/"))
  })
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())
