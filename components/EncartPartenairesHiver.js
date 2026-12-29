import { viatorUrl, gygUrl, bookingRegionUrl, discovercarsUrl, withSid } from '@/lib/affiliates'

// Encart « Réserver vos sorties d'hiver » (article « Le Québec en hiver », français seulement).
// Affiché à la place du repère <!-- partenaires-hiver --> (voir app/[lang]/articles/[slug]/page.js).
// Liens partenaires : rel="sponsored" + data-emplacement (lu par AffiliateTracker). Devise CAD déjà forcée dans lib/affiliates.js.
const EMPLACEMENT = 'article-hiver'

function IllustrationFlocon() {
  return (
    <svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" focusable="false" className="shrink-0">
      <rect width="64" height="64" rx="12" fill="#E8EEF8" />
      <g stroke="#003087" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M32 11 V53" />
        <path d="M13.8 21.5 L50.2 42.5" />
        <path d="M13.8 42.5 L50.2 21.5" />
        <path d="M27 16 L32 21 L37 16" strokeWidth="2.5" />
        <path d="M27 48 L32 43 L37 48" strokeWidth="2.5" />
      </g>
      <circle cx="32" cy="32" r="4" fill="#D42B2B" />
    </svg>
  )
}

export default function EncartPartenairesHiver() {
  const boutons = [
    { texte: "Sorties d'hiver sur Viator", href: viatorUrl('fr', 'article-hiver', 'hiver Québec') },
    { texte: 'Activités sur GetYourGuide', href: gygUrl() },
    { texte: 'Trouver un hébergement (Booking.com)', href: withSid(bookingRegionUrl('fr'), 'article-hiver') },
    { texte: 'Louer une voiture', href: discovercarsUrl('yul', 'fr') },
  ]

  return (
    <section className="bg-slate-50 border-y border-slate-100 py-10 px-4">
      <div className="max-w-3xl mx-auto rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        <div className="flex items-start gap-4 mb-4">
          <IllustrationFlocon />
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-quebec-navy leading-tight">
            {"Réserver vos sorties d'hiver"}
          </h2>
        </div>
        <p className="text-gray-700 text-base leading-relaxed mb-6">
          Traîneau à chiens, motoneige, canot à glace, visites guidées : comparez les sorties et réservez en dollars canadiens.
        </p>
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
        <p className="mt-5 text-xs italic text-slate-500 text-center">
          {"Liens partenaires : J'aime le Québec peut toucher une commission, sans frais pour vous."}
        </p>
      </div>
    </section>
  )
}
