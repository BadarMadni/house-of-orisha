import { NextResponse } from "next/server"
import { isForeignOrigin } from "@/lib/api/guard"
import { clientIp, createRateLimit } from "@/lib/api/rate-limit"
import { parseContact } from "@/lib/contact/validate"
import { sendContactEmail } from "@/lib/mail/contact-email"

// 5 messages per visitor every 10 minutes
const limit = createRateLimit({ limit: 5, windowMs: 10 * 60 * 1000 })

export async function POST(req: Request) {
  if (isForeignOrigin(req)) return NextResponse.json({ error: "Cross-site request blocked" }, { status: 403 })

  const { ok, retryAfter } = limit(clientIp(req))
  if (!ok) {
    return NextResponse.json(
      { error: "Too many messages. Please wait a few minutes and try again." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    )
  }

  const body = await req.json().catch(() => null)
  // Honeypot: people never see this field, bots fill it. Pretend it worked.
  if (body && typeof body.website === "string" && body.website.trim()) return NextResponse.json({ success: true })

  const parsed = parseContact(body)
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 })

  try {
    await sendContactEmail(parsed.msg)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Contact form error:", error instanceof Error ? error.message : error)
    return NextResponse.json({ error: "Failed to send message. Please try again." }, { status: 500 })
  }
}
