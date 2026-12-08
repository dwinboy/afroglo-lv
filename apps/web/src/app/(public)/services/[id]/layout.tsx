import type { Metadata } from 'next'
import { getService } from '@/lib/server-api'
import { pageMetadata } from '@/lib/site'

/** Gives each admin-managed service page its own title and snippet. */
export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const service = await getService(params.id)
  const path = `/services/${params.id}`
  if (!service) return { alternates: { canonical: path } }

  const name = service.name.trim()
  const price = service.price > 0 ? ` — from €${Number.isInteger(service.price) ? service.price : service.price.toFixed(2)}` : ''
  // Admin descriptions use emoji and line breaks as sentence breaks; turn
  // them into punctuation so the snippet reads as sentences.
  const clean = (service.description ?? '')
    .replace(/[ \t]*(?:\p{Extended_Pictographic}|\u{FE0F})+[ \t]*/gu, '\n')
    .split(/\n+/)
    .map(line => line.trim())
    .filter(Boolean)
    .map(line => (/[.!?…:]$/.test(line) ? line : `${line}.`))
    .join(' ')
  const description = clean.length > 40
    ? (clean.length > 155 ? `${clean.slice(0, 152).replace(/\s+\S*$/, '')}…` : clean)
    : `Book ${name} at AfroGlow Studio, Kalvarijų g. 88, Vilnius. Afro hair specialists — book online in under a minute.`

  // Absolute: the /services layout's own title stops the root template here.
  return pageMetadata({ title: `${name} in Vilnius${price} | AfroGlow Studio`, description, path, absoluteTitle: true })
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
