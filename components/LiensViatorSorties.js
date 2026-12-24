import Link from 'next/link'
import servicesData from '@/data/services.json'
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

// Entreprise mise en vedette pour les baleines (choix de Fox, 24 décembre 2026) : pas un lien affilié.
// Textes, photo, site et fiche lus dans data/services.json (modifiables dans l'admin).
const VEDETTE_BALEINES = 'Tadoussac Autrement'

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

  const vedette = baleines ? servicesData[VEDETTE_BALEINES] : null
  const vedetteTexte = vedette ? (vedette[`description_${lang}`] ?? vedette.description_en ?? vedette.description_fr) : null

  return (
    <section className="rounded-2xl border border-teal-100 bg-teal-50/60 px-5 py-5">
      {vedette && (
        <div className="mb-5 flex flex-col sm:flex-row gap-4 rounded-xl border border-amber-200 bg-white p-4 shadow-sm">
          {vedette.photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={vedette.photo}
              alt={VEDETTE_BALEINES}
              className="h-32 w-full sm:w-44 shrink-0 rounded-lg object-cover"
            />
          )}
          <div className="flex flex-col gap-2">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-600">
              {isFr ? 'En vedette · Baleines' : 'Featured · Whales'}
            </p>
            <p className="font-display text-xl font-bold text-quebec-navy">{VEDETTE_BALEINES}</p>
            {vedetteTexte && <p className="text-sm text-slate-600">{vedetteTexte}</p>}
            <div className="mt-1 flex flex-wrap gap-3">
              {vedette.site_web && (
                <a
                  href={vedette.site_web}
                  target="_blank"
                  rel="noopener"
                  data-emplacement={`vedette-baleines-site-${suivi}`}
                  className="inline-flex items-center gap-2 rounded-full bg-quebec-blue px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-blue-800"
                >
                  {isFr ? 'Réserver une excursion' : 'Book an excursion'} <span aria-hidden="true">→</span>
                </a>
              )}
              {vedette.page && (
                <Link
                  href={`/${lang}/etab/${vedette.page}`}
                  className="inline-flex items-center gap-2 rounded-full border border-quebec-blue px-5 py-2.5 text-sm font-bold text-quebec-blue transition-colors hover:bg-blue-50"
                >
                  {isFr ? 'Voir la fiche' : 'See the listing'}
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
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
