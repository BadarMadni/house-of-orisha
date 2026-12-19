"use server"

import { headers } from "next/headers"
import { redirect } from "next/navigation"
import bcrypt from "bcryptjs"
import { z } from "zod"
import { prisma } from "@/lib/prisma"
import { createSession, destroySession } from "@/lib/auth/session"
import { clearAttempts, isRateLimited, recordFailedAttempt } from "@/lib/auth/rate-limit"

export interface LoginState {
  error?: string
}

const LoginSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(1).max(200),
})

// Used when the email does not exist so response time stays constant
// (prevents discovering valid admin emails via timing).
const DUMMY_HASH = "$2b$12$igzocrPQq8r5WXoklyCvdO45KrBZCwIwic.a5V9WIldy35COOwFj6"
const GENERIC_ERROR = "Invalid email or password."

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = LoginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  })
  if (!parsed.success) return { error: GENERIC_ERROR }

  const { email, password } = parsed.data
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local"
  const key = `${email}|${ip}`

  if (await isRateLimited(key)) {
    return { error: "Too many attempts. Please wait 15 minutes and try again." }
  }

  const admin = await prisma.admin.findUnique({ where: { email } })
  const valid = await bcrypt.compare(password, admin?.passwordHash ?? DUMMY_HASH)

  if (!admin || !valid) {
    await recordFailedAttempt(key)
    return { error: GENERIC_ERROR }
  }

  await clearAttempts(key)
  await createSession(admin)
  redirect("/admin")
}

export async function logoutAction() {
  await destroySession()
  redirect("/admin/login")
}
