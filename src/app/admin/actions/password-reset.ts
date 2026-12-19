"use server"

import { after } from "next/server"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import bcrypt from "bcryptjs"
import { z } from "zod"
import { prisma } from "@/lib/prisma"
import { clientIp, isRateLimited, recordAttempt } from "@/lib/auth/rate-limit"
import { consumeResetToken, issueResetToken, RESET_TTL_MINUTES } from "@/lib/auth/password-reset"
import { sendPasswordResetEmail } from "@/lib/mail/password-reset-email"
import { siteUrl } from "@/lib/site-url"

export interface ResetRequestState {
  sent?: boolean
  error?: string
}

export interface ResetPasswordState {
  error?: string
  fieldErrors?: Partial<Record<"password" | "confirm", string>>
}

const HOUR = 60 * 60 * 1000
const PER_IP = { max: 5, windowMs: 15 * 60 * 1000 }
const PER_EMAIL = { max: 3, windowMs: HOUR }
const TOO_MANY = "Too many requests. Please wait a while and try again."

/**
 * Step 1 — email a reset link. The response is identical whether or not
 * the email belongs to the admin, and the mail is sent after the response
 * so timing does not reveal it either.
 */
export async function requestPasswordReset(_prev: ResetRequestState, fd: FormData): Promise<ResetRequestState> {
  const email = z.string().trim().toLowerCase().email().max(254).safeParse(fd.get("email"))
  if (!email.success) return { error: "Enter a valid email address." }

  const ipKey = `reset-ip:${clientIp(await headers())}`
  const emailKey = `reset-email:${email.data}`
  if ((await isRateLimited(ipKey, PER_IP)) || (await isRateLimited(emailKey, PER_EMAIL))) {
    return { error: TOO_MANY }
  }
  await Promise.all([recordAttempt(ipKey), recordAttempt(emailKey)])

  const admin = await prisma.admin.findUnique({ where: { email: email.data }, select: { id: true, email: true, name: true } })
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
  return { sent: true }
}

const PasswordSchema = z
  .object({
    token: z.string().max(100),
    password: z
      .string()
      .min(12, "Use at least 12 characters")
      .refine((v) => new TextEncoder().encode(v).length <= 72, "Password is too long (max 72 bytes)"),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, { path: ["confirm"], message: "Passwords do not match" })

/** Step 2 — set the new password using the emailed token. */
export async function resetPassword(_prev: ResetPasswordState, fd: FormData): Promise<ResetPasswordState> {
  const ipKey = `reset-submit:${clientIp(await headers())}`
  if (await isRateLimited(ipKey, { max: 10, windowMs: HOUR })) return { error: TOO_MANY }

  const parsed = PasswordSchema.safeParse({
    token: fd.get("token"),
    password: fd.get("password"),
    confirm: fd.get("confirm"),
  })
  if (!parsed.success) {
    const fieldErrors: ResetPasswordState["fieldErrors"] = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]
      if ((key === "password" || key === "confirm") && !fieldErrors[key]) fieldErrors[key] = issue.message
    }
    return { error: "Please fix the highlighted fields.", fieldErrors }
  }

  const passwordHash = await bcrypt.hash(parsed.data.password, 12)
  const ok = await consumeResetToken(parsed.data.token, passwordHash)
  if (!ok) {
    await recordAttempt(ipKey)
    return { error: "This reset link is invalid or has expired. Please request a new one." }
  }
  // Separate page: the reset page itself would now show "expired" for the burnt token
  redirect("/admin/reset-password/done")
}
