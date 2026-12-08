import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Our Braiders, Stylists & Barbers in Vilnius',
  description: 'Meet the braiders, loc specialists, stylists and barbers at AfroGlow Studio in Vilnius, and book with the professional you like.',
  path: '/professionals',
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
