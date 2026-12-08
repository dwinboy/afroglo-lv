/**
 * Search landing pages for the styles AfroGlow specialises in.
 *
 * Each style has an English page (/hairstyles/<slug>) and a Lithuanian page
 * (/lt/sukuosenos/<slug>), linked as hreflang alternates. The copy targets the
 * phrases people actually search ("dreadlocks Vilnius", "dredai Vilniuje",
 * "afro kasytės"…) and deliberately states no prices or exact durations:
 * those come live from the admin-managed services (see `serviceMatch`), so a
 * price change in admin never leaves a page out of date.
 */

import { HUB_PATHS, nav, type HairstyleKey } from './hairstyle-nav'

export type Lang = 'en' | 'lt'

export type HairstyleCopy = {
  slug: string
  /** Short label for cards, breadcrumbs and links. */
  name: string
  /** Full <title>, brand included (kept near 60 characters). */
  metaTitle: string
  /** Search snippet, ~155 characters. */
  metaDescription: string
  kicker: string
  h1: string
  /** One-line teaser for cards on the hub page. */
  card: string
  intro: string[]
  highlights: string[]
  sections: { heading: string; body: string[] }[]
  faqs: { q: string; a: string }[]
}

export type Hairstyle = {
  key: HairstyleKey
  /** Lower-case fragments matched against live service names. */
  serviceMatch: string[]
  /** Used when none of the matched services has a photo. */
  fallbackImage: string
  related: HairstyleKey[]
  en: HairstyleCopy
  lt: HairstyleCopy
}

export const HAIRSTYLES: Hairstyle[] = [
  /* ── Dreadlocks ─────────────────────────────────────────── */
  {
    key: 'dreadlocks',
    serviceMatch: ['dreadlock', 'locs'],
    fallbackImage: '/images/studio/interior.jpg',
    related: ['box-braids', 'cornrows', 'afro-barber'],
    en: {
      ...nav('dreadlocks', 'en'),
      metaTitle: 'Dreadlocks in Vilnius — Loc Installation & Retwist | AfroGlow Studio',
      metaDescription:
        'Professional dreadlocks in Vilnius: new loc installs, retwists and maintenance for Afro and textured hair at AfroGlow Studio, Kalvarijų g. 88. Book online.',
      kicker: 'Locs · Vilnius',
      h1: 'Dreadlocks in Vilnius',
      card: 'New loc installs, retwists and maintenance for healthy, neat locs.',
      intro: [
        'Whether you are starting your loc journey or keeping mature locs fresh, AfroGlow Studio is a Vilnius salon that works with Afro and textured hair every day. We install neat, even dreadlocks and keep them healthy with regular retwists.',
        'Every appointment starts with a short consultation about your hair type, the loc size and parting you want, and how you wear your locs day to day — so the result suits your hair, not just a photo.',
      ],
      highlights: [
        'New loc installs with clean, even parting',
        'Retwists that tidy new growth and refresh your parts',
        'Loc sizes from micro to chunky, planned with you',
        'Aftercare advice so your locs mature evenly',
      ],
      sections: [
        {
          heading: 'Starting your locs',
          body: [
            'Your stylist sections the hair into the parting pattern you choose, then forms each loc with the method that suits your texture and length. A full-head install is a long appointment, so plan for most of a day.',
            'In the first few months locs can loosen and frizz as they settle. That is normal — regular maintenance keeps them neat while they lock.',
          ],
        },
        {
          heading: 'Retwists & maintenance',
          body: [
            'Most clients book a retwist every 4–6 weeks. We tighten the new growth at the root, clean up the parts and finish with a style if you want one.',
            'Between visits, wash with a residue-free shampoo, dry your locs thoroughly and sleep with a satin scarf or bonnet to reduce lint and frizz.',
          ],
        },
      ],
      faqs: [
        {
          q: 'How long does a dreadlocks install take?',
          a: 'It depends on your hair length, density and loc size, but a full head usually takes most of a day. We confirm the timing at your consultation.',
        },
        {
          q: 'Can I get dreadlocks with short hair?',
          a: 'Usually, yes — a few centimetres of hair is often enough to start locs. Your stylist will check your length and recommend the best starting method.',
        },
        {
          q: 'How often should I retwist my locs?',
          a: 'Every 4–6 weeks suits most people. Retwisting too often can stress the roots, so we will suggest a rhythm that fits your hair.',
        },
        {
          q: 'Do you work on locs that were started elsewhere?',
          a: 'Yes. We regularly retwist and repair locs started at other salons or at home.',
        },
      ],
    },
    lt: {
      ...nav('dreadlocks', 'lt'),
      metaTitle: 'Dredai Vilniuje — dredų pynimas ir priežiūra | AfroGlow Studio',
      metaDescription:
        'Profesionalus dredų pynimas Vilniuje: nauji dredai, šaknų atnaujinimas (retwist) ir priežiūra afro bei garbanotiems plaukams. AfroGlow Studio, Kalvarijų g. 88.',
      kicker: 'Dredai · Vilnius',
      h1: 'Dredai Vilniuje',
      card: 'Nauji dredai, šaknų atnaujinimas ir priežiūra tvarkingiems, sveikiems dredams.',
      intro: [
        'Nesvarbu, ar tik pradedate savo dredų kelionę, ar norite, kad jau suaugę dredai atrodytų tvarkingai, AfroGlow Studio – Vilniaus salonas, kasdien dirbantis su afro ir garbanotais plaukais. Pinome tvarkingus, tolygius dredus ir padedame juos išlaikyti sveikus reguliariai atnaujindami šaknis.',
        'Kiekvienas vizitas prasideda trumpa konsultacija apie jūsų plaukų tipą, norimą dredų dydį ir sklastymą bei tai, kaip juos nešiojate kasdien – kad rezultatas tiktų būtent jūsų plaukams.',
      ],
      highlights: [
        'Nauji dredai su tvarkingu, tolygiu sklastymu',
        'Šaknų atnaujinimas (retwist) ataugusiems plaukams',
        'Įvairaus dydžio dredai – nuo plonų iki storų',
        'Patarimai, kaip prižiūrėti dredus namuose',
      ],
      sections: [
        {
          heading: 'Dredų pynimas',
          body: [
            'Stilistas padalija plaukus pagal jūsų pasirinktą sklastymo raštą ir suformuoja kiekvieną dredą jūsų plaukų tekstūrai tinkamu būdu. Pilnos galvos dredų pynimas trunka ilgai, todėl skirkite tam didžiąją dienos dalį.',
            'Pirmaisiais mėnesiais dredai gali šiek tiek išsileisti ir pasišiaušti – tai normalu. Reguliari priežiūra padeda jiems išlikti tvarkingiems, kol jie susiformuoja.',
          ],
        },
        {
          heading: 'Šaknų atnaujinimas ir priežiūra',
          body: [
            'Dauguma klientų šaknis atnaujina kas 4–6 savaites. Sutvarkome ataugusius plaukus prie šaknų, paryškiname sklastymą ir, jei norite, sušukuojame.',
            'Tarp vizitų plaukite dredus šampūnu, kuris nepalieka nuosėdų, gerai juos išdžiovinkite ir miegokite su satino skarele ar kepurėle – taip dredai mažiau pūkuosis.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Kiek laiko trunka dredų pynimas?',
          a: 'Tai priklauso nuo plaukų ilgio, tankumo ir dredų dydžio, tačiau pilna galva paprastai užtrunka didžiąją dienos dalį. Tikslų laiką aptariame konsultacijos metu.',
        },
        {
          q: 'Ar galima pinti dredus trumpiems plaukams?',
          a: 'Dažniausiai taip – dredams pradėti dažnai pakanka kelių centimetrų plaukų. Stilistas įvertins jūsų plaukų ilgį ir pasiūlys tinkamiausią būdą.',
        },
        {
          q: 'Kaip dažnai reikia atnaujinti dredų šaknis?',
          a: 'Daugumai žmonių tinka kas 4–6 savaites. Per dažnas atnaujinimas gali apkrauti šaknis, todėl pasiūlysime jūsų plaukams tinkamą ritmą.',
        },
        {
          q: 'Ar prižiūrite kitur pintus dredus?',
          a: 'Taip. Dažnai atnaujiname ir taisome dredus, pradėtus kituose salonuose ar namuose.',
        },
      ],
    },
  },

  /* ── Box braids ─────────────────────────────────────────── */
  {
    key: 'box-braids',
    serviceMatch: ['box braid'],
    fallbackImage: '/images/studio/interior.jpg',
    related: ['knotless-braids', 'cornrows', 'wigs'],
    en: {
      ...nav('box-braids', 'en'),
      metaTitle: 'Box Braids in Vilnius — Afro Braiding Salon | AfroGlow Studio',
      metaDescription:
        'Box braids in Vilnius, from small to jumbo and any length. Neat parts and protective styling for Afro hair at AfroGlow Studio, Kalvarijų g. 88. Book online.',
      kicker: 'Braids · Vilnius',
      h1: 'Box Braids in Vilnius',
      card: 'Classic protective braids in every size, length and colour.',
      intro: [
        'Box braids are the classic protective style: square parts, individual braids and endless ways to wear them. At AfroGlow Studio in Vilnius we braid them neat, even and comfortable — firm enough to last, never so tight that they hurt.',
        'Choose your size, length and colour, and we will plan the parting and the amount of braiding hair with you before we start.',
      ],
      highlights: [
        'Small, medium, large and jumbo sizes',
        'Shoulder to waist length and beyond',
        'Clean square parts and sealed ends',
        'Colours and blends to match your look',
      ],
      sections: [
        {
          heading: 'What to expect',
          body: [
            'Come with clean, detangled and fully dry hair if you can. Box braids are a long appointment — the exact time depends on size and length, and smaller braids take longer.',
            'Tell us if you have a sensitive scalp; we keep the tension gentle around the hairline to protect your edges.',
          ],
        },
        {
          heading: 'Making them last',
          body: [
            'Box braids usually last 4–8 weeks. Keep your scalp clean, moisturise lightly and wrap your hair in a satin scarf or bonnet at night.',
            'Leaving braids in much longer than eight weeks can cause matting at the roots, so book your takedown or a fresh set in time.',
          ],
        },
      ],
      faqs: [
        {
          q: 'How long do box braids last?',
          a: 'Typically 4–8 weeks, depending on the size, your hair growth and how you care for them.',
        },
        {
          q: 'Do I need to bring braiding hair?',
          a: 'Tell us the length and colour you want when you book, and we will confirm whether to bring your own hair or use ours.',
        },
        {
          q: 'Will box braids damage my hair?',
          a: 'Braids done with gentle tension and removed on time are a protective style. We avoid pulling at the hairline and recommend breaks between sets.',
        },
        {
          q: 'How long does the appointment take?',
          a: 'Box braids usually take several hours. Smaller and longer braids take more time; we will give you an estimate when you book.',
        },
      ],
    },
    lt: {
      ...nav('box-braids', 'lt'),
      metaTitle: 'Afro kasytės Vilniuje — box braids pynimas | AfroGlow Studio',
      metaDescription:
        'Afro kasytės (box braids) Vilniuje: mažos ir didelės, bet kokio ilgio. Tvarkingas sklastymas ir apsauginės šukuosenos afro plaukams. AfroGlow Studio, Kalvarijų g. 88.',
      kicker: 'Kasytės · Vilnius',
      h1: 'Afro kasytės (box braids) Vilniuje',
      card: 'Klasikinės apsauginės kasytės – bet kokio dydžio, ilgio ir spalvos.',
      intro: [
        'Box braids – klasikinė apsauginė šukuosena: kvadratinis sklastymas, atskiros kasytės ir begalė būdų jas nešioti. AfroGlow Studio Vilniuje jas supinsime tvarkingai, tolygiai ir patogiai – pakankamai tvirtai, kad ilgai laikytųsi, bet niekada taip, kad skaudėtų.',
        'Pasirinkite kasyčių dydį, ilgį ir spalvą – prieš pradėdami kartu suplanuosime sklastymą ir reikalingą plaukų kiekį.',
      ],
      highlights: [
        'Mažos, vidutinės, didelės ir „jumbo“ kasytės',
        'Nuo pečių iki juosmens ir ilgesnės',
        'Tvarkingas kvadratinis sklastymas ir užbaigti galiukai',
        'Spalvos ir jų deriniai pagal jūsų stilių',
      ],
      sections: [
        {
          heading: 'Ko tikėtis',
          body: [
            'Jei galite, atvykite švariais, iššukuotais ir visiškai sausais plaukais. Kasyčių pynimas užtrunka ilgai – tikslus laikas priklauso nuo dydžio ir ilgio, o mažesnės kasytės pinamos ilgiau.',
            'Pasakykite, jei jūsų galvos oda jautri – prie plaukų linijos pinsime švelniau, kad apsaugotume plaukų kraštus.',
          ],
        },
        {
          heading: 'Kaip ilgiau išlaikyti',
          body: [
            'Afro kasytės paprastai laikosi 4–8 savaites. Palaikykite galvos odą švarią, lengvai drėkinkite plaukus, o naktį juos apvyniokite satino skarele ar kepurėle.',
            'Nešiojant kasytes gerokai ilgiau nei aštuonias savaites, prie šaknų plaukai gali susivelti, todėl laiku užsiregistruokite išpynimui ar naujoms kasytėms.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Kiek laiko laikosi afro kasytės?',
          a: 'Paprastai 4–8 savaites – priklauso nuo kasyčių dydžio, plaukų augimo ir priežiūros.',
        },
        {
          q: 'Ar reikia atsinešti plaukų kasytėms?',
          a: 'Rezervuodami nurodykite norimą ilgį ir spalvą – patvirtinsime, ar atsinešti savo plaukus, ar naudosime mūsų.',
        },
        {
          q: 'Ar kasytės kenkia plaukams?',
          a: 'Švelniai supintos ir laiku išpintos kasytės yra apsauginė šukuosena. Netempiame plaukų linijos ir rekomenduojame daryti pertraukas tarp pynimų.',
        },
        {
          q: 'Kiek trunka vizitas?',
          a: 'Afro kasyčių pynimas paprastai trunka kelias valandas. Mažesnės ir ilgesnės kasytės užtrunka ilgiau – rezervuojant pasakysime apytikslį laiką.',
        },
      ],
    },
  },

  /* ── Knotless braids ────────────────────────────────────── */
  {
    key: 'knotless-braids',
    serviceMatch: ['knotless'],
    fallbackImage: '/images/studio/interior.jpg',
    related: ['box-braids', 'cornrows', 'wigs'],
    en: {
      ...nav('knotless-braids', 'en'),
      metaTitle: 'Knotless Braids in Vilnius — Lightweight & Natural | AfroGlow Studio',
      metaDescription:
        'Knotless braids in Vilnius: lightweight, flat at the root and gentle on your scalp. Any size and length at AfroGlow Studio, Kalvarijų g. 88. Book online.',
      kicker: 'Braids · Vilnius',
      h1: 'Knotless Braids in Vilnius',
      card: 'Lightweight braids with no knot at the root — gentle on your scalp.',
      intro: [
        'Knotless braids start with your own hair at the root and add extensions gradually, so there is no knot. The result is flatter, lighter and more natural-looking — and much easier on your scalp from day one.',
        'They are our go-to recommendation if you have a tender scalp or fine edges, or simply want braids you can put up in a ponytail straight away.',
      ],
      highlights: [
        'No bulky knot at the root',
        'Less tension on the scalp and edges',
        'Lightweight, flexible and easy to style',
        'Small to large sizes, any length',
      ],
      sections: [
        {
          heading: 'Knotless vs box braids',
          body: [
            'Both are individual braids with square parts. The difference is at the root: box braids begin with a small knot that anchors the extension, while knotless braids feed the extension in bit by bit.',
            'Knotless braids take a little longer to install, but they are lighter, lie flatter and feel comfortable sooner.',
          ],
        },
        {
          heading: 'Caring for knotless braids',
          body: [
            'Expect them to last around 4–8 weeks. Cleanse your scalp gently, keep your edges moisturised and sleep with a satin scarf or bonnet.',
            'Because the root is your own hair, new growth shows sooner — a neat takedown on time keeps your natural hair healthy.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Are knotless braids better for my hair?',
          a: 'They put less tension on the scalp, which makes them a gentler choice, especially around the hairline. Any braid style is protective when it is installed and removed carefully.',
        },
        {
          q: 'How long do knotless braids take?',
          a: 'Usually longer than box braids of the same size, because the extensions are fed in gradually. We will estimate the time when you book.',
        },
        {
          q: 'How long do knotless braids last?',
          a: 'Around 4–8 weeks for most people, depending on size and care.',
        },
        {
          q: 'Can I wear them up straight away?',
          a: 'Yes — with no knot at the root, knotless braids can usually go into a ponytail or bun from the first day.',
        },
      ],
    },
    lt: {
      ...nav('knotless-braids', 'lt'),
      metaTitle: 'Knotless kasytės Vilniuje — kasytės be mazgų | AfroGlow Studio',
      metaDescription:
        'Knotless kasytės Vilniuje: lengvos, prigludusios prie šaknų ir švelnios galvos odai. Bet koks dydis ir ilgis. AfroGlow Studio, Kalvarijų g. 88. Rezervuokite internetu.',
      kicker: 'Kasytės · Vilnius',
      h1: 'Knotless kasytės Vilniuje',
      card: 'Lengvos kasytės be mazgo prie šaknų – švelnios galvos odai.',
      intro: [
        'Knotless kasytės pradedamos pinti iš jūsų pačių plaukų, o papildomi plaukai įpinami palaipsniui – todėl prie šaknų nėra mazgo. Rezultatas – plokštesnės, lengvesnės ir natūraliau atrodančios kasytės, nuo pirmos dienos daug švelnesnės galvos odai.',
        'Jas rekomenduojame, jei jūsų galvos oda jautri, plaukų kraštai ploni arba norite kasyčių, kurias iškart galima susirišti į uodegą.',
      ],
      highlights: [
        'Jokio didelio mazgo prie šaknų',
        'Mažesnė įtampa galvos odai ir plaukų kraštams',
        'Lengvos, lanksčios ir lengvai šukuojamos',
        'Nuo mažų iki didelių, bet kokio ilgio',
      ],
      sections: [
        {
          heading: 'Knotless ar box braids?',
          body: [
            'Abi šukuosenos – tai atskiros kasytės su kvadratiniu sklastymu. Skirtumas – prie šaknų: box braids pradedamos nedideliu mazgu, kuris pritvirtina papildomus plaukus, o knotless kasytėse jie įpinami palaipsniui.',
            'Knotless kasytės pinamos šiek tiek ilgiau, tačiau jos lengvesnės, geriau prigula ir greičiau tampa patogios.',
          ],
        },
        {
          heading: 'Kaip prižiūrėti knotless kasytes',
          body: [
            'Jos paprastai laikosi apie 4–8 savaites. Švelniai valykite galvos odą, drėkinkite plaukų kraštus ir miegokite su satino skarele ar kepurėle.',
            'Kadangi prie šaknų – jūsų pačių plaukai, ataugę plaukai matomi greičiau. Laiku išpintos kasytės padeda išlaikyti sveikus natūralius plaukus.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Ar knotless kasytės geresnės plaukams?',
          a: 'Jos mažiau tempia galvos odą, todėl yra švelnesnis pasirinkimas, ypač prie plaukų linijos. Bet kurios kasytės yra apsauginė šukuosena, jei supinamos ir išpinamos atsargiai.',
        },
        {
          q: 'Kiek laiko pinamos knotless kasytės?',
          a: 'Paprastai ilgiau nei tokio paties dydžio box braids, nes papildomi plaukai įpinami palaipsniui. Rezervuojant pasakysime apytikslį laiką.',
        },
        {
          q: 'Kiek laiko laikosi knotless kasytės?',
          a: 'Daugumai – apie 4–8 savaites, priklausomai nuo dydžio ir priežiūros.',
        },
        {
          q: 'Ar galima jas iškart susirišti?',
          a: 'Taip – kadangi prie šaknų nėra mazgo, knotless kasytes dažniausiai galima susirišti į uodegą ar kuodą jau pirmą dieną.',
        },
      ],
    },
  },

  /* ── Cornrows & stitch braids ───────────────────────────── */
  {
    key: 'cornrows',
    serviceMatch: ['cornrow', 'stitch', 'stich'],
    fallbackImage: '/images/studio/interior.jpg',
    related: ['box-braids', 'kids', 'afro-barber'],
    en: {
      ...nav('cornrows', 'en'),
      metaTitle: 'Cornrows & Stitch Braids in Vilnius | AfroGlow Studio',
      metaDescription:
        'Cornrows and stitch braids in Vilnius for women, men and kids: straight-backs, designs and feed-ins with crisp parts. AfroGlow Studio, Kalvarijų g. 88. Book online.',
      kicker: 'Braids · Vilnius',
      h1: 'Cornrows & Stitch Braids in Vilnius',
      card: 'Straight-backs, stitch braids and custom designs for everyone.',
      intro: [
        'Cornrows are braided flat to the scalp in clean lines — from simple straight-backs to curves and custom designs. Stitch braids take the look further with sharp, evenly spaced “stitches” that make every line stand out.',
        'They suit everyone: women, men and kids. Wear them on their own as a low-maintenance style, or as a neat base under a wig.',
      ],
      highlights: [
        'Straight-backs, curves and custom designs',
        'Stitch braids with crisp, even lines',
        'Feed-in braids for extra length and fullness',
        'Styles for women, men and kids',
      ],
      sections: [
        {
          heading: 'Choosing your style',
          body: [
            'Bring a photo or describe the look you want. We will talk through the number of rows, the pattern and whether to add braiding hair for length.',
            'Simple straight-back cornrows are quick; detailed designs, stitch braids and long feed-ins take longer.',
          ],
        },
        {
          heading: 'Aftercare',
          body: [
            'Cornrows usually last 1–3 weeks, longer with extensions. Keep your scalp clean, use a light oil or leave-in, and sleep with a satin scarf or durag to keep the lines neat.',
          ],
        },
      ],
      faqs: [
        {
          q: 'What is the difference between cornrows and stitch braids?',
          a: 'Stitch braids are a type of cornrow. The stylist uses a technique that creates visible, evenly spaced horizontal “stitches” along each braid for a sharper, more graphic look.',
        },
        {
          q: 'How long do cornrows last?',
          a: 'Usually 1–3 weeks on natural hair, and often longer with braiding hair added.',
        },
        {
          q: 'Do you braid cornrows for men and kids?',
          a: 'Yes. Cornrows are one of our most popular styles for men and children.',
        },
        {
          q: 'Is my hair long enough for cornrows?',
          a: 'Cornrows need enough length for the braid to grip — around 5 cm is a good guide. We will check at your appointment.',
        },
      ],
    },
    lt: {
      ...nav('cornrows', 'lt'),
      metaTitle: 'Cornrows ir stitch kasytės Vilniuje | AfroGlow Studio',
      metaDescription:
        'Cornrows (prigludusios kasytės) ir stitch kasytės Vilniuje moterims, vyrams ir vaikams: tiesios linijos, raštai ir feed-in. AfroGlow Studio, Kalvarijų g. 88.',
      kicker: 'Kasytės · Vilnius',
      h1: 'Cornrows ir stitch kasytės Vilniuje',
      card: 'Tiesios linijos, stitch kasytės ir individualūs raštai visiems.',
      intro: [
        'Cornrows – tai prie galvos odos prigludusios kasytės, pinamos tvarkingomis linijomis: nuo paprastų tiesių iki lenktų ir individualių raštų. Stitch kasytės dar ryškesnės – aiškūs, tolygiai išdėstyti „dygsniai“ išryškina kiekvieną liniją.',
        'Jos tinka visiems – moterims, vyrams ir vaikams. Nešiokite jas kaip patogią, mažai priežiūros reikalaujančią šukuoseną arba kaip tvarkingą pagrindą perukui.',
      ],
      highlights: [
        'Tiesios linijos, lenkti ir individualūs raštai',
        'Stitch kasytės su aiškiomis, tolygiomis linijomis',
        'Feed-in kasytės ilgiui ir apimčiai',
        'Šukuosenos moterims, vyrams ir vaikams',
      ],
      sections: [
        {
          heading: 'Kaip išsirinkti šukuoseną',
          body: [
            'Atsineškite nuotrauką arba apibūdinkite norimą stilių. Aptarsime eilių skaičių, raštą ir ar įpinti papildomų plaukų ilgiui.',
            'Paprastos tiesios cornrows supinamos greitai, o detalūs raštai, stitch kasytės ir ilgos feed-in kasytės užtrunka ilgiau.',
          ],
        },
        {
          heading: 'Priežiūra',
          body: [
            'Cornrows paprastai laikosi 1–3 savaites, su papildomais plaukais – ilgiau. Palaikykite galvos odą švarią, naudokite lengvą aliejų ar nenuplaunamą priemonę ir miegokite su satino skarele ar durag, kad linijos išliktų tvarkingos.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Kuo skiriasi cornrows ir stitch kasytės?',
          a: 'Stitch kasytės – tai cornrows rūšis. Stilistas pina taip, kad išilgai kiekvienos kasytės matytųsi tolygūs skersiniai „dygsniai“ – šukuosena atrodo ryškesnė ir grafiškesnė.',
        },
        {
          q: 'Kiek laiko laikosi cornrows?',
          a: 'Ant natūralių plaukų paprastai 1–3 savaites, su papildomais plaukais dažnai ilgiau.',
        },
        {
          q: 'Ar pinate cornrows vyrams ir vaikams?',
          a: 'Taip. Cornrows – viena populiariausių mūsų šukuosenų vyrams ir vaikams.',
        },
        {
          q: 'Ar mano plaukai pakankamai ilgi?',
          a: 'Kad kasytė laikytųsi, reikia šiek tiek ilgio – orientyras yra apie 5 cm. Vizito metu tai patikrinsime.',
        },
      ],
    },
  },

  /* ── Afro barber ────────────────────────────────────────── */
  {
    key: 'afro-barber',
    serviceMatch: ['fade', 'taper', 'beard', 'classic haircut', 'men hair'],
    fallbackImage: '/images/haircuts/beard-fade.jpg',
    related: ['cornrows', 'dreadlocks', 'kids'],
    en: {
      ...nav('afro-barber', 'en'),
      metaTitle: 'Afro Barber in Vilnius — Skin Fades, Tapers & Beards | AfroGlow Studio',
      metaDescription:
        'Barber in Vilnius for Afro and textured hair: skin fades, tapers, sharp line-ups and beard trims. AfroGlow Studio, Kalvarijų g. 88. Book your cut online.',
      kicker: 'Barbering · Vilnius',
      h1: 'Afro Barber in Vilnius',
      card: 'Skin fades, tapers, line-ups and beard trims for Afro hair.',
      intro: [
        'Finding a barber who really knows Afro and textured hair is not always easy in Vilnius. At AfroGlow Studio it is everyday work: smooth skin fades, clean tapers, crisp line-ups and beards shaped to suit your face.',
        'Tell us how you wear your hair and how often you get it cut, and we will tailor the blend and the shape so it still looks good two weeks later.',
      ],
      highlights: [
        'Skin, low, mid and high fades',
        'Tapers and classic scissor cuts',
        'Sharp line-ups and hair designs',
        'Beard trims and shaping',
      ],
      sections: [
        {
          heading: 'Cuts for Afro & textured hair',
          body: [
            'Coily and curly hair behaves differently under the clippers. Our barbers work with your curl pattern and density to get a seamless blend and a shape that grows out evenly.',
            'Want length on top, like a high-top or twists? We fade the sides to match.',
          ],
        },
        {
          heading: 'Keeping it fresh',
          body: [
            'Fades look sharpest when refreshed every 2–3 weeks. Line-ups and beard trims can be booked on their own between full cuts.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Do you cut Afro and curly hair?',
          a: 'Yes — Afro, coily and curly hair is our speciality, and we cut straight and wavy hair too.',
        },
        {
          q: 'How long does a fade take?',
          a: 'A fade usually takes under an hour; a haircut with a beard trim takes longer. You will see the exact duration of each service when you book.',
        },
        {
          q: 'Can I book just a beard trim?',
          a: 'Yes, beard trim and shaping is a separate service you can book on its own.',
        },
        {
          q: 'Do you cut kids’ hair too?',
          a: 'Yes — we offer kids’ haircuts in a relaxed, friendly setting.',
        },
      ],
    },
    lt: {
      ...nav('afro-barber', 'lt'),
      metaTitle: 'Barberis Vilniuje — fade kirpimai ir barzdos formavimas | AfroGlow Studio',
      metaDescription:
        'Barberis Vilniuje afro ir garbanotiems plaukams: skin fade, taper kirpimai, aiškios linijos ir barzdos formavimas. AfroGlow Studio, Kalvarijų g. 88.',
      kicker: 'Barberis · Vilnius',
      h1: 'Barberis Vilniuje afro plaukams',
      card: 'Skin fade, taper kirpimai, linijos ir barzdos formavimas afro plaukams.',
      intro: [
        'Vilniuje ne visada lengva rasti barberį, kuris tikrai išmano afro ir garbanotus plaukus. AfroGlow Studio tai – kasdienis darbas: sklandūs skin fade, tvarkingi taper kirpimai, aiškios linijos ir veido formai pritaikyta barzda.',
        'Papasakokite, kaip nešiojate plaukus ir kaip dažnai kerpatės – perėjimą ir formą pritaikysime taip, kad atrodytų gerai ir po dviejų savaičių.',
      ],
      highlights: [
        'Skin, low, mid ir high fade kirpimai',
        'Taper ir klasikiniai kirpimai žirklėmis',
        'Aiškios linijos ir raštai plaukuose',
        'Barzdos kirpimas ir formavimas',
      ],
      sections: [
        {
          heading: 'Kirpimai afro ir garbanotiems plaukams',
          body: [
            'Garbanoti plaukai kerpant mašinėle elgiasi kitaip. Mūsų barberiai atsižvelgia į jūsų garbanų tipą ir plaukų tankumą, kad perėjimas būtų sklandus, o forma ataugtų tolygiai.',
            'Norite ilgesnių plaukų viršuje, pavyzdžiui, high-top ar twists? Šonus nukirpsime taip, kad derėtų.',
          ],
        },
        {
          heading: 'Kaip išlaikyti šviežią kirpimą',
          body: [
            'Fade kirpimas atrodo geriausiai, kai atnaujinamas kas 2–3 savaites. Linijas ir barzdą tarp pilnų kirpimų galima sutvarkyti atskirai.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Ar kerpate afro ir garbanotus plaukus?',
          a: 'Taip – afro ir garbanoti plaukai yra mūsų specializacija, tačiau kerpame ir tiesius bei banguotus plaukus.',
        },
        {
          q: 'Kiek trunka fade kirpimas?',
          a: 'Fade kirpimas paprastai trunka iki valandos, kirpimas su barzda – ilgiau. Tikslią kiekvienos paslaugos trukmę matysite rezervuodami.',
        },
        {
          q: 'Ar galima užsiregistruoti tik barzdos kirpimui?',
          a: 'Taip, barzdos kirpimas ir formavimas – atskira paslauga.',
        },
        {
          q: 'Ar kerpate vaikus?',
          a: 'Taip – siūlome vaikų kirpimus jaukioje, draugiškoje aplinkoje.',
        },
      ],
    },
  },

  /* ── Wigs ───────────────────────────────────────────────── */
  {
    key: 'wigs',
    serviceMatch: ['wig'],
    fallbackImage: '/images/studio/interior.jpg',
    related: ['natural-hair', 'knotless-braids', 'box-braids'],
    en: {
      ...nav('wigs', 'en'),
      metaTitle: 'Wig Installation in Vilnius — Natural Lace Finish | AfroGlow Studio',
      metaDescription:
        'Wig installation in Vilnius: lace front and closure wigs fitted for a natural hairline, plus wig revamps. AfroGlow Studio, Kalvarijų g. 88. Book online.',
      kicker: 'Wigs · Vilnius',
      h1: 'Wig Installation in Vilnius',
      card: 'Lace front and closure installs with a natural hairline, plus revamps.',
      intro: [
        'A great wig is all in the install. We prepare your natural hair, fit the unit to your head and blend the lace so the hairline looks like it grows from your scalp.',
        'Already have a wig that has seen better days? Our wig revamp brings it back to life with a wash, restyle and refresh.',
      ],
      highlights: [
        'Lace front and closure wig installs',
        'Natural-looking hairline and parting',
        'Braided base to protect your own hair',
        'Wig revamps: wash, restyle and refresh',
      ],
      sections: [
        {
          heading: 'How the install works',
          body: [
            'We start by braiding your natural hair flat under a wig cap, then fit and secure the wig, customise the lace and style it the way you want.',
            'Bring your wig to the appointment, and let us know in advance if it needs extra customising so we can plan the time.',
          ],
        },
        {
          heading: 'Wig care',
          body: [
            'Keep the lace clean, sleep with your edges wrapped in satin and avoid heavy products near the hairline. A revamp every few weeks keeps the unit looking new.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Do I need to bring my own wig?',
          a: 'Yes, please bring the wig you want installed. If you are unsure which wig to buy, ask us when you book.',
        },
        {
          q: 'Will a wig damage my natural hair?',
          a: 'Not when it is installed and removed properly. We braid your hair underneath to protect it and avoid stressing your edges.',
        },
        {
          q: 'What is a wig revamp?',
          a: 'A revamp refreshes a used wig: washing, conditioning, restyling and tidying the lace so it looks close to new again.',
        },
        {
          q: 'How long does a wig install last?',
          a: 'It depends on the install method and how you care for it — we will explain what to expect for your wig at the appointment.',
        },
      ],
    },
    lt: {
      ...nav('wigs', 'lt'),
      metaTitle: 'Perukų uždėjimas Vilniuje — natūrali plaukų linija | AfroGlow Studio',
      metaDescription:
        'Perukų uždėjimas Vilniuje: lace front ir closure perukai su natūralia plaukų linija bei perukų atnaujinimas. AfroGlow Studio, Kalvarijų g. 88. Rezervuokite internetu.',
      kicker: 'Perukai · Vilnius',
      h1: 'Perukų uždėjimas Vilniuje',
      card: 'Lace front ir closure perukų uždėjimas su natūralia linija bei atnaujinimas.',
      intro: [
        'Gerai atrodantis perukas prasideda nuo tinkamo uždėjimo. Paruošiame jūsų natūralius plaukus, pritaikome peruką prie galvos ir sulyginame lace, kad plaukų linija atrodytų tarsi auganti iš galvos odos.',
        'Turite peruką, kuris prarado išvaizdą? Peruko atnaujinimo paslauga jį atgaivins: išplausime, iš naujo sušukuosime ir atnaujinsime.',
      ],
      highlights: [
        'Lace front ir closure perukų uždėjimas',
        'Natūraliai atrodanti plaukų linija ir sklastymas',
        'Supintas pagrindas, saugantis jūsų plaukus',
        'Perukų atnaujinimas: plovimas, šukuosena, gaivinimas',
      ],
      sections: [
        {
          heading: 'Kaip vyksta uždėjimas',
          body: [
            'Pirmiausia jūsų natūralius plaukus prigludusiai supiname po peruko kepuraite, tada pritaikome ir pritvirtiname peruką, pritaikome lace ir sušukuojame taip, kaip norite.',
            'Atsineškite savo peruką ir iš anksto praneškite, jei jį reikia papildomai pritaikyti – taip galėsime suplanuoti laiką.',
          ],
        },
        {
          heading: 'Peruko priežiūra',
          body: [
            'Palaikykite lace švarų, naktį plaukų kraštus apvyniokite satinu ir venkite sunkių priemonių prie plaukų linijos. Atnaujinimas kas kelias savaites padeda perukui atrodyti kaip naujam.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Ar reikia atsinešti savo peruką?',
          a: 'Taip, atsineškite peruką, kurį norite uždėti. Jei nežinote, kokį peruką pirkti, paklauskite rezervuodami.',
        },
        {
          q: 'Ar perukas kenkia natūraliems plaukams?',
          a: 'Ne, jei jis tinkamai uždedamas ir nuimamas. Po peruku plaukus supiname, kad juos apsaugotume ir netemptume plaukų kraštų.',
        },
        {
          q: 'Kas yra peruko atnaujinimas?',
          a: 'Tai naudoto peruko atgaivinimas: plovimas, kondicionavimas, nauja šukuosena ir lace sutvarkymas, kad perukas vėl atrodytų beveik kaip naujas.',
        },
        {
          q: 'Kiek laiko laikosi uždėtas perukas?',
          a: 'Tai priklauso nuo tvirtinimo būdo ir priežiūros – vizito metu paaiškinsime, ko tikėtis būtent su jūsų peruku.',
        },
      ],
    },
  },

  /* ── Natural hair, colour & treatments ──────────────────── */
  {
    key: 'natural-hair',
    serviceMatch: ['women\'s styling', 'women’s styling', 'color', 'colour', 'balayage', 'highlight', 'conditioning', 'scalp'],
    fallbackImage: '/images/studio/interior.jpg',
    related: ['wigs', 'box-braids', 'dreadlocks'],
    en: {
      ...nav('natural-hair', 'en'),
      metaTitle: 'Afro & Curly Hair Salon in Vilnius — Colour & Care | AfroGlow Studio',
      metaDescription:
        'Afro and curly hair salon in Vilnius: styling, colour, balayage, deep conditioning and scalp treatments for natural hair. AfroGlow Studio, Kalvarijų g. 88.',
      kicker: 'Natural hair · Vilnius',
      h1: 'Afro & Curly Hair Salon in Vilnius',
      card: 'Styling, colour and treatments for Afro and curly hair.',
      intro: [
        'Natural, Afro and curly hair needs a salon that understands moisture, shrinkage and curl patterns. At AfroGlow Studio we style, colour and treat textured hair with care — so it looks great and stays healthy.',
        'From a wash-and-style to a full colour change or a deep conditioning treatment, every service starts with a quick look at your hair and scalp.',
      ],
      highlights: [
        'Styling for natural, Afro, curly and straight hair',
        'Hair colour, highlights and balayage',
        'Deep conditioning for dry, thirsty hair',
        'Scalp treatments for a healthy base',
      ],
      sections: [
        {
          heading: 'Colour on textured hair',
          body: [
            'Curly and coily hair can be more fragile after lightening, so we plan colour carefully and protect your curl pattern. Tell us your goal and your hair history — previous colour, relaxers or heat styling — and we will suggest the safest route.',
          ],
        },
        {
          heading: 'Treatments',
          body: [
            'Deep conditioning restores moisture and softness, especially through the cold Lithuanian winter. Scalp treatments cleanse and soothe, giving your hair a healthy foundation to grow from.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Do you style natural Afro hair?',
          a: 'Yes — natural, Afro and curly hair is our speciality, and we style straight hair too.',
        },
        {
          q: 'Can you colour curly hair without damaging it?',
          a: 'Any lightening carries some risk, but careful planning, the right products and realistic steps keep your curls as healthy as possible. We will be honest about what your hair can take.',
        },
        {
          q: 'How often should I get a deep conditioning treatment?',
          a: 'Every 4–6 weeks suits most textured hair, or more often if your hair feels very dry.',
        },
        {
          q: 'Do you work on relaxed or straightened hair?',
          a: 'Yes. Tell us your hair history when you book so we can plan the right service.',
        },
      ],
    },
    lt: {
      ...nav('natural-hair', 'lt'),
      metaTitle: 'Afro ir garbanotų plaukų salonas Vilniuje | AfroGlow Studio',
      metaDescription:
        'Afro ir garbanotų plaukų salonas Vilniuje: šukuosenos, dažymas, balajažas, giluminis drėkinimas ir galvos odos procedūros. AfroGlow Studio, Kalvarijų g. 88.',
      kicker: 'Natūralūs plaukai · Vilnius',
      h1: 'Afro ir garbanotų plaukų salonas Vilniuje',
      card: 'Šukuosenos, dažymas ir procedūros afro bei garbanotiems plaukams.',
      intro: [
        'Natūraliems, afro ir garbanotiems plaukams reikia salono, kuris supranta drėgmę, susitraukimą ir garbanų tipus. AfroGlow Studio garbanotus plaukus šukuojame, dažome ir prižiūrime atsargiai – kad jie gražiai atrodytų ir išliktų sveiki.',
        'Nuo plovimo ir šukuosenos iki visiško spalvos pakeitimo ar giluminio drėkinimo – kiekviena paslauga prasideda trumpa plaukų ir galvos odos apžiūra.',
      ],
      highlights: [
        'Šukuosenos natūraliems, afro, garbanotiems ir tiesiems plaukams',
        'Plaukų dažymas, sruogelės ir balajažas',
        'Giluminis drėkinimas sausiems plaukams',
        'Galvos odos procedūros sveikam pagrindui',
      ],
      sections: [
        {
          heading: 'Garbanotų plaukų dažymas',
          body: [
            'Garbanoti plaukai po šviesinimo gali tapti trapesni, todėl dažymą planuojame atsargiai ir saugome jūsų garbanas. Papasakokite apie savo tikslą ir plaukų istoriją – ankstesnį dažymą, tiesinimą ar karštį – ir pasiūlysime saugiausią kelią.',
          ],
        },
        {
          heading: 'Procedūros',
          body: [
            'Giluminis drėkinimas grąžina plaukams drėgmę ir minkštumą – ypač šaltą Lietuvos žiemą. Galvos odos procedūros valo ir ramina, suteikdamos plaukams sveiką pagrindą augti.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Ar šukuojate natūralius afro plaukus?',
          a: 'Taip – natūralūs, afro ir garbanoti plaukai yra mūsų specializacija, tačiau dirbame ir su tiesiais plaukais.',
        },
        {
          q: 'Ar galite dažyti garbanotus plaukus jų nepažeisdami?',
          a: 'Bet koks šviesinimas turi tam tikrą riziką, tačiau kruopštus planavimas, tinkamos priemonės ir realistiški žingsniai padeda išlaikyti garbanas kuo sveikesnes. Sąžiningai pasakysime, ką jūsų plaukai gali atlaikyti.',
        },
        {
          q: 'Kaip dažnai rekomenduojamas giluminis drėkinimas?',
          a: 'Daugumai garbanotų plaukų tinka kas 4–6 savaites, o labai sausiems – dažniau.',
        },
        {
          q: 'Ar dirbate su tiesintais plaukais?',
          a: 'Taip. Rezervuodami papasakokite apie savo plaukų istoriją, kad suplanuotume tinkamą paslaugą.',
        },
      ],
    },
  },

  /* ── Kids ───────────────────────────────────────────────── */
  {
    key: 'kids',
    serviceMatch: ['kid'],
    fallbackImage: '/images/haircuts/crisp-lineup.jpeg',
    related: ['cornrows', 'afro-barber', 'box-braids'],
    en: {
      ...nav('kids', 'en'),
      metaTitle: 'Kids’ Haircuts & Braids in Vilnius | AfroGlow Studio',
      metaDescription:
        'Kids’ haircuts, fades and cornrows in Vilnius for boys and girls with Afro, curly or straight hair, in a friendly salon. AfroGlow Studio, Kalvarijų g. 88.',
      kicker: 'Kids · Vilnius',
      h1: 'Kids’ Haircuts & Braids in Vilnius',
      card: 'Gentle haircuts, fades and cornrows for boys and girls.',
      intro: [
        'Finding someone who can cut or braid your child’s Afro or curly hair gently can be a challenge. At AfroGlow Studio we make it easy: patient stylists, a relaxed atmosphere, and cuts and braids that suit little ones.',
        'From a first haircut to fresh fades and neat cornrows for school, we take our time so kids feel comfortable in the chair.',
      ],
      highlights: [
        'Haircuts and fades for boys and girls',
        'Cornrows and simple braided styles',
        'Gentle handling of Afro and curly hair',
        'Patient, friendly stylists',
      ],
      sections: [
        {
          heading: 'Tips for a smooth visit',
          body: [
            'Book a time when your child is usually rested, and bring a favourite toy or tablet for longer styles. For braids, washing and detangling the hair the day before keeps the appointment shorter.',
          ],
        },
      ],
      faqs: [
        {
          q: 'From what age do you cut children’s hair?',
          a: 'We cut children’s hair at any age — just let us know when booking for a very young child, so we can allow a little extra time.',
        },
        {
          q: 'Do you braid children’s hair?',
          a: 'Yes — cornrows and simple braided styles are popular with kids. Longer styles may need a longer appointment.',
        },
        {
          q: 'Can I stay with my child?',
          a: 'Of course. Parents are welcome to stay with their child throughout the appointment.',
        },
      ],
    },
    lt: {
      ...nav('kids', 'lt'),
      metaTitle: 'Vaikų kirpimai ir kasytės Vilniuje | AfroGlow Studio',
      metaDescription:
        'Vaikų kirpimai, fade ir cornrows kasytės Vilniuje berniukams ir mergaitėms su afro, garbanotais ar tiesiais plaukais. AfroGlow Studio, Kalvarijų g. 88.',
      kicker: 'Vaikams · Vilnius',
      h1: 'Vaikų kirpimai ir kasytės Vilniuje',
      card: 'Švelnūs kirpimai, fade ir cornrows berniukams bei mergaitėms.',
      intro: [
        'Rasti žmogų, kuris švelniai nukirptų ar supintų jūsų vaiko afro ar garbanotus plaukus, ne visada lengva. AfroGlow Studio tai paprasta: kantrūs stilistai, jauki atmosfera ir mažiesiems tinkantys kirpimai bei kasytės.',
        'Nuo pirmojo kirpimo iki šviežio fade ar tvarkingų cornrows mokyklai – neskubame, kad vaikai kėdėje jaustųsi patogiai.',
      ],
      highlights: [
        'Kirpimai ir fade berniukams bei mergaitėms',
        'Cornrows ir paprastos kasytės',
        'Švelnus darbas su afro ir garbanotais plaukais',
        'Kantrūs, draugiški stilistai',
      ],
      sections: [
        {
          heading: 'Patarimai sklandžiam vizitui',
          body: [
            'Rinkitės laiką, kai vaikas paprastai būna pailsėjęs, o ilgesnėms šukuosenoms atsineškite mėgstamą žaislą ar planšetę. Jei plaukus išplausite ir iššukuosite dieną prieš kasytes, vizitas bus trumpesnis.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Nuo kokio amžiaus kerpate vaikus?',
          a: 'Kerpame įvairaus amžiaus vaikus – rezervuodami tik praneškite, jei vaikas labai mažas, kad skirtume šiek tiek daugiau laiko.',
        },
        {
          q: 'Ar pinate vaikams kasytes?',
          a: 'Taip – cornrows ir paprastos kasytės vaikams labai populiarios. Ilgesnėms šukuosenoms gali prireikti ilgesnio vizito.',
        },
        {
          q: 'Ar galiu likti su vaiku?',
          a: 'Žinoma. Tėvai kviečiami likti su vaiku viso vizito metu.',
        },
      ],
    },
  },
]

/* ── Hub pages ─────────────────────────────────────────────── */

export const HUB: Record<Lang, { path: string; metaTitle: string; metaDescription: string; kicker: string; h1: string; intro: string }> = {
  en: {
    path: HUB_PATHS.en,
    metaTitle: 'Afro Hairstyles in Vilnius — Braids, Locs & Fades | AfroGlow Studio',
    metaDescription:
      'Afro hairstyles at AfroGlow Studio in Vilnius: dreadlocks, box and knotless braids, cornrows, wig installs, fades and natural hair care. Book online.',
    kicker: 'Hairstyles',
    h1: 'Afro Hairstyles in Vilnius',
    intro:
      'AfroGlow Studio is an Afro hair and barbering salon at Kalvarijų g. 88, Vilnius. Explore the styles we specialise in — each page explains what to expect, how long the style lasts and our current prices.',
  },
  lt: {
    path: HUB_PATHS.lt,
    metaTitle: 'Afro šukuosenos Vilniuje — kasytės, dredai ir kirpimai | AfroGlow Studio',
    metaDescription:
      'Afro šukuosenos AfroGlow Studio Vilniuje: dredai, afro ir knotless kasytės, cornrows, perukų uždėjimas, fade kirpimai ir garbanotų plaukų priežiūra.',
    kicker: 'Šukuosenos',
    h1: 'Afro šukuosenos Vilniuje',
    intro:
      'AfroGlow Studio – afro plaukų ir barberių salonas Kalvarijų g. 88, Vilniuje. Susipažinkite su šukuosenomis, kurių esame specialistai: kiekviename puslapyje rasite, ko tikėtis, kiek laiko laikosi šukuosena, ir dabartines kainas.',
  },
}

/* ── Helpers ───────────────────────────────────────────────── */

export const hairstylePath = (style: Hairstyle, lang: Lang) =>
  `${HUB[lang].path}/${style[lang].slug}`

export const findHairstyle = (lang: Lang, slug: string) =>
  HAIRSTYLES.find(style => style[lang].slug === slug)

export const hairstyleByKey = (key: HairstyleKey) => HAIRSTYLES.find(style => style.key === key)

/** hreflang map for a style (or the hub when no style is given). */
export function hairstyleLanguages(style?: Hairstyle): Record<Lang, string> {
  return style
    ? { en: hairstylePath(style, 'en'), lt: hairstylePath(style, 'lt') }
    : { en: HUB.en.path, lt: HUB.lt.path }
}

/** Live services that belong to a style, cheapest first. */
export function matchServices<T extends { name: string; price: number }>(style: Hairstyle, services: T[]): T[] {
  return services
    .filter(s => {
      const name = s.name.toLowerCase()
      return style.serviceMatch.some(fragment => name.includes(fragment))
    })
    .sort((a, b) => a.price - b.price)
}
