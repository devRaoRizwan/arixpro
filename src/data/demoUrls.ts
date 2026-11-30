export const DEMO_URLS = {
  mediqueue: '',
  fleetpulse: '',
  tablestack: '',
  estategrid: '',
  learnloop: '',
  invoicenest: '',
} as const

export function getPublicDemoUrl(slug: keyof typeof DEMO_URLS): string | null {
  const value = DEMO_URLS[slug].trim()
  if (!value) return null

  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null
  } catch {
    return null
  }
}
