"use client"

import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform } from "framer-motion"
import { FadeIn } from "@/components/ui/FadeIn"
import { GoldDivider } from "@/components/ui/GoldDivider"
import { formatDate } from "@/lib/format-date"
import type { PublicAnnouncement } from "@/types/content"

const FALLBACK_BG = "https://pub-af61dd960fbb4f08be7eaa4526d2b2ac.r2.dev/images/brand/bg-tribal.webp"

/** Cinematic header: blurred featured image behind category, date and title. */
export function NewsArticleHero({ item }: { item: PublicAnnouncement }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} className="relative flex min-h-[60vh] items-end overflow-hidden pb-16 pt-32 sm:min-h-[65vh] sm:pb-20">
      <motion.div className="absolute inset-0" style={{ scale: bgScale }}>
        <Image
          src={item.image ?? FALLBACK_BG}
          alt=""
          fill
          priority
          className={`object-cover ${item.image ? "scale-110 blur-2xl" : "opacity-20"}`}
          sizes="100vw"
        />
      </motion.div>
      <div className="absolute inset-0 bg-obsidian/75" />
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-obsidian/30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/[0.06] via-transparent to-transparent" />

      <motion.div style={{ opacity: fade }} className="relative z-10 mx-auto w-full max-w-4xl px-6 text-center">
        <Link
          href="/news"
          className="mb-10 inline-flex items-center gap-2 font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.2em] uppercase text-gold/50 transition-colors hover:text-gold"
        >
          <span className="h-px w-4 bg-gold/30" />
          All Announcements
        </Link>

        <FadeIn>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="border border-gold/40 bg-obsidian/60 px-3 py-1 font-[family-name:var(--font-cinzel)] text-[9px] tracking-[0.25em] uppercase text-gold">
              {item.category}
            </span>
            <span className="h-1 w-1 rotate-45 bg-gold/40" aria-hidden />
            <time dateTime={item.date} className="text-[10px] tracking-[0.2em] uppercase text-bone/50">
              {formatDate(item.date)}
            </time>
          </div>
          <h1 className="mt-6 font-[family-name:var(--font-cinzel)] text-3xl font-bold leading-tight text-bone [overflow-wrap:anywhere] sm:text-4xl md:text-5xl lg:text-6xl">
            {item.title}
          </h1>
          <GoldDivider className="mx-auto mt-8" />
        </FadeIn>
      </motion.div>
    </section>
  )
}
