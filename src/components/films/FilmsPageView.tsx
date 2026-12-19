"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { PageHero } from "@/components/ui/PageHero"
import { FadeIn } from "@/components/ui/FadeIn"
import { GoldDivider } from "@/components/ui/GoldDivider"
import { FilmVideo } from "@/components/films/FilmVideo"
import { ReadBookLink } from "@/components/films/ReadBookLink"
import type { PublicFilm } from "@/types/content"

export function FilmsPageView({ films }: { films: PublicFilm[] }) {
  return (
    <>
      <PageHero
        title="The Screen"
        subtitle="Film & Television"
        image="https://pub-af61dd960fbb4f08be7eaa4526d2b2ac.r2.dev/images/scenes/village-burning.png"
      />

      <section className="bg-obsidian/80 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-32">
          {films.map((film, i) => (
            <div key={film.title} className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <FadeIn className={i % 2 !== 0 ? "lg:order-2" : ""}>
                <div className="relative aspect-video overflow-hidden gold-glow">
                  <FilmVideo src={film.video} poster={film.poster} title={film.title} />
                  <div className="absolute inset-0 pointer-events-none border border-gold/10" />
                </div>
              </FadeIn>

              <FadeIn>
                <h2 className="font-[family-name:var(--font-cinzel)] text-3xl font-bold text-bone md:text-4xl">
                  {film.title}
                </h2>
                <GoldDivider className="my-6" width="60px" />
                <p className="leading-relaxed text-bone/50">{film.description}</p>

                {film.awards.length > 0 && (
                  <div className="mt-8 space-y-4">
                    <p className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.3em] uppercase text-gold/50">
                      Awards & Recognition
                    </p>
                    {film.awards.map((award) => (
                      <motion.div
                        key={`${award.name}-${award.achievement}`}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-4"
                      >
                        {award.image && (
                          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-sm">
                            <Image src={award.image} alt={award.name} fill className="object-cover" sizes="64px" />
                          </div>
                        )}
                        <div>
                          <p className="font-[family-name:var(--font-cinzel)] text-sm font-bold text-gold">
                            {award.name}
                          </p>
                          <p className="text-xs text-bone/50">{award.achievement}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}

                {film.relatedBook && <ReadBookLink book={film.relatedBook} />}
              </FadeIn>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
