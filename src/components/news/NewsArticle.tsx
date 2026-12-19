"use client"

import Image from "next/image"
import Link from "next/link"
import { FadeIn } from "@/components/ui/FadeIn"
import { CornerFrame } from "@/components/ui/CornerFrame"
import { GoldDivider } from "@/components/ui/GoldDivider"
import { formatDate } from "@/lib/format-date"
import type { PublicAnnouncement } from "@/types/content"

export function NewsArticle({ item }: { item: PublicAnnouncement }) {
  return (
    <article className="relative overflow-hidden pb-24 pt-32 sm:pt-36">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/[0.05] via-transparent to-transparent" />

      <div className="relative mx-auto max-w-3xl px-6">
        <Link
          href="/news"
          className="mb-10 inline-flex items-center gap-2 font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.2em] uppercase text-gold/50 transition-colors hover:text-gold"
        >
          <span className="h-px w-4 bg-gold/30" />
          All Announcements
        </Link>

        <FadeIn>
          <div className="flex flex-wrap items-center gap-3">
            <span className="border border-gold/40 px-3 py-1 font-[family-name:var(--font-cinzel)] text-[9px] tracking-[0.25em] uppercase text-gold">
              {item.category}
            </span>
            <time dateTime={item.date} className="text-[10px] tracking-[0.2em] uppercase text-gold/40">
              {formatDate(item.date)}
            </time>
          </div>
          <h1 className="mt-6 font-[family-name:var(--font-cinzel)] text-3xl font-bold leading-tight text-bone sm:text-4xl md:text-5xl">
            {item.title}
          </h1>
          <GoldDivider className="mt-8" />
        </FadeIn>

        {item.image && (
          <FadeIn delay={0.1} className="mt-10">
            <CornerFrame className="relative aspect-video overflow-hidden bg-obsidian">
              <Image src={item.image} alt={item.title} fill priority className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
            </CornerFrame>
          </FadeIn>
        )}

        <FadeIn delay={0.15} className="mt-10 space-y-6">
          {item.paragraphs.map((p, i) => (
            <p key={i} className="whitespace-pre-line text-base leading-relaxed text-bone/70 sm:text-lg">
              {p}
            </p>
          ))}
        </FadeIn>
      </div>
    </article>
  )
}
