const fmt = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })

/** "December 19, 2026" — UTC so server and client render the same string. */
export function formatDate(iso: string): string {
  return fmt.format(new Date(iso))
}
