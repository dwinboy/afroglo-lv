import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Book an Appointment Online',
  description: 'Book braids, locs, wigs, fades and more at AfroGlow Studio in Vilnius. Choose your service and time online in under a minute.',
  path: '/book',
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
