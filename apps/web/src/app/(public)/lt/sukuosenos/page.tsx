import HairstyleHub from '@/components/hairstyles/HairstyleHub'
import { HUB, hairstyleLanguages } from '@/content/hairstyles'
import { getServices } from '@/lib/server-api'
import { pageMetadata } from '@/lib/site'

export const revalidate = 3600

export const metadata = pageMetadata({
  title: HUB.lt.metaTitle,
  description: HUB.lt.metaDescription,
  path: HUB.lt.path,
  languages: hairstyleLanguages(),
  absoluteTitle: true,
  locale: 'lt',
})

export default async function Page() {
  return <HairstyleHub lang="lt" services={await getServices()} />
}
