"use client"

import Image from "next/image"
import Link from "next/link"
import { FadeIn } from "@/components/ui/FadeIn"
import { CornerFrame } from "@/components/ui/CornerFrame"
import type { PublicAnnouncement } from "@/types/content"
import { NewsArticleHero } from "./NewsArticleHero"
import { NewsCard } from "./NewsCard"

interface NewsArticleProps {
  item: PublicAnnouncement
  more: PublicAnnouncement[]
}

export function NewsArticle({ item, more }: NewsArticleProps) {
  return (
    <>
      <NewsArticleHero item={item} />

      <section className="relative bg-obsidian pb-24">
        <div className="mx-auto max-w-4xl px-6">
          {item.image && (
            <FadeIn>
              {/* Full image, never cropped — portrait covers and wide banners both fit */}
              <CornerFrame className="relative mx-auto -mt-4 overflow-hidden bg-charcoal/60 shadow-[0_20px_60px_rgba(0,0,0,0.7)]">
                <div className="relative h-[55vh] max-h-[640px] min-h-[280px] w-full">
                  <Image src={item.image} alt="" fill className="scale-110 object-cover opacity-30 blur-xl" sizes="100vw" aria-hidden />
                  <Image src={item.image} alt={item.title} fill priority className="object-contain" sizes="(max-width: 896px) 100vw, 896px" />
                </div>
              </CornerFrame>
            </FadeIn>
          )}

          <FadeIn delay={0.1}>
            <div className="mx-auto mt-12 max-w-3xl border border-gold/10 bg-charcoal/30 p-6 sm:p-10">
              <div className="space-y-6">
                {item.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className={`whitespace-pre-line leading-relaxed [overflow-wrap:anywhere] ${
                      i === 0 ? "text-lg text-bone/80 sm:text-xl" : "text-base text-bone/60 sm:text-lg"
                    }`}
                  >
                    {p}
                  </p>
                ))}
              </div>
              <div className="mt-10 flex items-center gap-3">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/20" />
                <div className="h-2 w-2 rotate-45 border border-gold/40" />
                <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/20" />
              </div>
            </div>
          </FadeIn>
        </div>

        {more.length > 0 && (
          <div className="mx-auto mt-24 max-w-7xl px-6 lg:px-12">
            <FadeIn>
              <p className="text-center font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.4em] uppercase text-gold/60">
                More from the Herald
              </p>
            </FadeIn>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((m, i) => (
                <FadeIn key={m.slug} delay={i * 0.1} className="h-full">
                  <NewsCard item={m} />
                </FadeIn>
              ))}
            </div>
          </div>
        )}

        <div className="mt-16 text-center">
          <Link
            href="/news"
            className="inline-flex min-h-11 items-center gap-3 border border-gold/30 px-6 font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.25em] uppercase text-gold transition-colors hover:border-gold hover:bg-gold/5"
          >
            View All Announcements
          </Link>
        </div>
      </section>
    </>
  )
}
