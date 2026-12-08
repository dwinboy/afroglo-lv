import LegalContentPage from '@/components/legal/LegalContentPage'
import { pageMetadata } from '@/lib/site'

const contactEmail = 'afroglowstudiostudio@gmail.com'

const copy = {
  en: {
    eyebrow: 'Terms',
    title: 'Terms of Service',
    intro: 'These terms describe how clients, professionals, and visitors may use Afroglow services, booking tools, professional profiles, gallery features, and spot rental applications.',
    updated: 'Last updated: July 2, 2026',
    back: 'Back to home',
    contactTitle: 'Questions about these terms',
    contactText: 'Contact Afroglow if you need clarification about bookings, professional applications, cancellations, or account access.',
    contactEmail,
    sections: [
      {
        title: 'Using Afroglow',
        items: [
          'You agree to provide accurate information when booking, creating an account, or applying as a professional.',
          'You must not misuse the website, attempt unauthorized access, or interfere with the service.',
          'You are responsible for keeping your account login details secure.',
          'Afroglow may update website features, services, prices, schedules, and availability from time to time.',
        ],
      },
      {
        title: 'Bookings and appointments',
        items: [
          'Bookings are subject to service availability, professional availability, working hours, and admin confirmation rules.',
          'Please arrive on time. Late arrivals may shorten the appointment or require rescheduling.',
          'Service duration and price may vary if the requested work changes after consultation.',
          'Booking confirmations shown on the website or admin panel are operational records for the appointment.',
        ],
      },
      {
        title: 'Cancellations and changes',
        body: 'If you need to cancel or reschedule, contact Afroglow as early as possible. Late cancellations, repeated no-shows, or missed appointments may affect future bookings or require admin review.',
      },
      {
        title: 'Professional profiles and portfolio photos',
        items: [
          'Professionals are responsible for providing truthful profile, service, bio, and portfolio information.',
          'Uploaded or submitted work photos must belong to the professional or be used with permission.',
          'Afroglow may remove gallery images, descriptions, or profile content that is inaccurate, inappropriate, misleading, or low quality.',
          'Professionals must respect client privacy before sharing photos of completed work.',
        ],
      },
      {
        title: 'Spot rental applications',
        body: 'Submitting a rental application does not guarantee approval. Afroglow may review experience, service quality, fit with the salon, schedule availability, and operational needs before accepting a professional.',
      },
      {
        title: 'Payments and prices',
        body: 'Prices are managed by Afroglow administrators and may change. The website should show current service pricing, but final pricing may depend on consultation, service complexity, and approved changes.',
      },
      {
        title: 'Limitation of responsibility',
        body: 'Afroglow works to keep information accurate and the website available, but we cannot guarantee uninterrupted access or that every detail will always be error-free. Nothing on the website replaces direct consultation with the salon or professional.',
      },
    ],
  },
  lt: {
    eyebrow: 'Sąlygos',
    title: 'Naudojimo sąlygos',
    intro: 'Šiose sąlygose aprašoma, kaip klientai, specialistai ir lankytojai gali naudotis Afroglow paslaugomis, rezervavimo įrankiais, specialistų profiliais, galerijos funkcijomis ir darbo vietos nuomos paraiškomis.',
    updated: 'Paskutinį kartą atnaujinta: 2026 m. liepos 2 d.',
    back: 'Grįžti į pradžią',
    contactTitle: 'Klausimai apie sąlygas',
    contactText: 'Susisiekite su Afroglow, jei reikia paaiškinimo dėl rezervacijų, specialistų paraiškų, atšaukimų ar paskyros prieigos.',
    contactEmail,
    sections: [
      {
        title: 'Naudojimasis Afroglow',
        items: [
          'Sutinkate pateikti tikslią informaciją rezervuodami vizitą, kurdami paskyrą arba teikdami specialisto paraišką.',
          'Negalima piktnaudžiauti svetaine, bandyti gauti neteisėtą prieigą arba trukdyti paslaugos veikimui.',
          'Esate atsakingi už savo prisijungimo duomenų saugumą.',
          'Afroglow gali kartais atnaujinti svetainės funkcijas, paslaugas, kainas, grafikus ir prieinamumą.',
        ],
      },
      {
        title: 'Rezervacijos ir vizitai',
        items: [
          'Rezervacijos priklauso nuo paslaugų, specialistų, darbo valandų ir administratoriaus patvirtinimo taisyklių.',
          'Prašome atvykti laiku. Vėlavimas gali sutrumpinti vizitą arba reikėti jį perkelti.',
          'Paslaugos trukmė ir kaina gali keistis, jei po konsultacijos keičiasi pageidaujamas darbas.',
          'Svetainėje ar administratoriaus skydelyje rodomi rezervacijos patvirtinimai yra vizito veiklos įrašai.',
        ],
      },
      {
        title: 'Atšaukimai ir pakeitimai',
        body: 'Jei reikia atšaukti arba pakeisti vizitą, kuo anksčiau susisiekite su Afroglow. Vėlyvi atšaukimai, pasikartojantys neatvykimai ar praleisti vizitai gali turėti įtakos būsimoms rezervacijoms arba reikalauti administratoriaus peržiūros.',
      },
      {
        title: 'Specialistų profiliai ir darbų nuotraukos',
        items: [
          'Specialistai atsako už teisingą profilio, paslaugų, biografijos ir portfolio informaciją.',
          'Įkeltos arba pateiktos darbų nuotraukos turi priklausyti specialistui arba būti naudojamos gavus leidimą.',
          'Afroglow gali pašalinti galerijos nuotraukas, aprašymus ar profilio turinį, kuris yra netikslus, netinkamas, klaidinantis arba nekokybiškas.',
          'Specialistai privalo gerbti klientų privatumą prieš dalindamiesi atliktų darbų nuotraukomis.',
        ],
      },
      {
        title: 'Darbo vietos nuomos paraiškos',
        body: 'Paraiškos pateikimas negarantuoja patvirtinimo. Afroglow gali vertinti patirtį, paslaugų kokybę, tinkamumą salonui, grafiko prieinamumą ir veiklos poreikius prieš priimdama specialistą.',
      },
      {
        title: 'Mokėjimai ir kainos',
        body: 'Kainas valdo Afroglow administratoriai ir jos gali keistis. Svetainėje turėtų būti rodomos aktualios paslaugų kainos, tačiau galutinė kaina gali priklausyti nuo konsultacijos, paslaugos sudėtingumo ir patvirtintų pakeitimų.',
      },
      {
        title: 'Atsakomybės apribojimas',
        body: 'Afroglow siekia, kad informacija būtų tiksli, o svetainė veiktų stabiliai, tačiau negalime garantuoti nepertraukiamos prieigos ar to, kad kiekviena detalė visada bus be klaidų. Svetainėje pateikta informacija nepakeičia tiesioginės konsultacijos su salonu ar specialistu.',
      },
    ],
  },
}

export const metadata = pageMetadata({
  title: 'Terms of Service',
  description: 'The terms for booking appointments and using the AfroGlow Studio website and services in Vilnius.',
  path: '/terms',
})

export default function TermsPage() {
  return <LegalContentPage icon="terms" copy={copy} />
}
