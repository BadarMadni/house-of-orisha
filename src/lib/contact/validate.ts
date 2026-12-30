import type { ContactMessage } from "@/lib/mail/contact-email"

export const CONTACT_CATEGORIES = [
  "General Inquiries",
  "Publishing",
  "Film & Television",
  "Press / Media",
  "Licensing",
  "Business Partnerships",
  "Collaborations",
]

const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/

function field(value: unknown, max: number, singleLine: boolean) {
  if (typeof value !== "string") return ""
  const v = value.normalize("NFC").trim()
  if (!v || v.length > max || CONTROL.test(v) || (singleLine && /[\r\n]/.test(v))) return ""
  return v
}

/** Returns a clean message, or an error string to show the visitor. */
export function parseContact(body: unknown): { ok: true; msg: ContactMessage } | { ok: false; error: string } {
  const b = (body ?? {}) as Record<string, unknown>
  const name = field(b.name, 200, true)
  const email = field(b.email, 200, true)
  const message = field(b.message, 5000, false)
  if (!name || !email || !message) return { ok: false, error: "Name, email, and message are required." }
  if (!EMAIL.test(email)) return { ok: false, error: "Please enter a valid email address." }
  const category = CONTACT_CATEGORIES.includes(String(b.category)) ? String(b.category) : CONTACT_CATEGORIES[0]
  return { ok: true, msg: { name, email, category, message } }
}
