import HairstyleHub from '@/components/hairstyles/HairstyleHub'
import { HUB, hairstyleLanguages } from '@/content/hairstyles'
import { getServices } from '@/lib/server-api'
import { pageMetadata } from '@/lib/site'

export const revalidate = 3600

export const metadata = pageMetadata({
  title: HUB.en.metaTitle,
  description: HUB.en.metaDescription,
  path: HUB.en.path,
  languages: hairstyleLanguages(),
  absoluteTitle: true,
  locale: 'en',
})

export default async function Page() {
  return <HairstyleHub lang="en" services={await getServices()} />
}
