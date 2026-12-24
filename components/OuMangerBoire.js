import Link from 'next/link'
import { lienWeb, lienMaps } from '@/lib/restaurantsRegion'
import { libellesRestos, typeResto } from '@/lib/restosLibelles'

// Bloc « Où manger et boire à proximité » des fiches /sites/[slug] :
// restaurants (restaurants_proximite) et bars du thème « Bars et vie nocturne ».
export default function OuMangerBoire({ lang, restaurants = [], bars = [], villeFiche, regionHref }) {
  if (restaurants.length === 0 && bars.length === 0) return null
  const L = libellesRestos(lang)

  return (
    <section className="mb-12">
      <h2 className="flex items-center gap-2 font-display text-xl font-bold text-gray-900 mb-5 pb-3 border-b border-gray-100">
        <span>🍽️</span> {L.titreFiche}
      </h2>

      {restaurants.length > 0 && (
        <>
          {bars.length > 0 && <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">{L.restos}</p>}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {restaurants.map((r, i) => {
              const web = lienWeb(r.web)
              const type = typeResto(r, lang)
              const autreVille = r.ville && r.ville !== villeFiche ? r.ville : null
              return (
                <div key={`${r.nom}-${i}`} className="rounded-2xl border border-orange-200 bg-orange-50 p-4 flex flex-col gap-0.5">
                  <p className="text-sm font-semibold text-gray-800 leading-snug">{r.nom}</p>
                  {(type || r.dist_km != null) && (
                    <p className="text-xs text-gray-500">
                      {[type, autreVille, r.dist_km != null ? `${r.dist_km} km` : null].filter(Boolean).join(' · ')}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1">
                    {r.tel && (
                      <a href={`tel:${r.tel.replace(/\s/g, '')}`} className="text-xs text-gray-600 hover:text-quebec-blue transition-colors">
                        ☎ {r.tel}
                      </a>
                    )}
                    {web && (
                      <a href={web} target="_blank" rel="noopener noreferrer" className="text-xs text-quebec-blue hover:underline font-medium">
                        🌐 {L.site}
                      </a>
                    )}
                    <a href={lienMaps(r.nom, r.ville ?? villeFiche)} target="_blank" rel="noopener noreferrer" className="text-xs text-quebec-blue hover:underline font-medium">
                      🗺️ Google Maps
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}

      {bars.length > 0 && (
        <>
          <p className={`text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 ${restaurants.length > 0 ? 'mt-6' : ''}`}>{L.bars}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {bars.map((b) => (
              <div key={b.nom} className="rounded-2xl border border-purple-200 bg-purple-50 p-4 flex flex-col gap-1">
                <p className="text-sm font-semibold text-gray-800 leading-snug">🍺 {b.nom}</p>
                {b.dist_km != null && <p className="text-xs text-gray-500">{b.dist_km} km</p>}
                {b.slug && (
                  <Link href={`/${lang}/etab/${b.slug}`} className="text-xs text-quebec-blue hover:underline font-medium">
                    {L.voirFiche} →
                  </Link>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {regionHref && (
        <Link href={regionHref} className="inline-block mt-5 text-sm font-semibold text-quebec-blue hover:underline">
          {L.voirRegion}
        </Link>
      )}
    </section>
  )
}
