import { bookingVilleResultatsUrl, expediaHotelsVilleUrl, withSid } from '@/lib/affiliates'
import { avecDates } from '@/lib/hebergementsDates'

// Encart « Réserver votre chambre pour le Carnaval » (article « Carnaval de Québec : où dormir »).
// Affiché à la place du repère <!-- hebergement-carnaval --> (voir app/[lang]/articles/[slug]/page.js).
// Booking : numéros de destination (dest_id) de lib/affiliates.js, dates du Carnaval déjà remplies pour Québec.
// Expedia : recherche d'hôtels sur Québec (lien CJ existant). Aucun nouvel identifiant d'affiliation.
// Liens partenaires : rel="sponsored" + data-emplacement (lu par AffiliateTracker).
const EMPLACEMENT = 'article-carnaval'

const WEEKEND_1 = { arrivee: '2027-02-05', depart: '2027-02-07', adultes: 2 }
const WEEKEND_2 = { arrivee: '2027-02-12', depart: '2027-02-14', adultes: 2 }

// Langue des pages Booking : anglais = en-gb (géré dans lib/affiliates.js), chinois = zh-cn, hindi : anglais.
const LANGUE_BOOKING = { zh: 'zh-cn', hi: 'en' }

const TEXTES = {
  fr: {
    titre: 'Réserver votre chambre pour le Carnaval',
    intro: 'Deux week-ends, deux rives. Pour Québec, les dates du Carnaval sont déjà remplies : vous pouvez les changer sur la page du partenaire. Prix en dollars canadiens.',
    boutons: ['Québec, 1er week-end (5-7 février) sur Booking.com', 'Québec, 2e week-end (12-14 février) sur Booking.com', 'Dormir à Lévis (Booking.com)', 'Comparer les hôtels de Québec sur Expedia'],
    mention: "Liens partenaires : J'aime le Québec peut toucher une commission, sans frais pour vous.",
  },
  en: {
    titre: 'Book your room for Carnival',
    intro: 'Two weekends, two shores. For Québec City, the Carnival dates are already filled in, and you can change them on the partner site. Prices in Canadian dollars.',
    boutons: ['Québec City, 1st weekend (Feb 5-7) on Booking.com', 'Québec City, 2nd weekend (Feb 12-14) on Booking.com', 'Stay in Lévis (Booking.com)', 'Compare Québec City hotels on Expedia'],
    mention: "Partner links: J'aime le Québec may earn a commission at no cost to you.",
  },
  es: {
    titre: 'Reserve su habitación para el Carnaval',
    intro: 'Dos fines de semana, dos orillas. Para la ciudad de Québec, las fechas del Carnaval ya están indicadas y puede cambiarlas en la página del socio. Precios en dólares canadienses.',
    boutons: ['Québec, 1.er fin de semana (5-7 de febrero) en Booking.com', 'Québec, 2.º fin de semana (12-14 de febrero) en Booking.com', 'Alojarse en Lévis (Booking.com)', 'Comparar hoteles de Québec en Expedia'],
    mention: "Enlaces de socios: J'aime le Québec puede recibir una comisión, sin coste para usted.",
  },
  de: {
    titre: 'Ihr Zimmer für den Karneval buchen',
    intro: 'Zwei Wochenenden, zwei Ufer. Für Québec-Stadt sind die Karnevalsdaten schon eingetragen, Sie können sie auf der Partnerseite ändern. Preise in kanadischen Dollar.',
    boutons: ['Québec, 1. Wochenende (5.-7. Februar) auf Booking.com', 'Québec, 2. Wochenende (12.-14. Februar) auf Booking.com', 'In Lévis übernachten (Booking.com)', 'Hotels in Québec auf Expedia vergleichen'],
    mention: "Partnerlinks: J'aime le Québec erhält eventuell eine Provision, ohne Kosten für Sie.",
  },
  pt: {
    titre: 'Reserve o seu quarto para o Carnaval',
    intro: 'Dois fins de semana, duas margens. Para a cidade de Québec, as datas do Carnaval já estão preenchidas e pode alterá-las na página do parceiro. Preços em dólares canadianos.',
    boutons: ['Québec, 1.º fim de semana (5-7 de fevereiro) no Booking.com', 'Québec, 2.º fim de semana (12-14 de fevereiro) no Booking.com', 'Ficar em Lévis (Booking.com)', 'Comparar hotéis de Québec na Expedia'],
    mention: "Links de parceiros: o J'aime le Québec pode receber uma comissão, sem custos para si.",
  },
  ru: {
    titre: 'Забронируйте номер на Карнавал',
    intro: 'Два уикенда, два берега. Для города Квебек даты Карнавала уже указаны, их можно изменить на сайте партнёра. Цены в канадских долларах.',
    boutons: ['Квебек, 1-й уикенд (5–7 февраля) на Booking.com', 'Квебек, 2-й уикенд (12–14 февраля) на Booking.com', 'Жильё в Леви (Booking.com)', 'Сравнить отели Квебека на Expedia'],
    mention: "Партнёрские ссылки: J'aime le Québec может получить комиссию, для вас это бесплатно.",
  },
  zh: {
    titre: '预订狂欢节期间的住宿',
    intro: '两个周末，两岸可选。魁北克市的链接已填好狂欢节日期，您可以在合作网站上修改。价格以加元显示。',
    boutons: ['魁北克市，第一个周末（2月5日至7日），Booking.com', '魁北克市，第二个周末（2月12日至14日），Booking.com', '住在莱维（Booking.com）', '在 Expedia 比较魁北克市酒店'],
    mention: "合作伙伴链接：J'aime le Québec 可能获得佣金，您无需支付任何费用。",
  },
  hi: {
    titre: 'कार्निवल के लिए अपना कमरा बुक करें',
    intro: 'दो वीकेंड, नदी के दो किनारे। क्यूबेक सिटी के लिंक में कार्निवल की तारीखें पहले से भरी हैं, जिन्हें आप पार्टनर की साइट पर बदल सकते हैं। कीमतें कनाडाई डॉलर में।',
    boutons: ['क्यूबेक सिटी, पहला वीकेंड (5-7 फ़रवरी), Booking.com पर', 'क्यूबेक सिटी, दूसरा वीकेंड (12-14 फ़रवरी), Booking.com पर', 'लेवी में ठहरें (Booking.com)', 'Expedia पर क्यूबेक सिटी के होटलों की तुलना करें'],
    mention: "पार्टनर लिंक: J'aime le Québec को कमीशन मिल सकता है, आपके लिए कोई अतिरिक्त शुल्क नहीं।",
  },
  it: {
    titre: 'Prenotate la camera per il Carnevale',
    intro: 'Due fine settimana, due sponde. Per la città di Québec le date del Carnevale sono già inserite e potete cambiarle sulla pagina del partner. Prezzi in dollari canadesi.',
    boutons: ['Québec, 1° fine settimana (5-7 febbraio) su Booking.com', 'Québec, 2° fine settimana (12-14 febbraio) su Booking.com', 'Dormire a Lévis (Booking.com)', 'Confrontare gli hotel di Québec su Expedia'],
    mention: "Link dei partner: J'aime le Québec può ricevere una commissione, senza costi per voi.",
  },
}

function IllustrationLit() {
  return (
    <svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" focusable="false" className="shrink-0">
      <rect width="64" height="64" rx="12" fill="#E8EEF8" />
      <g stroke="#003087" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M12 44 V22" />
        <path d="M12 36 H52 V44" />
        <path d="M12 36 V30 H24 V36" />
        <path d="M26 36 V30 H48 A4 4 0 0 1 52 34 V36" />
      </g>
      <circle cx="47" cy="18" r="4" fill="#D42B2B" />
    </svg>
  )
}

export default function EncartHebergementCarnaval({ lang = 'fr' }) {
  const t = TEXTES[lang] || TEXTES.en
  const lb = LANGUE_BOOKING[lang] || lang
  const quebec = (sid) => withSid(bookingVilleResultatsUrl('Québec', lb), sid)
  const boutons = [
    { texte: t.boutons[0], href: avecDates(quebec('article-carnaval-we1'), 'booking', WEEKEND_1) },
    { texte: t.boutons[1], href: avecDates(quebec('article-carnaval-we2'), 'booking', WEEKEND_2) },
    { texte: t.boutons[2], href: withSid(bookingVilleResultatsUrl('Lévis', lb), 'article-carnaval-levis') },
    { texte: t.boutons[3], href: expediaHotelsVilleUrl('Québec', 'article-carnaval-expedia') },
  ]

  return (
    <section className="bg-slate-50 border-y border-slate-100 py-10 px-4">
      <div className="max-w-3xl mx-auto rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        <div className="flex items-start gap-4 mb-4">
          <IllustrationLit />
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-quebec-navy leading-tight">{t.titre}</h2>
        </div>
        <p className="text-gray-700 text-base leading-relaxed mb-6">{t.intro}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {boutons.map((b) => (
            <a
              key={b.texte}
              href={b.href}
              target="_blank"
              rel="noopener sponsored nofollow"
              data-emplacement={EMPLACEMENT}
              className="flex items-center justify-center text-center bg-quebec-blue text-white font-bold px-5 py-3.5 rounded-full hover:bg-blue-800 transition-colors shadow-md text-sm leading-snug"
            >
              {b.texte}
            </a>
          ))}
        </div>
        <p className="mt-5 text-xs italic text-slate-500 text-center">{t.mention}</p>
      </div>
    </section>
  )
}
