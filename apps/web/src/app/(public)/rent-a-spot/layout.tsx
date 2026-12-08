import { pageMetadata } from '@/lib/site'

export const metadata = pageMetadata({
  title: 'Rent a Salon Chair in Vilnius',
  description: 'Hairdressers, braiders and barbers: rent a chair or station at AfroGlow Studio, Kalvarijų g. 88, Vilnius. Apply online.',
  path: '/rent-a-spot',
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
