"use client"

import { useState } from "react"
import Image from "next/image"
import { FadeIn } from "@/components/ui/FadeIn"
import { RevealText } from "@/components/ui/RevealText"
import type { PublicAnnouncement } from "@/types/content"
import { CategoryFilter } from "./CategoryFilter"
import { NewsCard } from "./NewsCard"

const CATEGORY_ORDER = ["Release", "News", "Event", "Festival"]

export function NewsList({ items }: { items: PublicAnnouncement[] }) {
  const [active, setActive] = useState("All")
  const categories = CATEGORY_ORDER.filter((c) => items.some((i) => i.category === c))
  const visible = active === "All" ? items : items.filter((i) => i.category === active)

  return (
    <section className="relative overflow-hidden bg-[#0D0D0D]/80 py-20">
      <div className="absolute inset-0">
        <Image
          src="https://pub-af61dd960fbb4f08be7eaa4526d2b2ac.r2.dev/images/brand/bg-tribal.webp"
          alt=""
          fill
          className="object-cover opacity-10"
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gold/[0.03] via-transparent to-transparent" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-12 text-center">
          <FadeIn>
            <div className="mx-auto mb-8 flex items-center justify-center gap-3">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/30" />
              <div className="h-2 w-2 rotate-45 border border-gold/40 bg-gold/10" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/30" />
            </div>
          </FadeIn>
          <RevealText>
            <p className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.4em] uppercase text-gold/60">
              From the House
            </p>
          </RevealText>
          <FadeIn delay={0.2}>
            <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-bone/50">
              Releases, news, events and festival appearances from the House of Orisha universe.
            </p>
          </FadeIn>
        </div>

        {categories.length > 1 && (
          <FadeIn className="mb-12">
            <CategoryFilter categories={categories} active={active} onChange={setActive} />
          </FadeIn>
        )}

        {visible.length === 0 ? (
          <p className="py-16 text-center font-[family-name:var(--font-cinzel)] text-sm tracking-[0.2em] text-bone/40">
            No announcements yet. Check back soon.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((item, i) => (
              <FadeIn key={item.slug} delay={(i % 3) * 0.1} className="h-full">
                <NewsCard item={item} />
              </FadeIn>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
