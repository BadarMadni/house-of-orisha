import "server-only"

type Window = { count: number; resetAt: number }

/**
 * Small fixed-window limiter kept in memory. Each server instance counts on its own, so this
 * stops bursts and casual spam rather than a determined attacker spread across many instances.
 */
export function createRateLimit({ limit, windowMs }: { limit: number; windowMs: number }) {
  const hits = new Map<string, Window>()

  return function check(key: string) {
    const now = Date.now()
    if (hits.size > 5000) for (const [k, w] of hits) if (w.resetAt <= now) hits.delete(k)

    const w = hits.get(key)
    if (!w || w.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + windowMs })
      return { ok: true, retryAfter: 0 }
    }
    w.count += 1
    return w.count <= limit
      ? { ok: true, retryAfter: 0 }
      : { ok: false, retryAfter: Math.ceil((w.resetAt - now) / 1000) }
  }
}

/** Best-effort client IP from the proxy headers Vercel sets. */
export function clientIp(req: Request) {
  const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
  return forwarded || req.headers.get("x-real-ip") || "unknown"
}
