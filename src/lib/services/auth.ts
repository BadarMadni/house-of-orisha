import "server-only"
import { after } from "next/server"
import bcrypt from "bcryptjs"
import { z } from "zod"
import { prisma } from "@/lib/prisma"
import { createSession } from "@/lib/auth/session"
import { clearAttempts, isRateLimited, recordAttempt } from "@/lib/auth/rate-limit"
import { consumeResetToken, issueResetToken, RESET_TTL_MINUTES } from "@/lib/auth/password-reset"
import { sendPasswordResetEmail } from "@/lib/mail/password-reset-email"
import { siteUrl } from "@/lib/site-url"
import type { ServiceResult } from "./shared"

const HOUR = 60 * 60 * 1000
const TOO_MANY: ServiceResult = { status: 429, error: "Too many requests. Please wait a while and try again." }

const LoginSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(1).max(200),
})

// Compared against when the email does not exist, so response time stays
// constant (prevents discovering the admin email via timing).
const DUMMY_HASH = "$2b$12$igzocrPQq8r5WXoklyCvdO45KrBZCwIwic.a5V9WIldy35COOwFj6"
const BAD_LOGIN: ServiceResult = { status: 401, error: "Invalid email or password." }

/** Verifies credentials and sets the session cookie. */
export async function login(body: unknown, ip: string): Promise<ServiceResult> {
  const parsed = LoginSchema.safeParse(body)
  if (!parsed.success) return BAD_LOGIN

  const { email, password } = parsed.data
  const key = `login:${email}|${ip}`
  if (await isRateLimited(key)) return { status: 429, error: "Too many attempts. Please wait 15 minutes and try again." }

  const admin = await prisma.admin.findUnique({ where: { email } })
  const valid = await bcrypt.compare(password, admin?.passwordHash ?? DUMMY_HASH)
  if (!admin || !valid) {
    await recordAttempt(key)
    return BAD_LOGIN
  }

  await clearAttempts(key)
  await createSession(admin)
  return { status: 200, ok: true, id: admin.id, message: "Signed in" }
}

/**
 * Emails a reset link. The answer is identical whether or not the email
 * is the admin's, and the mail is sent after responding so timing does
 * not reveal it either.
 */
export async function requestReset(body: unknown, ip: string): Promise<ServiceResult> {
  const email = z.object({ email: z.string().trim().toLowerCase().email().max(254) }).safeParse(body)
  if (!email.success) return { status: 422, error: "Enter a valid email address.", fieldErrors: { email: "Enter a valid email address." } }

  const ipKey = `reset-ip:${ip}`
  const emailKey = `reset-email:${email.data.email}`
  if ((await isRateLimited(ipKey, { max: 5, windowMs: 15 * 60 * 1000 })) || (await isRateLimited(emailKey, { max: 3, windowMs: HOUR }))) {
    return TOO_MANY
  }
  await Promise.all([recordAttempt(ipKey), recordAttempt(emailKey)])

  const admin = await prisma.admin.findUnique({ where: { email: email.data.email }, select: { id: true, email: true, name: true } })
  if (admin) {
    const token = await issueResetToken(admin.id)
    const link = `${siteUrl()}/admin/reset-password?token=${token}`
    after(async () => {
      try {
        const id = await sendPasswordResetEmail({ to: admin.email, name: admin.name, link, minutes: RESET_TTL_MINUTES })
        console.info("[password-reset] email sent:", id)
      } catch (e) {
        console.error("[password-reset] email failed:", e instanceof Error ? e.message : e)
      }
    })
  }
  return { status: 202, ok: true, message: "If that email belongs to the admin account, a reset link is on its way." }
}

const PasswordSchema = z
  .object({
    token: z.string().max(100),
    password: z
      .string()
      .min(8, "Use at least 8 characters")
      .refine((v) => new TextEncoder().encode(v).length <= 72, "Password is too long (max 72 bytes)"),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, { path: ["confirm"], message: "Passwords do not match" })

/** Sets the new password with the emailed single-use token. */
export async function resetPassword(body: unknown, ip: string): Promise<ServiceResult> {
  const ipKey = `reset-submit:${ip}`
  if (await isRateLimited(ipKey, { max: 10, windowMs: HOUR })) return TOO_MANY

  const parsed = PasswordSchema.safeParse(body)
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {}
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0])
      if ((key === "password" || key === "confirm") && !fieldErrors[key]) fieldErrors[key] = issue.message
    }
    return { status: 422, error: "Please fix the highlighted fields.", fieldErrors }
  }

  const passwordHash = await bcrypt.hash(parsed.data.password, 12)
  if (!(await consumeResetToken(parsed.data.token, passwordHash))) {
    await recordAttempt(ipKey)
    return { status: 400, error: "This reset link is invalid or has expired. Please request a new one." }
  }
  return { status: 200, ok: true, message: "Password updated" }
}
