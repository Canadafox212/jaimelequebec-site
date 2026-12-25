import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getRegion, getRegionsWithCounts } from '@/lib/activites'
import { getRestaurantsRegion, getBarsRegion, lienWeb, lienMaps } from '@/lib/restaurantsRegion'
import { libellesRestos, typeResto } from '@/lib/restosLibelles'
import { LANGS, getAlternates } from '@/lib/i18n'

// Pré-génération : fr + en seulement (minutes de build). Les 7 autres langues sont générées
// à la première visite puis gardées en cache jusqu'au prochain déploiement.
export const dynamicParams = true
export const revalidate = false

function aDuContenu(num) {
  return getRestaurantsRegion(num).length > 0 || getBarsRegion(num).length > 0
}

export async function generateStaticParams() {
  const regions = getRegionsWithCounts().filter((r) => aDuContenu(r.num))
  return ['fr', 'en'].flatMap((lang) => regions.map((r) => ({ lang, region: String(r.num) })))
}

export async function generateMetadata({ params }) {
  const { lang, region } = await params
  const r = getRegion(region)
  if (!r) return {}
  const nom = r[`nom_${lang}`] ?? r.nom_en ?? r.nom_fr
  return {
    title: `${libellesRestos(lang).pageTitre(nom)} — J'aime le Québec`,
    alternates: getAlternates(`/activites/${region}/restaurants`, lang),
  }
}

export default async function RestaurantsRegion({ params }) {
  const { lang, region } = await params
  if (!LANGS.includes(lang)) notFound()
  const r = getRegion(region)
  if (!r) notFound()
  const groupes = getRestaurantsRegion(r.num)
  const bars = getBarsRegion(r.num)
  if (groupes.length === 0 && bars.length === 0) notFound()
  const L = libellesRestos(lang)
  const nom = r[`nom_${lang}`] ?? r.nom_en ?? r.nom_fr
  const total = groupes.reduce((n, g) => n + g.items.length, 0) + bars.length

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <Link href={`/${lang}/activites/${r.num}`} className="inline-block text-sm text-quebec-blue hover:underline mb-4">
        {L.retour(nom)}
      </Link>
      <p className="text-xs font-bold text-quebec-blue uppercase tracking-widest mb-1">{L.surtitre}</p>
      <h1 className="font-display text-3xl md:text-4xl font-bold text-gray-900">{L.pageTitre(nom)}</h1>
      <p className="mt-2 text-sm text-gray-600 max-w-2xl">{L.intro(total)}</p>
      <p className="mt-1 mb-8 text-xs text-gray-500 max-w-2xl">{L.note}</p>

      {bars.length > 0 && (
        <section className="mb-10">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold text-gray-900 mb-4 pb-3 border-b border-gray-100">
            <span>🍺</span> {L.bars}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {bars.map((b) => (
              <div key={b.nom} className="rounded-2xl border border-purple-200 bg-purple-50 p-4 flex flex-col gap-1">
                <p className="text-sm font-semibold text-gray-800 leading-snug">{b.nom}</p>
                {b.ville && <p className="text-xs text-gray-500">{b.ville}</p>}
                <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1">
                  {b.slug && (
                    <Link href={`/${lang}/etab/${b.slug}`} className="text-xs text-quebec-blue hover:underline font-medium">
                      {L.voirFiche} →
                    </Link>
                  )}
                  <a href={lienMaps(b.nom, b.ville)} target="_blank" rel="noopener noreferrer" className="text-xs text-quebec-blue hover:underline font-medium">
                    🗺️ Google Maps
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {groupes.length > 0 && (
        <div className="flex flex-col gap-10">
          {groupes.map(({ ville, items }) => (
            <section key={ville}>
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-gray-900 mb-4 pb-3 border-b border-gray-100">
                <span>🍽️</span> {ville}
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((resto) => {
                  const web = lienWeb(resto.web)
                  const type = typeResto(resto, lang)
                  return (
                    <div key={`${resto.nom}-${ville}`} className="rounded-2xl border border-orange-200 bg-orange-50 p-4 flex flex-col gap-0.5">
                      <p className="text-sm font-semibold text-gray-800 leading-snug">{resto.nom}</p>
                      {type && <p className="text-xs text-gray-500">{type}</p>}
                      <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1">
                        {resto.tel && (
                          <a href={`tel:${resto.tel.replace(/\s/g, '')}`} className="text-xs text-gray-600 hover:text-quebec-blue transition-colors">
                            ☎ {resto.tel}
                          </a>
                        )}
                        {web && (
                          <a href={web} target="_blank" rel="noopener noreferrer" className="text-xs text-quebec-blue hover:underline font-medium">
                            🌐 {L.site}
                          </a>
                        )}
                        <a href={lienMaps(resto.nom, ville)} target="_blank" rel="noopener noreferrer" className="text-xs text-quebec-blue hover:underline font-medium">
                          🗺️ Google Maps
                        </a>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
