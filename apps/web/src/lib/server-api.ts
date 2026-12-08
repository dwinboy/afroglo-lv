/**
 * Server-side reads of the public API, for pages rendered on the server
 * (search landing pages, sitemap, metadata). No CORS applies here, and the
 * results are cached and refreshed hourly, so pages stay static and fast.
 * Every helper fails soft: an unreachable API means "no data", never a crash.
 */

const API = process.env.NEXT_PUBLIC_API_URL || 'https://api-production-a28a.up.railway.app/api'

export type PublicService = {
  id: string
  name: string
  category: string | null
  audience?: string | null
  description: string | null
  price: number
  duration: number
  imageUrl: string | null
  isActive?: boolean
}

async function getJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API}${path}`, { next: { revalidate: 3600 } })
    if (!res.ok) return null
    const body = await res.json()
    return (body && typeof body === 'object' && 'data' in body ? body.data : body) as T
  } catch {
    return null
  }
}

export async function getServices(): Promise<PublicService[]> {
  const list = await getJson<PublicService[]>('/services')
  return Array.isArray(list) ? list.filter(s => s.isActive !== false) : []
}

export async function getService(id: string): Promise<PublicService | null> {
  return getJson<PublicService>(`/services/${encodeURIComponent(id)}`)
}
