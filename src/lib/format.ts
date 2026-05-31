// Small presentation helpers — no dependencies.

/** Initials for the avatar fallback. "Maya Adeyemi" → "MA", "Cher" → "C". */
export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0][0].toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

/** "May 28" style short date. */
export function shortDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

/** Relative-ish label for recent dates, falling back to a short date. */
export function relativeDate(iso: string, now: Date = new Date()): string {
  const then = new Date(iso)
  const days = Math.round((now.getTime() - then.getTime()) / 86_400_000)
  if (days <= 0) return 'today'
  if (days === 1) return 'yesterday'
  if (days < 7) return `${days}d ago`
  if (days < 30) return `${Math.floor(days / 7)}w ago`
  return shortDate(iso)
}

/** Compact counts: 1284 → "1.3k". */
export function compact(n: number): string {
  if (n < 1000) return String(n)
  return (n / 1000).toFixed(n < 10_000 ? 1 : 0).replace(/\.0$/, '') + 'k'
}
