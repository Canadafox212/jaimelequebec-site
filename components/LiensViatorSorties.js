import { viatorUrl, viatorPageUrl } from '@/lib/affiliates'

// Liens Viator ciblés (affiliation Viator : 8 % par réservation terminée, cookie 30 jours).
// - Motoneige : catégorie « Snowmobiling » du Québec sur Viator (sorties à l'île d'Orléans, dans les Laurentides,
//   près de Mont-Tremblant et au nord de Montréal, relevées le 24 décembre 2026).
// - Baleines : destination Viator Tadoussac (croisières aux baleines au départ de Tadoussac et de Baie-Sainte-Catherine).
// Les pages thème « sports-hiver » et « sports-nautiques » cherchent par un seul tag Viator (Skiing, Kayaking) :
// sans ce bloc, la motoneige et les baleines n'y apparaissent pas.
export const VIATOR_MOTONEIGE = '/Quebec-tours/Snowmobiling/d264-tag21450'
const VIATOR_TADOUSSAC = 50497

// Régions où les croisières de Tadoussac sont à portée : Capitale-Nationale, Charlevoix,
// Bas-Saint-Laurent, Saguenay–Lac-Saint-Jean, Côte-Nord.
export const REGIONS_BALEINES = [2, 3, 5, 6, 7]

export default function LiensViatorSorties({ lang, motoneige = false, baleines = false, suivi = 'theme' }) {
  if (!motoneige && !baleines) return null
  const isFr = lang === 'fr'
  const liens = []
  if (motoneige) {
    liens.push({
      cle: 'motoneige',
      texte: isFr ? 'Sorties en motoneige au Québec' : 'Snowmobile tours in Québec',
      href: viatorPageUrl(VIATOR_MOTONEIGE, lang, `sorties-motoneige-${suivi}`),
    })
  }
  if (baleines) {
    liens.push({
      cle: 'baleines',
      texte: isFr ? 'Croisières aux baleines à Tadoussac' : 'Whale-watching cruises in Tadoussac',
      href: viatorUrl(lang, `sorties-baleines-${suivi}`, VIATOR_TADOUSSAC),
    })
  }

  return (
    <section className="rounded-2xl border border-teal-100 bg-teal-50/60 px-5 py-5">
      <p className="text-xs font-bold uppercase tracking-widest text-teal-700 mb-3">
        {isFr ? 'Réserver une sortie' : 'Book a tour'}
      </p>
      <div className="flex flex-col sm:flex-row flex-wrap gap-3">
        {liens.map((l) => (
          <a
            key={l.cle}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer sponsored nofollow"
            data-emplacement={`sorties-${l.cle}-${suivi}`}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-teal-700"
          >
            {l.texte}
            <span className="font-normal text-teal-100">{isFr ? 'sur Viator' : 'on Viator'}</span>
            <span aria-hidden="true">→</span>
          </a>
        ))}
      </div>
      <p className="mt-3 text-xs text-slate-500">
        {isFr
          ? "Liens partenaires : J'aime le Québec peut toucher une commission, sans frais pour vous."
          : "Partner links: J'aime le Québec may earn a commission, at no cost to you."}
      </p>
    </section>
  )
}
