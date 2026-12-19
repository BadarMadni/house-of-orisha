import type { ReactNode } from "react"
import Image from "next/image"
import { CornerFrame } from "@/components/ui/CornerFrame"
import { R2_BASE } from "@/lib/constants"

interface AuthCardProps {
  title: string
  subtitle: string
  children: ReactNode
}

/** Shared crest + framed card for login, forgot-password and reset-password. */
export function AuthCard({ title, subtitle, children }: AuthCardProps) {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-obsidian/90 px-4 py-10 sm:px-6">
      <CornerFrame className="w-full max-w-sm sm:max-w-md" cornerSize={28}>
        <div className="border border-gold/20 bg-charcoal/95 p-6 shadow-2xl sm:p-10">
          <div className="mb-8 flex flex-col items-center text-center">
            <Image
              src={`${R2_BASE}/images/brand/logo-crest.png`}
              alt="House of Orisha crest"
              width={72}
              height={72}
              className="mb-4 h-14 w-14 sm:h-[72px] sm:w-[72px]"
              priority
            />
            <h1 className="font-[family-name:var(--font-cinzel)] text-xl font-bold tracking-wider text-gold sm:text-2xl">
              {title}
            </h1>
            <p className="mt-2 text-sm text-bone/50">{subtitle}</p>
          </div>
          {children}
        </div>
      </CornerFrame>
    </div>
  )
}
