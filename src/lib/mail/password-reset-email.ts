import "server-only"
import { MAIL_FROM, mailTransport } from "./transport"

interface ResetEmail {
  to: string
  name: string
  link: string
  minutes: number
}

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

/** Branded password-reset email (obsidian + gold, table layout for mail clients). */
export async function sendPasswordResetEmail({ to, name, link, minutes }: ResetEmail) {
  const safeName = escape(name)
  const safeLink = escape(link)

  const info = await mailTransport().sendMail({
    from: MAIL_FROM(),
    to,
    subject: "Reset your House of Orisha admin password",
    text: [
      `Hello ${name},`,
      "",
      "We received a request to reset your House of Orisha admin password.",
      `Open this link to choose a new password (valid for ${minutes} minutes, single use):`,
      link,
      "",
      "If you did not request this, you can ignore this email — your password will not change.",
    ].join("\n"),
    html: `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>
<body style="margin:0;padding:0;background:#111111;font-family:Georgia,'Times New Roman',serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#111111;padding:40px 16px;"><tr><td align="center">
<table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;border:1px solid #C9A84C30;background:#0A0A0A;">
  <tr><td style="padding:36px 32px 12px;text-align:center;">
    <p style="margin:0 0 8px;font-size:9px;letter-spacing:6px;text-transform:uppercase;color:#C9A84C80;">House of Orisha</p>
    <h1 style="margin:0;font-size:24px;font-weight:400;color:#C9A84C;letter-spacing:2px;">Password Reset</h1>
  </td></tr>
  <tr><td style="padding:16px 32px;color:#F5F0E8;font-size:15px;line-height:1.7;font-family:Arial,sans-serif;">
    <p style="margin:0 0 14px;">Hello ${safeName},</p>
    <p style="margin:0 0 14px;color:#F5F0E8B3;">We received a request to reset your admin password. Click the button below to choose a new one.</p>
  </td></tr>
  <tr><td align="center" style="padding:8px 32px 24px;">
    <a href="${safeLink}" style="display:inline-block;padding:14px 32px;background:#C9A84C;color:#0A0A0A;text-decoration:none;font-size:12px;letter-spacing:3px;text-transform:uppercase;font-family:Arial,sans-serif;font-weight:bold;">Reset Password</a>
  </td></tr>
  <tr><td style="padding:0 32px 32px;color:#F5F0E880;font-size:12px;line-height:1.7;font-family:Arial,sans-serif;">
    <p style="margin:0 0 10px;">This link expires in ${minutes} minutes and can only be used once.</p>
    <p style="margin:0;">If you did not request this, ignore this email — your password will not change.</p>
  </td></tr>
</table></td></tr></table></body></html>`,
  })
  return info.messageId
}
