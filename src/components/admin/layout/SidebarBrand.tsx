import Image from "next/image"
import Link from "next/link"
import { R2_BASE } from "@/lib/constants"

export function SidebarBrand() {
  return (
    <Link href="/admin" className="flex items-center gap-3 px-5 py-5">
      <Image
        src={`${R2_BASE}/images/brand/logo-crest.png`}
        alt=""
        width={36}
        height={36}
        className="h-9 w-9"
      />
      <span className="leading-tight">
        <span className="block font-[family-name:var(--font-cinzel)] text-sm font-bold tracking-wider text-gold">
          House of Orisha
        </span>
        <span className="block text-[10px] uppercase tracking-[0.25em] text-bone/40">Admin</span>
      </span>
    </Link>
  )
}
