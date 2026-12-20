// Encadré affilié de la rubrique « Préparer mon voyage » (style de PreparerVisite).
// cartes : [{ titre, texte, bouton, href, emplacement, icone }]
//   icone : 'bouclier' | 'avion' | 'auto' | 'hotel'
// Une carte peut aussi avoir 2 boutons : boutons: [{ bouton, href, emplacement, expedia }] (au lieu de bouton/href/emplacement).
//   expedia: true = recherche d'autos Expedia : les dates sont ajoutées dans le navigateur (LienAutoDates).
//   Seuls les boutons avec href sont affichés ; sans aucun bouton, la carte est cachée.
// Une carte sans lien (href vide) n'est pas affichée. Sans aucune carte, rien n'est affiché.
// Chaque lien porte data-emplacement (lu par AffiliateTracker).

import LienAutoDates from '@/components/LienAutoDates'

// Illustrations SVG (couleurs du site : bleu #003087, marine #001a4d, rouge #D42B2B)
const SVG_PROPS = { viewBox: '0 0 64 64', width: 56, height: 56, 'aria-hidden': 'true', focusable: 'false', className: 'shrink-0' }

function IllustrationBouclier() {
  return (
    <svg {...SVG_PROPS}>
      <rect width="64" height="64" rx="12" fill="#E8EEF8" />
      <path d="M32 10 L51 17 V31 C51 43 43 51 32 56 C21 51 13 43 13 31 V17 Z" fill="#003087" />
      <path d="M32 10 L51 17 V31 C51 43 43 51 32 56 Z" fill="#001a4d" opacity="0.35" />
      <path d="M22 32 L29.5 39.5 L43 24" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="47" cy="14" r="4" fill="#D42B2B" />
    </svg>
  )
}

function IllustrationAvion() {
  return (
    <svg {...SVG_PROPS}>
      <rect width="64" height="64" rx="12" fill="#E8EEF8" />
      <path d="M8 52 Q22 50 30 44" fill="none" stroke="#5B7DBF" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 4" />
      <g transform="rotate(-40 32 32)">
        <path d="M32 8 Q35 8 35 14 V26 L52 36 V40 L35 34 V46 L40 50 V53 L32 51 L24 53 V50 L29 46 V34 L12 40 V36 L29 26 V14 Q29 8 32 8 Z" fill="#003087" />
        <path d="M32 8 Q35 8 35 14 V26 L52 36 V40 L35 34 V46 L40 50 V53 L32 51 Z" fill="#001a4d" opacity="0.3" />
      </g>
      <circle cx="49" cy="16" r="4.5" fill="#D42B2B" opacity="0.9" />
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

const ICONES = { bouclier: IllustrationBouclier, avion: IllustrationAvion, hotel: IllustrationHotel, auto: IllustrationAuto }

export default function EncadreVoyage({ titre, cartes = [], lang }) {
  const isFr = lang === 'fr'
  const visibles = cartes
    .map((c) => (c && c.boutons ? { ...c, boutons: c.boutons.filter((b) => b && b.href) } : c))
    .filter((c) => c && (c.boutons ? c.boutons.length > 0 : c.href))
  if (visibles.length === 0) return null

  return (
    <section className="mb-8 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm">
      {titre && <p className="mb-4 text-xs font-bold uppercase tracking-widest text-quebec-blue">{titre}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {visibles.map((c) => {
          const Icon = ICONES[c.icone] ?? IllustrationAvion
          if (c.boutons) {
            return (
              <div
                key={c.boutons[0].emplacement}
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-3 shadow-sm"
              >
                <Icon />
                <span className="flex-1">
                  <span className="block text-base font-semibold text-quebec-navy">{c.titre}</span>
                  <span className="block text-sm text-slate-500">{c.texte}</span>
                  <span className="mt-1.5 flex flex-wrap gap-2">
                    {c.boutons.map((b) => { const Lien = b.expedia ? LienAutoDates : 'a'; return (
                      <Lien
                        key={b.emplacement}
                        href={b.href}
                        target="_blank"
                        rel="noopener sponsored nofollow"
                        data-emplacement={b.emplacement}
                        className="inline-block rounded-full bg-quebec-blue px-3 py-1 text-xs font-bold text-white transition-opacity hover:opacity-90"
                      >
                        {b.bouton} ↗
                      </Lien>
                    ) })}
                  </span>
                </span>
              </div>
            )
          }
          return (
            <a
              key={c.emplacement}
              href={c.href}
              target="_blank"
              rel="noopener sponsored nofollow"
              data-emplacement={c.emplacement}
              className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-quebec-blue hover:shadow-md"
            >
              <Icon />
              <span className="flex-1">
                <span className="block text-base font-semibold text-quebec-navy">{c.titre}</span>
                <span className="block text-sm text-slate-500">{c.texte}</span>
                <span className="mt-1.5 inline-block rounded-full bg-quebec-blue px-3 py-1 text-xs font-bold text-white">{c.bouton} ↗</span>
              </span>
            </a>
          )
        })}
      </div>
      <p className="mt-3 text-xs text-slate-500">
        {isFr
          ? "Liens partenaires : J'aime le Québec peut toucher une commission, sans frais pour vous."
          : "Partner links: J'aime le Québec may earn a commission at no cost to you."}
      </p>
    </section>
  )
}
