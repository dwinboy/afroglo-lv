import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Toaster } from 'react-hot-toast'
import './globals.css'
import { AuthProvider } from '@/contexts/AuthContext'
import { I18nProvider } from '@/contexts/I18nContext'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { SITE } from '@/lib/site'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  // The live domain. Every canonical, Open Graph and sitemap URL is built
  // from this, so it must be the address Google should index.
  metadataBase: new URL(SITE.url),
  title: {
    default: 'AfroGlow Studio — Afro Hair Salon & Barber in Vilnius',
    template: '%s | AfroGlow Studio',
  },
  description:
    'Afro hair salon and barber in Vilnius: dreadlocks, box and knotless braids, cornrows, wig installs, skin fades and natural hair care. Book online at AfroGlow Studio.',
  applicationName: SITE.name,
  keywords: [
    'afro hair salon Vilnius', 'dreadlocks Vilnius', 'box braids Vilnius', 'knotless braids',
    'cornrows', 'stitch braids', 'wig installation Vilnius', 'afro barber Vilnius', 'skin fade',
    'dredai Vilniuje', 'afro kasytės', 'kasytės Vilnius', 'barberis Vilniuje', 'perukai',
  ],
  // No url here on purpose: pages set their own (see pageMetadata), and a
  // root url would be inherited as every page's og:url.
  openGraph: {
    type:        'website',
    locale:      'en_US',
    siteName:    SITE.name,
    title:       'AfroGlow Studio — Afro Hair Salon & Barber in Vilnius',
    description: 'Braids, locs, wigs, fades and natural hair care at Kalvarijų g. 88, Vilnius.',
  },
  twitter: {
    card:        'summary_large_image',
    title:       'AfroGlow Studio — Afro Hair Salon & Barber in Vilnius',
    description: 'Braids, locs, wigs, fades and natural hair care in Vilnius.',
  },
  robots: {
    index:  true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  // Favicon, Apple icon and share images come from the icon / apple-icon /
  // opengraph-image / twitter-image files in this folder.
  manifest: '/site.webmanifest',
}

export const viewport: Viewport = {
  width:             'device-width',
  initialScale:      1,
  maximumScale:      5,
  themeColor:        '#D4AF37',
}

const themeInitScript = `
(() => {
  try {
    const saved = localStorage.getItem('afroglow_theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    const theme = saved === 'light' || saved === 'dark' ? saved : (prefersLight ? 'light' : 'dark');
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
    document.documentElement.style.colorScheme = theme;
  } catch (_) {}
})();
`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        <ThemeProvider>
          <I18nProvider>
            <AuthProvider>
              {children}
              <Toaster
                position="top-right"
                toastOptions={{
                  style: {
                    background: 'rgb(var(--luxury-surface))',
                    color:      'rgb(var(--text-primary))',
                    border:     '1px solid rgb(var(--luxury-border))',
                    borderRadius:'12px',
                  },
                  success: {
                    iconTheme: { primary: '#D4AF37', secondary: '#000' },
                  },
                  error: {
                    iconTheme: { primary: '#ef4444', secondary: '#fff' },
                  },
                }}
              />
            </AuthProvider>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
