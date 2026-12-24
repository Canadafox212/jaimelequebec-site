'use client'
import { Suspense, useMemo } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import FilterBar from '@/components/FilterBar'
import RegionAvisBanner from '@/components/RegionAvisBanner'
import RegionDescription from '@/components/RegionDescription'
import SitesViewContainer from '@/components/SitesViewContainer'

function norm(str) {
  return (str ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
}

// Les filtres s'appliquent côté client : la page est statique (HTML complet, non filtré),
// et l'URL (?region=…&theme=…&chien=1…) pilote l'affichage après hydratation.
function Browser({ sp, lang, t, regions, themes, themesDisponibles, attractions, catToTheme, preciseByRegion, regionsDesc, petMap, pmrMap, viatorHref, boutonsPartenaires }) {
  const get = (k) => sp.get(k)

  const regionNum   = get('region') ? Number(get('region')) : null
  const themeId     = get('theme') ?? null
  const saison      = get('saison') ?? null
  const query       = get('q')?.trim() || null
  const categorie   = get('categorie') ?? null
  const initialView = get('view') === 'map' ? 'map' : null
  const chienOnly   = get('chien') === '1'
  const pmrOnly     = get('pmr') === '1'

  const filtered = useMemo(() => {
    const q = query ? norm(query) : null
    return attractions.filter((a) => {
      if (regionNum && a.rn !== regionNum) return false
      if (themeId && a.th !== themeId) return false
      if (saison === 'ete' && !a.ete) return false
      if (saison === 'hiver' && !a.hiver) return false
      if (q && !a.s.includes(q)) return false
      if (chienOnly && !a.chien) return false
      if (pmrOnly && !a.pmr) return false
      return true
    })
  }, [attractions, regionNum, themeId, saison, query, chienOnly, pmrOnly])

  const viewList = useMemo(() => filtered.map((a) => a.card), [filtered])

  const displayThemes = useMemo(() => {
    const base = regionNum ? attractions.filter((a) => a.rn === regionNum) : attractions
    // Thèmes qui ont du contenu dans /activites (pour la région choisie, sinon dans au moins une région).
    // Un bouton gris (0 lieu dans l'annuaire) n'est affiché que s'il mène à une page non vide.
    const avecActivites = new Set(regionNum
      ? (preciseByRegion[regionNum] ?? [])
      : Object.values(preciseByRegion).flat())
    return themes
      .map((th) => ({ theme: th, count: base.filter((a) => a.th === th.id).length }))
      .filter(({ theme, count }) =>
        count > 0 || avecActivites.has(theme.id) || (theme.id === 'hebergement' && !!regionNum))
      .sort((a, b) => b.count - a.count)
  }, [attractions, themes, regionNum, preciseByRegion])

  const regionGeo = regionNum ? regions.find((r) => r.num === regionNum) : null
  const regionDescText = regionNum ? (regionsDesc[String(regionNum)] ?? null) : null

  // Pont vers les activités
  let bridge = null
  {
    let resolvedThemeId = themeId
    if (!resolvedThemeId && categorie) resolvedThemeId = catToTheme[categorie] ?? null
    if (resolvedThemeId || regionNum) {
      const theme = resolvedThemeId ? themes.find((th) => th.id === resolvedThemeId) : null
      const region = regionNum ? regions.find((r) => r.num === regionNum) : null
      const regionNom = region ? (region[`nom_${lang}`] ?? region.nom_en ?? region.nom_fr) : null
      const precise = !!(theme && region && (preciseByRegion[region.num] ?? []).includes(resolvedThemeId))
      bridge = {
        resolvedThemeId,
        href: precise
          ? `/${lang}/activites/${region.num}/${resolvedThemeId}`
          : region ? `/${lang}/activites/${region.num}` : `/${lang}/activites`,
      }
    }
  }

  function toggleHref(key) {
    const params = new URLSearchParams()
    for (const k of ['region', 'theme', 'saison', 'q', 'chien', 'pmr', 'view']) {
      if (k !== key && sp.get(k)) params.set(k, sp.get(k))
    }
    if (!(key === 'chien' ? chienOnly : pmrOnly)) params.set(key, '1')
    const qs = params.toString()
    return `/${lang}/sites${qs ? `?${qs}` : ''}`
  }

  const regionNomCourant = regionGeo ? (regionGeo[`nom_${lang}`] ?? regionGeo.nom_en ?? regionGeo.nom_fr) : null

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 py-8">

        {regionNum && (regionDescText || regionGeo) && (
          <div className="mb-6">
            {regionDescText && <RegionDescription text={regionDescText} lang={lang} />}
            {regionGeo?.lat && regionGeo?.lng && (() => {
              const z = Math.round(regionGeo.zoom ?? 8)
              const d = Math.min(6, Math.max(0.2, 1.5 / Math.pow(2, z - 9)))
              const dLat = d * 0.6
              const bbox = `${(regionGeo.lng - d).toFixed(3)}%2C${(regionGeo.lat - dLat).toFixed(3)}%2C${(regionGeo.lng + d).toFixed(3)}%2C${(regionGeo.lat + dLat).toFixed(3)}`
              const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${regionGeo.lat}%2C${regionGeo.lng}`
              return (
                <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm h-44 w-full">
                  <iframe src={mapSrc} width="100%" height="100%" style={{ border: 'none' }} title={`Carte — ${regionNomCourant}`} loading="lazy" />
                </div>
              )
            })()}
          </div>
        )}

        <FilterBar lang={lang} t={t} filtres={{ regions }} themes={themesDisponibles} currentRegion={get('region') ?? undefined} currentTheme={themeId} currentSaison={saison} currentQuery={query} hideTheme hideSaison />

        {displayThemes.length > 0 && (
          <div className="mb-6">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
              {lang === 'fr' ? 'Explorer par activité' : 'Browse by activity'}
            </p>
            <div className="flex flex-wrap gap-2">
              {displayThemes.map(({ theme, count }) => {
                const nom = theme[`nom_${lang}`] ?? theme.nom_en ?? theme.nom_fr
                const inAnnuaire = count > 0
                // Hébergement : pas de lieux dans le thème, on mène à la page des hébergements de la région
                const href = inAnnuaire
                  ? regionNum ? `/${lang}/sites?region=${regionNum}&theme=${theme.id}` : `/${lang}/sites?theme=${theme.id}`
                  : theme.id === 'hebergement' && regionNum ? `/${lang}/activites/${regionNum}/hebergements`
                  : regionNum ? `/${lang}/activites/${regionNum}/${theme.id}` : `/${lang}/activites/tout?theme=${theme.id}`
                return (
                  <Link
                    key={theme.id}
                    href={href}
                    prefetch={false}
                    className={`inline-flex items-center gap-1.5 border text-sm font-medium px-3 py-1.5 rounded-full transition-colors shadow-sm ${
                      inAnnuaire
                        ? 'bg-white border-gray-200 hover:border-quebec-blue hover:text-quebec-blue text-gray-700'
                        : 'bg-gray-50 border-gray-200 hover:border-gray-400 text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    <span>{theme.emoji}</span>
                    <span>{nom}</span>
                    {inAnnuaire ? <span className="text-xs text-gray-400">{count}</span> : <span className="text-xs text-gray-300">→</span>}
                  </Link>
                )
              })}
            </div>
          </div>
        )}

        <div className="mb-4">
          <Link
            href={toggleHref('chien')}
            prefetch={false}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
              chienOnly ? 'bg-green-600 text-white border-green-600 hover:bg-green-700' : 'bg-white text-gray-600 border-gray-300 hover:border-green-500 hover:text-green-700'
            }`}
          >
            🐕 {lang === 'fr' ? 'Avec mon chien' : 'Dog-friendly only'}
            {chienOnly && <span className="text-green-200 text-xs">✕</span>}
          </Link>
        </div>

        <div className="mb-4 -mt-2">
          <Link
            href={toggleHref('pmr')}
            prefetch={false}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
              pmrOnly ? 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700' : 'bg-white text-gray-600 border-gray-300 hover:border-blue-500 hover:text-blue-700'
            }`}
          >
            ♿ {lang === 'fr' ? 'Accessibilité PMR (Kéroul)' : 'Wheelchair accessible (Kéroul)'}
            {pmrOnly && <span className="text-blue-200 text-xs">✕</span>}
          </Link>
        </div>

        {query && (
          <p className="text-sm text-gray-600 mb-2">{t.list.results_for} « {query} »</p>
        )}

        <p className="text-sm text-gray-500 mb-4">{filtered.length} {t.list.results}</p>

        {regionNum && regionNomCourant && (
          <RegionAvisBanner regionNum={regionNum} nom={regionNomCourant} resultCount={filtered.length} lang={lang} />
        )}

        {filtered.length < 4 && (regionNum || themeId) && bridge && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 mb-6 text-sm text-amber-800">
            {lang === 'fr' ? `Peu de sites principaux correspondent à ce filtre. Consultez ` : `Few main sites match this filter. Check `}
            <Link href={bridge.href} className="font-bold underline hover:text-amber-900">
              {lang === 'fr' ? 'les activités et expériences' : 'activities and experiences'}
            </Link>
            {lang === 'fr' ? ' pour plus de résultats.' : ' for more results.'}
          </div>
        )}

        {boutonsPartenaires}

        <SitesViewContainer
          attractions={viewList}
          lang={lang}
          t={t}
          initialView={initialView}
          petMap={petMap}
          pmrMap={pmrMap}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 pb-12">
        <div className="bg-gradient-to-r from-emerald-700 to-teal-700 text-white py-12 px-4 rounded-2xl text-center">
          <p className="text-xs font-bold text-emerald-200 uppercase tracking-widest mb-2">
            {lang === 'fr' ? 'Envie d\'une visite guidée ?' : 'Looking for a guided tour?'}
          </p>
          <h2 className="text-2xl font-bold mb-3">
            {lang === 'fr' ? 'Explorez le Québec avec un guide local' : 'Explore Québec with a local guide'}
          </h2>
          <p className="text-emerald-100 mb-6">
            {lang === 'fr'
              ? 'Visites guidées, excursions et expériences inoubliables — réservez facilement via Viator.'
              : 'Guided tours, excursions and unforgettable experiences — book easily via Viator.'}
          </p>
          <a href={viatorHref} target="_blank" rel="noopener sponsored"
            className="inline-block bg-white text-emerald-700 font-bold px-8 py-3 rounded-full hover:bg-emerald-50 transition-colors shadow-lg text-sm">
            {lang === 'fr' ? 'Voir les visites guidées →' : 'Browse guided tours →'}
          </a>
        </div>
      </div>
    </>
  )
}

function WithParams(props) {
  const sp = useSearchParams()
  return <Browser {...props} sp={sp} />
}

export default function SitesBrowser(props) {
  return (
    <Suspense fallback={<Browser {...props} sp={new URLSearchParams()} />}>
      <WithParams {...props} />
    </Suspense>
  )
}
