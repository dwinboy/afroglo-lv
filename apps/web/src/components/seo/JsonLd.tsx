import { SALON_ID, SITE } from '@/lib/site'

/** Renders schema.org data for search engines. `<` is escaped so text can't close the tag. */
export default function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

/** The salon as a local business — what Google uses for map and "near me" results. */
export const salonSchema = {
  '@context': 'https://schema.org',
  '@type': 'HairSalon',
  '@id': SALON_ID,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/images/afroglow-logo.png`,
  image: [`${SITE.url}/images/studio/hero.jpg`, `${SITE.url}/images/studio/interior.jpg`],
  telephone: SITE.phone,
  email: SITE.email,
  priceRange: '€€',
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressCountry: SITE.address.country,
  },
  areaServed: { '@type': 'City', name: 'Vilnius' },
  openingHoursSpecification: SITE.hours.map(h => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: h.days,
    opens: h.opens,
    closes: h.closes,
  })),
  sameAs: SITE.social,
  knowsAbout: [
    'Afro hair', 'Dreadlocks', 'Loc retwist', 'Box braids', 'Knotless braids', 'Cornrows',
    'Stitch braids', 'Wig installation', 'Skin fade', 'Barbering', 'Curly hair',
  ],
}
