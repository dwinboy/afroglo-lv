import { notFound } from 'next/navigation'
import HairstyleLanding from '@/components/hairstyles/HairstyleLanding'
import { HAIRSTYLES, findHairstyle, hairstyleLanguages, hairstylePath } from '@/content/hairstyles'
import { getServices } from '@/lib/server-api'
import { pageMetadata } from '@/lib/site'

export const revalidate = 3600
export const dynamicParams = false

export function generateStaticParams() {
  return HAIRSTYLES.map(style => ({ slug: style.en.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const style = findHairstyle('en', params.slug)
  if (!style) return {}
  return pageMetadata({
    title: style.en.metaTitle,
    description: style.en.metaDescription,
    path: hairstylePath(style, 'en'),
    languages: hairstyleLanguages(style),
    absoluteTitle: true,
    locale: 'en',
  })
}

export default async function Page({ params }: { params: { slug: string } }) {
  const style = findHairstyle('en', params.slug)
  if (!style) notFound()
  return <HairstyleLanding style={style} lang="en" services={await getServices()} />
}
