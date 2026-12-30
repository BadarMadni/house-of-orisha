/**
 * Security headers for every response. If a new outside service is added (a new video host,
 * radio stream or analytics), add its domain to the matching CSP line below or the browser blocks it.
 */
const isDev = process.env.NODE_ENV !== "production"

const R2_PUBLIC = "https://pub-af61dd960fbb4f08be7eaa4526d2b2ac.r2.dev"
const RADIO = "https://*.nobexradio.com" // HOOR Radio stream, now-playing API and artwork

const csp = [
  "default-src 'self'",
  // Next.js inlines small boot scripts; nonces would force every page to render per request
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  `media-src 'self' blob: data: ${R2_PUBLIC} ${RADIO}`,
  // R2 storage endpoint: admin uploads go straight from the browser with a presigned URL
  `connect-src 'self' ${RADIO} https://*.r2.cloudflarestorage.com${isDev ? " ws: wss:" : ""}`,
  "worker-src 'self' blob:",
  "frame-src https://www.youtube-nocookie.com https://www.youtube.com https://player.vimeo.com",
  // Sign-out posts here, then Shopify finishes the logout on its own domain
  "form-action 'self' https://shopify.com https://*.shopify.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ")

export const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
]
