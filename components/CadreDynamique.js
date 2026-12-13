'use client'
import { useEffect, useState } from 'react'
// Un article de plus de 21 jours n'est pas proposé.
const ARTICLE_MAX_JOURS = 21

const P = { viewBox: '0 0 64 64', width: 56, height: 56, 'aria-hidden': 'true', focusable: 'false', className: 'shrink-0' }
const Fond = () => <rect width="64" height="64" rx="12" fill="#E8EEF8" />

const ILLUSTRATIONS = {
  article: () => (
    <svg {...P}><Fond />
      <rect x="14" y="12" width="36" height="40" rx="3" fill="#003087" />
      <rect x="20" y="18" width="24" height="9" rx="1.5" fill="#fff" opacity="0.9" />
      <rect x="20" y="31" width="24" height="3" rx="1.5" fill="#fff" opacity="0.7" />
      <rect x="20" y="37" width="24" height="3" rx="1.5" fill="#fff" opacity="0.7" />
      <rect x="20" y="43" width="14" height="3" rx="1.5" fill="#D42B2B" />
    </svg>),
  activites: () => (
    <svg {...P}><Fond />
      <circle cx="47" cy="18" r="6" fill="#D42B2B" opacity="0.9" />
      <path d="M4 46 L22 20 L34 36 L42 26 L60 46 Z" fill="#003087" />
      <path d="M0 46 H64 V52 a12 12 0 0 1 -12 12 H12 A12 12 0 0 1 0 52 Z" fill="#5B7DBF" />
    </svg>),
  hotel: () => (
    <svg {...P}><Fond />
      <rect x="16" y="12" width="32" height="42" rx="2" fill="#003087" />
      <rect x="13" y="10" width="38" height="5" rx="1.5" fill="#001a4d" />
      {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => (
        <rect key={r + '-' + c} x={21 + c * 10} y={19 + r * 8} width="5" height="5" rx="1" fill="#fff" opacity={(r + c) % 3 === 1 ? 0.45 : 0.9} />
      )))}
      <rect x="28" y="44" width="8" height="10" rx="1" fill="#D42B2B" />
    </svg>),
  auto: () => (
    <svg {...P}><Fond />
      <path d="M9 40 L13 31 Q15 27 20 27 H40 Q44 27 46.5 30.5 L52 37 Q56 38 56 42 V45 H9 Z" fill="#003087" />
      <rect x="9" y="40" width="5" height="3" rx="1.5" fill="#D42B2B" />
      <circle cx="22" cy="46" r="6" fill="#001a4d" /><circle cx="22" cy="46" r="2.3" fill="#fff" />
      <circle cx="44" cy="46" r="6" fill="#001a4d" /><circle cx="44" cy="46" r="2.3" fill="#fff" />
    </svg>),
  region: () => (
    <svg {...P}><Fond />
      <path d="M32 10 C21 10 14 18 14 27 C14 40 32 56 32 56 C32 56 50 40 50 27 C50 18 43 10 32 10 Z" fill="#003087" />
      <circle cx="32" cy="27" r="7" fill="#fff" />
      <circle cx="32" cy="27" r="3" fill="#D42B2B" />
    </svg>),
  voyage: () => (
    <svg {...P}><Fond />
      <rect x="14" y="22" width="36" height="28" rx="4" fill="#003087" />
      <path d="M25 22 V17 Q25 14 28 14 H36 Q39 14 39 17 V22" fill="none" stroke="#001a4d" strokeWidth="3" />
      <rect x="14" y="33" width="36" height="3" fill="#001a4d" opacity="0.5" />
      <rect x="29" y="31" width="6" height="7" rx="1.5" fill="#D42B2B" />
    </svg>),
  sonomad: () => (
    <svg {...P}><Fond />
      <circle cx="32" cy="32" r="16" fill="#003087" />
      <path d="M16 32 H48 M32 16 Q40 32 32 48 M32 16 Q24 32 32 48" fill="none" stroke="#fff" strokeWidth="2" opacity="0.8" />
    </svg>),
}

// Cadre « À découvrir » : UN élément par page vue, tiré au hasard après le chargement
// (pas de décalage serveur/navigateur). La hauteur est réservée pour éviter tout saut de page.
export default function CadreDynamique({ elements, lang }) {
  const [el, setEl] = useState(null)
  const fr = lang === 'fr'

  useEffect(() => {
    const maintenant = Date.now()
    const dispo = elements.filter((e) => {
      if (e.type !== 'article') return true
      const age = (maintenant - new Date(e.date).getTime()) / 86400000
      return age >= 0 && age < ARTICLE_MAX_JOURS
    })
    if (dispo.length) setEl(dispo[Math.floor(Math.random() * dispo.length)])
  }, [elements])

  const partenaire = el?.type === 'partenaire'
  const Icon = el ? ILLUSTRATIONS[el.illustration] : null

  return (
    <aside aria-label={fr ? 'À découvrir' : 'Discover'} className="min-h-[10.5rem] rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-widest text-quebec-blue">{fr ? 'À découvrir' : 'Discover'}</p>
        {partenaire && <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">{fr ? 'Partenaire' : 'Partner'}</span>}
      </div>
      {el && (
        <a
          href={el.lien}
          {...(partenaire
            ? { target: '_blank', rel: 'sponsored noopener', 'data-emplacement': `cadre-${el.id}` }
            : { 'data-clic-interne': `cadre-${el.id}` })}
          className="group mt-4 flex items-start gap-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
        >
          <Icon />
          <span className="flex-1">
            <span className="block text-base font-semibold leading-snug text-quebec-navy group-hover:text-quebec-blue">{el.titre}</span>
            <span className="mt-1 block text-sm leading-snug text-slate-500">{el.texte}</span>
          </span>
          <span aria-hidden="true" className="text-slate-300 transition-colors group-hover:text-quebec-blue">{partenaire ? '↗' : '→'}</span>
        </a>
      )}
    </aside>
  )
}
