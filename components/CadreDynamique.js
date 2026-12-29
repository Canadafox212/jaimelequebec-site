'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import LienAutoDates from '@/components/LienAutoDates'

// true = les cartes défilent (ancien comportement), false = une carte fixe tirée au hasard pondéré à chaque page vue
const ROTATION = false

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

// Cadre « À découvrir » : une seule carte fixe par page vue, tirée au hasard (poids de la feuille).
// - Jamais la page déjà ouverte ni une de ses pages parentes (comparaison des chemins sans barre finale).
// - Jamais une carte dont masquerSur contient le type de la page en cours (fiches, articles, regions).
// - ROTATION = true rétablit le défilement (duree_secondes, pause au survol, onglet masqué, « réduire
//   les animations ») : les cartes sont alors empilées dans la même cellule pour garder une hauteur stable.
// page : 'fiches' | 'articles' | 'regions' (filtre la colonne « pages » de la feuille).
// elements : éléments du code, utilisés si la route /api/cadre est inaccessible.
// auto : { href, expedia } du bouton « Location d'auto » de la page (pages région et fiches). S'il est donné,
//   il remplace le lien de la carte « discovercars » (code ou feuille) : Expedia hors Montréal et Québec, avec dates.
const DUREE_DEFAUT = 8
const DUREE_MIN = 3

export default function CadreDynamique({ elements, lang, page, auto }) {
  const [liste, setListe] = useState([])
  const [courant, setCourant] = useState(0)
  const [pause, setPause] = useState(false)
  const [reduit, setReduit] = useState(false)
  const [tick, setTick] = useState(0) // relance la minuterie si l'onglet était masqué
  const pathname = usePathname() || ''
  const fr = lang === 'fr'

  // 1. Chargement : annonces éligibles (page, dates, âge de l'article, poids)
  useEffect(() => {
    let annule = false
    const ctrl = new AbortController()
    const delai = setTimeout(() => ctrl.abort(), 3000)

    function retenir(brut) {
      const maintenant = Date.now()
      const aujourdhui = new Date().toLocaleDateString('en-CA') // AAAA-MM-JJ, jour local
      const dispo = brut.filter((e) => {
        if (e.pages && e.pages !== 'toutes' && e.pages !== page) return false
        if (Array.isArray(e.masquerSur) && e.masquerSur.includes(page)) return false
        if (memePageOuParente(e.lien, pathname)) return false
        if (e.debut && aujourdhui < e.debut) return false
        if (e.fin && aujourdhui > e.fin) return false
        if (!(poidsDe(e) > 0)) return false
        if (e.type === 'article') {
          const age = (maintenant - new Date(e.date).getTime()) / 86400000
          if (!(age >= 0 && age < ARTICLE_MAX_JOURS)) return false
        }
        return true
      })
      if (annule || !dispo.length) return
      const depart = tirer(dispo, -1)
      setListe(dispo)
      setCourant(depart)
    }

    fetch('/api/cadre', { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => retenir(Array.isArray(d?.elements?.[lang]) && d.elements[lang].length ? d.elements[lang] : elements))
      .catch(() => retenir(elements))
      .finally(() => clearTimeout(delai))
    return () => { annule = true; clearTimeout(delai); ctrl.abort() }
  }, [elements, lang, page, pathname])

  // 2. Préférence « réduire les animations »
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const maj = () => setReduit(mq.matches)
    maj()
    mq.addEventListener?.('change', maj)
    return () => mq.removeEventListener?.('change', maj)
  }, [])

  // 3. Défilement : prochaine annonce après duree_secondes (tirage pondéré, jamais deux fois la même d'affilée)
  useEffect(() => {
    if (!ROTATION || liste.length < 2 || pause || reduit) return
    const e = liste[courant]
    const secondes = Math.max(DUREE_MIN, Number(e?.duree) || DUREE_DEFAUT)
    const t = setTimeout(() => {
      if (document.hidden) setTick((n) => n + 1)
      else setCourant((c) => tirer(liste, c))
    }, secondes * 1000)
    return () => clearTimeout(t)
  }, [liste, courant, pause, reduit, tick])

  const actifs = liste.length > 0

  return (
    <aside
      aria-label={fr ? 'À découvrir' : 'Discover'}
      className="min-h-[12.5rem] rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm"
      onMouseEnter={() => setPause(true)}
      onMouseLeave={() => setPause(false)}
      onFocus={() => setPause(true)}
      onBlur={() => setPause(false)}
    >
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold uppercase tracking-widest text-quebec-blue">{fr ? 'À découvrir' : 'Discover'}</p>
        {actifs && liste[courant]?.type === 'partenaire' && (
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">{fr ? 'Partenaire' : 'Partner'}</span>
        )}
      </div>
      {actifs && (
        <div className="mt-4 grid">
          {liste.map((brut, i) => {
            if (!ROTATION && i !== courant) return null
            const el = brut.id === 'discovercars' && auto?.href ? { ...brut, lien: auto.href, expedia: !!auto.expedia } : brut
            const Lien = el.expedia ? LienAutoDates : 'a'
            const visible = i === courant
            const partenaire = el.type === 'partenaire'
            const Icon = ILLUSTRATIONS[el.illustration] ?? ILLUSTRATIONS.region
            return (
              <Lien
                key={el.id}
                href={el.lien}
                {...(partenaire
                  ? { target: '_blank', rel: 'sponsored noopener', 'data-emplacement': el.expedia ? 'cadre-auto-expedia' : `cadre-${el.id}` }
                  : { 'data-clic-interne': `cadre-${el.id}` })}
                data-annonce={el.id}
                aria-hidden={!visible}
                tabIndex={visible ? 0 : -1}
                className={`group col-start-1 row-start-1 flex items-start gap-4 rounded-xl transition-[opacity,visibility] duration-500 motion-reduce:transition-none ${visible ? 'visible opacity-100' : 'invisible opacity-0 pointer-events-none'}`}
              >
                {el.image
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={el.image} alt="" width={56} height={56} className="h-14 w-14 shrink-0 rounded-xl object-cover" />
                  : <Icon />}
                <span className="flex-1">
                  <span className="block text-base font-semibold leading-snug text-quebec-navy group-hover:text-quebec-blue">{el.titre}</span>
                  {el.texte && <span className="mt-1 line-clamp-3 text-sm leading-snug text-slate-500">{el.texte}</span>}
                  {el.bouton && <span className="mt-2 inline-block rounded-full bg-quebec-blue px-3 py-1 text-xs font-semibold text-white">{el.bouton}</span>}
                </span>
                <span aria-hidden="true" className="text-slate-300 transition-colors group-hover:text-quebec-blue">{partenaire ? '↗' : '→'}</span>
              </Lien>
            )
          })}
        </div>
      )}
    </aside>
  )
}

// Vrai si le lien interne est la page courante ou une de ses pages parentes. Liens externes : jamais.
function memePageOuParente(lien, pathname) {
  if (!lien || !lien.startsWith('/') || lien.startsWith('//')) return false
  const nettoie = (x) => x.split(/[?#]/)[0].replace(/\/+$/, '')
  const p = nettoie(lien), c = nettoie(pathname)
  return !!p && (c === p || c.startsWith(p + '/'))
}

const poidsDe = (e) => (e.poids === undefined ? 1 : e.poids)

// Tirage pondéré (poids de la feuille) ; exclut l'annonce `sauf` pour ne pas répéter la même.
function tirer(liste, sauf) {
  const idx = liste.map((_, i) => i).filter((i) => i !== sauf && poidsDe(liste[i]) > 0)
  if (!idx.length) return Math.max(sauf, 0)
  let t = Math.random() * idx.reduce((s, i) => s + poidsDe(liste[i]), 0)
  for (const i of idx) { t -= poidsDe(liste[i]); if (t < 0) return i }
  return idx[idx.length - 1]
}
