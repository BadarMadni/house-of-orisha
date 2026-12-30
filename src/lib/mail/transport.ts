import "server-only"
import nodemailer from "nodemailer"

/** Gmail SMTP transport — same account the contact form uses. */
export function mailTransport() {
  const user = process.env.SMTP_USER?.trim()
  const pass = process.env.SMTP_PASS
  if (!user || !pass) throw new Error("SMTP_USER and SMTP_PASS must be set")
  return nodemailer.createTransport({ service: "gmail", auth: { user, pass } })
}

export const MAIL_FROM = () => `"House of Orisha" <${process.env.SMTP_USER?.trim()}>`
