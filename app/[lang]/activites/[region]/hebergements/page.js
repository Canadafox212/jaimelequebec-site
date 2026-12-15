import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getRegion, getRegionsWithCounts } from '@/lib/activites'
import { getHebergementsRegion } from '@/lib/hebergementsRegion'
import BoutonsHebergement, { RECHERCHE_BOOKING_TYPES } from '@/components/BoutonsHebergement'
import { bookingVilleResultatsUrl, expediaHotelsVilleUrl, getHotelAffiliation, withSid } from '@/lib/affiliates'
import LienDates from '@/components/LienDates'
import DatesHebergement from '@/components/DatesHebergement'
import { REGIONS_SAISONNIERES, EXPEDIA_TYPES } from '@/lib/hebergementsDates'
import { LANGS, getAlternates } from '@/lib/i18n'

const GAMMES = {
  economique: { fr: 'Économique',    en: 'Budget',  badge: 'bg-green-100 text-green-800', dot: 'bg-green-500' },
  confort:    { fr: 'Confort',       en: 'Comfort', badge: 'bg-blue-100 text-blue-800',   dot: 'bg-blue-500' },
  haut_gamme: { fr: 'Haut de gamme', en: 'Luxury',  badge: 'bg-amber-100 text-amber-800', dot: 'bg-amber-500' },
}

// « Baie-Saint-Paul » → « baie-saint-paul » (pour le sid ville-<ville>-recherche)
const slugVille = (v) => v.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export async function generateStaticParams() {
  const regions = getRegionsWithCounts().filter((r) => getHebergementsRegion(r.num).length > 0)
  return LANGS.flatMap((lang) => regions.map((r) => ({ lang, region: String(r.num) })))
}

export async function generateMetadata({ params }) {
  const { lang, region } = await params
  const r = getRegion(region)
  if (!r) return {}
  const nom = r[`nom_${lang}`] ?? r.nom_en ?? r.nom_fr
  return {
    title: lang === 'fr'
      ? `Hébergements : ${nom} — J'aime le Québec`
      : `Where to stay: ${nom} — J'aime le Québec`,
    alternates: getAlternates(`/activites/${region}/hebergements`),
  }
}

export default async function HebergementsRegion({ params }) {
  const { lang, region } = await params
  const isFr = lang === 'fr'
  const r = getRegion(region)
  if (!r) notFound()
  const groupes = getHebergementsRegion(r.num)
  if (groupes.length === 0) notFound()
  const nom = r[`nom_${lang}`] ?? r.nom_en ?? r.nom_fr
  const total = groupes.reduce((n, g) => n + g.items.length, 0)

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <Link href={`/${lang}/activites/${r.num}`} className="inline-block text-sm text-quebec-blue hover:underline mb-4">
        {isFr ? `← Retour à ${nom}` : `← Back to ${nom}`}
      </Link>
      <p className="text-xs font-bold text-quebec-blue uppercase tracking-widest mb-1">
        {isFr ? 'Préparer votre séjour' : 'Plan your trip'}
      </p>
      <h1 className="font-display text-3xl md:text-4xl font-bold text-gray-900">
        {isFr ? `Hébergements : ${nom}` : `Where to stay: ${nom}`}
      </h1>
      {REGIONS_SAISONNIERES.includes(r.num) && (
        <p className="mt-2 text-sm text-gray-500 max-w-2xl">
          {isFr
            ? "Beaucoup d'établissements de cette région ouvrent seulement l'été. Choisissez vos dates pour voir ceux qui sont ouverts."
            : 'Many places in this region open only in summer. Pick your dates to see which ones are open.'}
        </p>
      )}
      <p className="mt-2 mb-6 text-sm text-gray-600 max-w-2xl">
        {isFr
          ? `${total} hébergements à proximité des sites de la région, regroupés par ville.`
          : `${total} accommodations near the region's sites, grouped by town.`}
      </p>

      <DatesHebergement lang={lang} />

      <div className="flex flex-col gap-10">
        {groupes.map(({ ville, items }) => (
          <section key={ville}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-4 pb-3 border-b border-gray-100">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-gray-900">
                <span>🏨</span> {ville}
              </h2>
              {/* Un seul lien discret par ville, seulement si elle a un hôtel ou gîte sans lien vérifié */}
              {items.some((h) => RECHERCHE_BOOKING_TYPES.includes(h.type) && !getHotelAffiliation(h.hebergement_id)) && (
                <LienDates
                  famille="booking"
                  href={withSid(bookingVilleResultatsUrl(ville, lang), `ville-${slugVille(ville)}-recherche`)}
                  target="_blank" rel="sponsored nofollow noopener"
                  className="text-xs text-gray-500 hover:underline"
                >
                  {isFr ? 'Disponibilités sur Booking.com' : 'Availability on Booking.com'}
                </LienDates>
              )}
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((h) => {
                const g = GAMMES[h.gamme] ?? GAMMES.confort
                return (
                  <div key={h.hebergement_id} className="rounded-2xl border border-gray-200 bg-white p-4 flex flex-col gap-0.5">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full self-start mb-2 ${g.badge}`}>
                      {isFr ? g.fr : g.en}
                    </span>
                    <div className="flex items-start gap-2">
                      <span className={`mt-1.5 flex-shrink-0 w-2 h-2 rounded-full ${g.dot}`} />
                      <p className="text-sm font-semibold text-gray-800 leading-snug">{h.nom}</p>
                    </div>
                    {h.type && <p className="text-xs text-gray-500 ml-4">{h.type}</p>}
                    <div className="ml-4 flex flex-wrap gap-2 mt-0.5">
                      {h.tel && (
                        <a href={`tel:${h.tel}`} className="text-xs text-gray-600 hover:text-quebec-blue transition-colors">
                          ☎ {h.tel}
                        </a>
                      )}
                      {h.web && (
                        <a href={h.web.startsWith('http') ? h.web : `https://${h.web}`} target="_blank" rel="noopener noreferrer"
                          className="text-xs text-quebec-blue hover:underline font-medium">
                          🌐 {isFr ? 'Site web' : 'Website'}
                        </a>
                      )}
                      {/* Hôtels, gîtes et auberges sans lien Booking vérifié : recherche Expedia sur la ville */}
                      {h.ville && EXPEDIA_TYPES.includes(h.type) && !getHotelAffiliation(h.hebergement_id) && (
                        <LienDates
                          famille="expedia"
                          href={expediaHotelsVilleUrl(h.ville, `heb-${h.hebergement_id}-expedia`)}
                          target="_blank" rel="sponsored nofollow noopener"
                          data-emplacement={`heb-${h.hebergement_id}-expedia`}
                          className="text-xs text-gray-500 hover:underline"
                        >
                          {isFr ? 'Voir sur Expedia' : 'View on Expedia'}
                        </LienDates>
                      )}
                    </div>
                    <BoutonsHebergement h={h} lang={lang} sansRecherche />
                  </div>
                )
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
