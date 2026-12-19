"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { CornerFrame } from "@/components/ui/CornerFrame"
import { formatDate } from "@/lib/format-date"
import type { PublicAnnouncement } from "@/types/content"

const FALLBACK_IMAGE = "https://pub-af61dd960fbb4f08be7eaa4526d2b2ac.r2.dev/images/brand/bg-tribal.webp"

export function NewsCard({ item }: { item: PublicAnnouncement }) {
  return (
    <Link href={`/news/${item.slug}`} className="group block h-full">
      <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.4 }} className="h-full">
        <CornerFrame className="flex h-full flex-col overflow-hidden bg-charcoal/40">
          <div className="relative aspect-[16/10] overflow-hidden bg-obsidian">
            <Image
              src={item.image ?? FALLBACK_IMAGE}
              alt={item.image ? item.title : ""}
              fill
              className={`object-cover transition-transform duration-700 group-hover:scale-105 ${item.image ? "" : "opacity-20"}`}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
            <span className="absolute left-4 top-4 border border-gold/40 bg-obsidian/80 px-3 py-1 font-[family-name:var(--font-cinzel)] text-[9px] tracking-[0.25em] uppercase text-gold backdrop-blur-sm">
              {item.category}
            </span>
          </div>

          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <time dateTime={item.date} className="text-[10px] tracking-[0.2em] uppercase text-gold/40">
              {formatDate(item.date)}
            </time>
            <h3 className="mt-3 font-[family-name:var(--font-cinzel)] text-lg font-bold leading-snug text-bone [overflow-wrap:anywhere] transition-colors duration-300 group-hover:text-gold">
              {item.title}
            </h3>
            <div className="mt-3 h-px w-12 bg-gradient-to-r from-gold/40 to-transparent" />
            <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-bone/40 [overflow-wrap:anywhere]">{item.excerpt}</p>
            <div className="mt-5 flex items-center gap-2">
              <span className="font-[family-name:var(--font-cinzel)] text-[9px] tracking-[0.2em] uppercase text-gold/50 transition-colors group-hover:text-gold">
                Read More
              </span>
              <span className="h-px w-4 bg-gold/30 transition-all duration-500 group-hover:w-8 group-hover:bg-gold" />
            </div>
          </div>
        </CornerFrame>
      </motion.div>
    </Link>
  )
}
