import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Gallery — Braids, Locs & Fades in Vilnius',
  description: 'Photos of braids, locs, fades and styles created at AfroGlow Studio in Vilnius. Find inspiration for your next look.',
  path: '/gallery',
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
