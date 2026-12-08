import HomePage from '@/components/home/HomePage'
import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'AfroGlow Studio — Afro Hair Salon & Barber in Vilnius',
  description:
    'Afro hair salon and barber in Vilnius: dreadlocks, box and knotless braids, cornrows, wig installs, skin fades and natural hair care. Book online at AfroGlow Studio.',
  path: '/',
  absoluteTitle: true,
})

export default function Page() {
  return <HomePage />
}
