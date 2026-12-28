import { bookingSearchUrl, bookingRegionUrl, discovercarsUrl, locationAutoLien, skipUrl, viatorUrl, withSid } from '@/lib/affiliates'
import LienAutoDates from '@/components/LienAutoDates'
import LienAutoParRegion from '@/components/LienAutoParRegion'

// Illustrations SVG (couleurs du site : bleu #003087, marine #001a4d, rouge #D42B2B)
const SVG_PROPS = { viewBox: '0 0 64 64', width: 56, height: 56, 'aria-hidden': 'true', focusable: 'false', className: 'shrink-0' }

function IllustrationPaysage() {
  return (
    <svg {...SVG_PROPS}>
      <rect width="64" height="64" rx="12" fill="#E8EEF8" />
      <circle cx="47" cy="18" r="6" fill="#D42B2B" opacity="0.9" />
      <path d="M4 46 L22 20 L34 36 L42 26 L60 46 Z" fill="#003087" />
      <path d="M22 20 L27 27 L22 25 L18 27 Z" fill="#fff" opacity="0.9" />
      <path d="M0 46 H64 V52 a12 12 0 0 1 -12 12 H12 A12 12 0 0 1 0 52 Z" fill="#5B7DBF" />
      <path d="M10 53 q5 -3 10 0 t10 0 t10 0 t10 0" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.8" />
    </svg>
  )
}

function IllustrationLibre() {
  return (
    <svg {...SVG_PROPS}>
      <rect width="64" height="64" rx="12" fill="#E8EEF8" />
      <circle cx="49" cy="15" r="5" fill="#D42B2B" opacity="0.9" />
      <path d="M0 50 Q16 38 30 44 T64 38 V52 a12 12 0 0 1 -12 12 H12 A12 12 0 0 1 0 52 Z" fill="#5B7DBF" />
      <path d="M30 56 Q26 48 32 44 Q38 40 34 34" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 4" opacity="0.9" />
      <rect x="30" y="12" width="3.2" height="32" rx="1.2" fill="#001a4d" />
      <path d="M33 14 H49 L53 18.5 L49 23 H33 Z" fill="#003087" />
      <path d="M30 26 H17 L13 30.5 L17 35 H30 Z" fill="#003087" />
    </svg>
  )
}

function IllustrationHotel() {
  return (
    <svg {...SVG_PROPS}>
      <rect width="64" height="64" rx="12" fill="#E8EEF8" />
      <rect x="16" y="12" width="32" height="42" rx="2" fill="#003087" />
      <rect x="13" y="10" width="38" height="5" rx="1.5" fill="#001a4d" />
      {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => (
        <rect key={r + '-' + c} x={21 + c * 10} y={19 + r * 8} width="5" height="5" rx="1" fill="#fff" opacity={(r + c) % 3 === 1 ? 0.45 : 0.9} />
      )))}
      <rect x="28" y="44" width="8" height="10" rx="1" fill="#D42B2B" />
      <rect x="8" y="54" width="48" height="2.5" rx="1.2" fill="#001a4d" opacity="0.35" />
    </svg>
  )
}

function IllustrationAuto() {
  return (
    <svg {...SVG_PROPS}>
      <rect width="64" height="64" rx="12" fill="#E8EEF8" />
      <path d="M9 40 L13 31 Q15 27 20 27 H40 Q44 27 46.5 30.5 L52 37 Q56 38 56 42 V45 H9 Z" fill="#003087" />
      <path d="M17 31 H27 V37 H14.5 Z M30 31 H39.5 Q41.5 31 43 33 L46 37 H30 Z" fill="#E8EEF8" />
      <rect x="9" y="40" width="5" height="3" rx="1.5" fill="#D42B2B" />
      <circle cx="22" cy="46" r="6" fill="#001a4d" />
      <circle cx="22" cy="46" r="2.3" fill="#fff" />
      <circle cx="44" cy="46" r="6" fill="#001a4d" />
      <circle cx="44" cy="46" r="2.3" fill="#fff" />
    </svg>
  )
}

function IllustrationRepas() {
  return (
    <svg {...SVG_PROPS}>
      <rect width="64" height="64" rx="12" fill="#E8EEF8" />
      <path d="M16 24 H48 L45 52 H19 Z" fill="#003087" />
      <path d="M25 24 V19 a7 7 0 0 1 14 0 V24" fill="none" stroke="#001a4d" strokeWidth="3" strokeLinecap="round" />
      <path d="M22 36 H42" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
      <circle cx="32" cy="44" r="4" fill="#D42B2B" />
      <path d="M8 56 H56" stroke="#001a4d" strokeWidth="2.5" strokeLinecap="round" opacity="0.35" />
    </svg>
  )
}

// Encadré « Préparer votre visite » : 3 boutons affiliés en haut de fiche.
// Chaque bouton porte data-emplacement (lu par AffiliateTracker).
// Props optionnelles (pages région) : titre, sousTitre, code, hotelHref, viatorTexte, autoHref.
// Sans elles, rendu et liens des fiches inchangés.
// Fiches /etab/ : hotelHref remplace aussi le lien Booking par ville (recherche Booking, valable pour toute localité).
// toutQuebec (page /sites, sans région) : 4 boutons valables pour tout le Québec, emplacements « sites-boutons-… ».
// repasLivre (fiches de lieux /sites seulement) : bouton Skip « Repas livré » si Skip livre dans la ville.
// activitesHref (fiches de parcs et réserves Sépaq) : le bouton Activités mène à cette page (non affiliée) au lieu de Viator.
export default function PreparerVisite({ slug, ville, lat, lng, region, lang, titre, sousTitre, code, hotelHref, hotelPageHref, viatorTexte, autoHref, autoParRegion, toutQuebec, activitesHref, repasLivre }) {
  const isFr = lang === 'fr'
  const norm = (s) => (s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()
  const estRegion = code != null
  const texteViator = estRegion ? viatorTexte : (norm(ville) === 'quebec' ? 'Québec' : `${ville}, Québec`)
  const id = estRegion ? `region-${code}` : `visite-${slug}`
  const emp = (type) => (estRegion ? `region-${code}-${type}` : `visite-${type}-${slug}`)

  const EMP = 'sites-boutons'
  const boutonsQuebec = [
    {
      emplacement: `${EMP}-activites-libres`,
      Icon: IllustrationLibre,
      label: isFr ? 'Activités libres' : 'Free activities',
      href: `/${lang}/activites/tout`,
      interneSimple: true,
    },
    {
      emplacement: `${EMP}-activites`,
      Icon: IllustrationPaysage,
      label: isFr ? 'Activités guidées' : 'Guided tours',
      href: viatorUrl(lang, `${EMP}-activites`), // destination 264 : province du Québec
    },
    {
      emplacement: `${EMP}-hotel`,
      Icon: IllustrationHotel,
      label: isFr ? 'Hébergements' : 'Places to stay',
      href: withSid(bookingRegionUrl(lang), `${EMP}-hotel`),
    },
    {
      emplacement: `${EMP}-auto`,
      Icon: IllustrationAuto,
      label: isFr ? "Location d'auto" : 'Car rental',
      href: discovercarsUrl('yul', lang), // aéroport de Montréal (YUL), sans filtre de région
      // Annuaire /sites : avec ?region=, le lien de la région (voir components/LienAutoParRegion.js)
      ...(autoParRegion ? { parRegion: autoParRegion } : {}),
    },
  ]

  const boutons = toutQuebec ? boutonsQuebec : [
    ...(estRegion ? [{
      emplacement: emp('activites-libres'),
      Icon: IllustrationLibre,
      label: isFr ? 'Activités libres' : 'Free activities',
      href: '#activites-region',
      interne: true,
    }] : []),
    activitesHref && !estRegion ? {
      emplacement: emp('activites-sepaq'),
      Icon: IllustrationPaysage,
      label: isFr ? 'Activités' : 'Activities',
      href: activitesHref,
      externeSimple: true,
    } : {
      emplacement: emp('activites'),
      Icon: IllustrationPaysage,
      label: estRegion ? (isFr ? 'Activités guidées' : 'Guided tours') : (isFr ? 'Activités' : 'Activities'),
      href: viatorUrl(lang, id, texteViator),
    },
    {
      emplacement: emp('hotel'),
      Icon: IllustrationHotel,
      label: estRegion && hotelPageHref ? (isFr ? 'Hébergements' : 'Places to stay') : (isFr ? 'Hôtels' : 'Hotels'),
      // Pages région : si hotelPageHref existe, le bouton mène à la page interne des hébergements (non affilié)
      ...(estRegion && hotelPageHref
        ? { href: hotelPageHref, interneSimple: true }
        : { href: withSid(estRegion || hotelHref ? hotelHref : bookingSearchUrl(ville, lang), emp('hotel')) }),
    },
    {
      emplacement: emp('auto'),
      Icon: IllustrationAuto,
      label: isFr ? "Location d'auto" : 'Car rental',
      // Fiches : DiscoverCars près de Montréal et Québec, Expedia ailleurs (lib/affiliates.js, locationAutoLien).
      // Pages région : autoHref est un objet { href, expedia } calculé par la page.
      ...(estRegion ? autoHref : locationAutoLien({ ville, lat, lng, lang, sid: emp('auto'), region })),
    },
  ]

  // Fiches de lieux seulement : bouton Skip si Skip livre dans la ville (sinon rien)
  const lienSkip = repasLivre && !estRegion && !toutQuebec ? skipUrl(ville, lang, emp('skip'), slug) : null
  if (lienSkip) {
    boutons.push({
      emplacement: emp('skip'),
      Icon: IllustrationRepas,
      label: isFr ? 'Repas livré' : 'Food delivery',
      mention: 'via Skip',
      href: lienSkip,
    })
  }
  const quatreSurFiche = !estRegion && !toutQuebec && boutons.length === 4

  return (
    <section className="mb-8 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm">
      <p className="text-xs font-bold uppercase tracking-widest text-quebec-blue">
        {titre ?? (toutQuebec ? (isFr ? 'Préparer votre voyage' : 'Plan your trip') : (isFr ? 'Préparer votre visite' : 'Plan your visit'))}
      </p>
      <p className="mt-0.5 mb-4 text-sm text-slate-500">
        {sousTitre ?? (toutQuebec ? (isFr ? 'Au Québec' : 'In Québec') : (isFr ? `à ${ville}` : `in ${ville}`))}
      </p>
      <div className={estRegion || toutQuebec ? 'grid grid-cols-2 sm:grid-cols-4 gap-3' : quatreSurFiche ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3' : 'grid grid-cols-1 sm:grid-cols-3 gap-3'}>
        {boutons.map((b) => { const Lien = b.parRegion ? LienAutoParRegion : b.expedia ? LienAutoDates : 'a'; return (
          <Lien
            key={b.emplacement}
            {...(b.parRegion ? { defaut: { href: b.href }, parRegion: b.parRegion } : { href: b.href })}
            {...(b.interne
              ? { 'data-ancre-interne': b.emplacement }
              : b.interneSimple
              ? { 'data-clic-interne': b.emplacement }
              : b.externeSimple
              ? { target: '_blank', rel: 'noopener', 'data-clic-interne': b.emplacement }
              : { target: '_blank', rel: 'noopener sponsored nofollow', 'data-emplacement': b.emplacement })}
            className={`group flex ${estRegion || toutQuebec ? 'flex-col sm:flex-row text-center sm:text-left' : ''} items-center gap-4 rounded-xl border border-slate-200 bg-white p-3 text-base font-semibold text-quebec-navy shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-quebec-blue hover:shadow-md`}
          >
            <b.Icon />
            <span className="flex-1">
              {b.label}
              {b.mention && <span className="block text-xs font-normal text-slate-400">{b.mention}</span>}
            </span>
            <span aria-hidden="true" className="hidden sm:inline pr-1 text-slate-300 transition-colors group-hover:text-quebec-blue">↗</span>
          </Lien>
        ) })}
      </div>
    </section>
  )
}
