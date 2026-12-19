import {
  BookOpen, Clapperboard, LayoutDashboard, Megaphone, Music2, Radio, Sparkles,
  type LucideIcon,
} from "lucide-react"

export interface AdminNavItem {
  label: string
  href: string
  icon: LucideIcon
}

export const ADMIN_NAV: AdminNavItem[] = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Books", href: "/admin/books", icon: BookOpen },
  { label: "Music", href: "/admin/music", icon: Music2 },
  { label: "Films", href: "/admin/films", icon: Clapperboard },
  { label: "Orisha", href: "/admin/orisha", icon: Sparkles },
  { label: "Announcements", href: "/admin/announcements", icon: Megaphone },
  { label: "Radio", href: "/admin/radio", icon: Radio },
]
