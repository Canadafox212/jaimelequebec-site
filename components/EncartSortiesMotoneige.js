import Link from 'next/link'
import { viatorPageUrl, gygUrl } from '@/lib/affiliates'
import { VIATOR_MOTONEIGE } from '@/components/LiensViatorSorties'

// Encart « Réserver votre première sortie en motoneige » (article « Motoneige au Québec : préparer sa première randonnée »).
// Affiché à la place du repère <!-- sorties-motoneige --> (voir app/[lang]/articles/[slug]/page.js).
// Viator : catégorie motoneige du Québec (même page que LiensViatorSorties). GetYourGuide : page province de Québec.
// Aucun nouvel identifiant d'affiliation. Liens partenaires : rel="sponsored" + data-emplacement (lu par AffiliateTracker).
const EMPLACEMENT = 'article-motoneige'

const TEXTES = {
  fr: {
    titre: 'Réserver votre première sortie en motoneige',
    intro: 'Comparez les sorties guidées et lisez ce qui est compris (habit, casque, droit d’accès aux sentiers) avant de réserver. Prix en dollars canadiens.',
    viator: 'Sorties en motoneige sur Viator',
    gyg: 'Activités d’hiver sur GetYourGuide',
    annuaire: 'Les entreprises de motoneige de notre annuaire',
    mention: "Liens partenaires : J'aime le Québec peut toucher une commission, sans frais pour vous.",
  },
  en: {
    titre: 'Book your first snowmobile tour',
    intro: 'Compare guided tours and check what’s included (suit, helmet, trail permit) before you book. Prices in Canadian dollars.',
    viator: 'Snowmobile tours on Viator',
    gyg: 'Winter activities on GetYourGuide',
    annuaire: 'Snowmobile outfitters in our directory',
    mention: "Partner links: J'aime le Québec may earn a commission at no cost to you.",
  },
  es: {
    titre: 'Reserve su primera salida en moto de nieve',
    intro: 'Compare las salidas guiadas y compruebe qué incluyen (traje, casco, permiso de acceso a los senderos) antes de reservar. Precios en dólares canadienses.',
    viator: 'Salidas en moto de nieve en Viator',
    gyg: 'Actividades de invierno en GetYourGuide',
    annuaire: 'Empresas de moto de nieve de nuestro directorio',
    mention: "Enlaces de socios: J'aime le Québec puede recibir una comisión, sin coste para usted.",
  },
  de: {
    titre: 'Ihre erste Schneemobiltour buchen',
    intro: 'Vergleichen Sie geführte Touren und prüfen Sie vor der Buchung, was inbegriffen ist (Anzug, Helm, Trail-Genehmigung). Preise in kanadischen Dollar.',
    viator: 'Schneemobiltouren auf Viator',
    gyg: 'Winteraktivitäten auf GetYourGuide',
    annuaire: 'Schneemobil-Anbieter in unserem Verzeichnis',
    mention: "Partnerlinks: J'aime le Québec erhält eventuell eine Provision, ohne Kosten für Sie.",
  },
  pt: {
    titre: 'Reserve a sua primeira saída de moto de neve',
    intro: 'Compare as saídas guiadas e verifique o que está incluído (fato, capacete, licença de acesso aos trilhos) antes de reservar. Preços em dólares canadianos.',
    viator: 'Saídas de moto de neve na Viator',
    gyg: 'Atividades de inverno na GetYourGuide',
    annuaire: 'Empresas de moto de neve do nosso diretório',
    mention: "Links de parceiros: o J'aime le Québec pode receber uma comissão, sem custos para si.",
  },
  ru: {
    titre: 'Забронируйте первую поездку на снегоходе',
    intro: 'Сравните туры с гидом и перед бронированием проверьте, что входит в цену (комбинезон, шлем, допуск на трассы). Цены в канадских долларах.',
    viator: 'Туры на снегоходах на Viator',
    gyg: 'Зимние развлечения на GetYourGuide',
    annuaire: 'Компании по прокату снегоходов в нашем каталоге',
    mention: "Партнёрские ссылки: J'aime le Québec может получить комиссию, для вас это бесплатно.",
  },
  zh: {
    titre: '预订您的第一次雪地摩托之旅',
    intro: '比较各家向导团，预订前请确认包含哪些项目（雪地服、头盔、雪道通行证）。价格以加元显示。',
    viator: '在 Viator 预订雪地摩托之旅',
    gyg: '在 GetYourGuide 查看冬季活动',
    annuaire: '我们目录中的雪地摩托经营者',
    mention: "合作伙伴链接：J'aime le Québec 可能获得佣金，您无需支付任何费用。",
  },
  hi: {
    titre: 'अपनी पहली स्नोमोबाइल सैर बुक करें',
    intro: 'गाइड वाली सैरों की तुलना करें और बुक करने से पहले देखें कि उनमें क्या शामिल है (सूट, हेलमेट, ट्रेल परमिट)। कीमतें कनाडाई डॉलर में।',
    viator: 'Viator पर स्नोमोबाइल सैर',
    gyg: 'GetYourGuide पर सर्दियों की गतिविधियाँ',
    annuaire: 'हमारी निर्देशिका में स्नोमोबाइल कंपनियाँ',
    mention: "पार्टनर लिंक: J'aime le Québec को कमीशन मिल सकता है, आपके लिए कोई अतिरिक्त खर्च नहीं।",
  },
  it: {
    titre: 'Prenotate la vostra prima uscita in motoslitta',
    intro: 'Confrontate le uscite guidate e controllate cosa è incluso (tuta, casco, permesso per i sentieri) prima di prenotare. Prezzi in dollari canadesi.',
    viator: 'Uscite in motoslitta su Viator',
    gyg: 'Attività invernali su GetYourGuide',
    annuaire: 'Le aziende di motoslitte del nostro elenco',
    mention: "Link dei partner: J'aime le Québec può ricevere una commissione, senza costi per voi.",
  },
}

function IllustrationMotoneige() {
  return (
    <svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" focusable="false" className="shrink-0">
      <rect width="64" height="64" rx="12" fill="#E8EEF8" />
      <path d="M12 44 H50 Q54 44 54 48" fill="none" stroke="#003087" strokeWidth="3" strokeLinecap="round" />
      <path d="M16 40 L22 30 H34 L40 24 H46 L44 32 L50 40 Z" fill="#003087" />
      <rect x="20" y="39" width="22" height="4" rx="2" fill="#001a4d" />
      <circle cx="44" cy="22" r="4" fill="#D42B2B" />
      <path d="M8 52 Q20 49 32 52 T56 52" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export default function EncartSortiesMotoneige({ lang }) {
  const t = TEXTES[lang] ?? TEXTES.en
  const boutons = [
    { cle: 'viator', texte: t.viator, href: viatorPageUrl(VIATOR_MOTONEIGE, lang, `${EMPLACEMENT}-viator`) },
    { cle: 'gyg', texte: t.gyg, href: gygUrl('province-de-quebec-l561', lang) },
  ]

  return (
    <section className="bg-slate-50 border-y border-slate-100 py-10 px-4">
      <div className="max-w-3xl mx-auto rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        <div className="flex items-start gap-4 mb-4">
          <IllustrationMotoneige />
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-quebec-navy leading-tight">{t.titre}</h2>
        </div>
        <p className="text-gray-700 text-base leading-relaxed mb-6">{t.intro}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {boutons.map((b) => (
            <a
              key={b.cle}
              href={b.href}
              target="_blank"
              rel="noopener sponsored nofollow"
              data-emplacement={`${EMPLACEMENT}-${b.cle}`}
              className="flex items-center justify-center text-center bg-quebec-blue text-white font-bold px-5 py-3.5 rounded-full hover:bg-blue-800 transition-colors shadow-md text-sm leading-snug"
            >
              {b.texte}
            </a>
          ))}
        </div>
        <div className="mt-4 text-center">
          <Link href={`/${lang}/activites/tout?sous=Motoneige`} className="text-sm font-bold text-quebec-blue hover:underline">
            {t.annuaire} →
          </Link>
        </div>
        <p className="mt-5 text-xs italic text-slate-500 text-center">{t.mention}</p>
      </div>
    </section>
  )
}
