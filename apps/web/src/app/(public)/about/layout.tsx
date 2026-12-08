import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'About Us — Afro Hair & Barbering Salon in Vilnius',
  description: 'Meet AfroGlow Studio, the Afro hair, braiding and barbering salon at Kalvarijų g. 88 in Vilnius: our story, our team and what we stand for.',
  path: '/about',
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
