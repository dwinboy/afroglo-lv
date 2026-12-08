import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Services & Prices — Braids, Locs, Wigs & Fades in Vilnius',
  description: 'Every service and price at AfroGlow Studio Vilnius: box and knotless braids, dreadlocks, cornrows, wig installs, fades, colour and treatments. Book online.',
  path: '/services',
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
