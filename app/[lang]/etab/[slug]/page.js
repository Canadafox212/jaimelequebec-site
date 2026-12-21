import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getDictionary } from '@/lib/i18n'
import { getActivityPhotoSrc, getAllAttractions } from '@/lib/attractions'
import { bookingVilleResultatsUrl } from '@/lib/affiliates'
import PreparerVisite from '@/components/PreparerVisite'
import { findEtablissement } from '@/lib/activites'
import { allEtabSlugs, etabNomFromSlug } from '@/lib/etabSlugs'
import { pageSepaqParcOuReserve } from '@/lib/sepaq'
import { getAlternates } from '@/lib/i18n'
import servicesData from '@/data/services.json'

// Pré-génération : fr + en seulement. Les 7 autres langues sont générées à la
// première visite puis gardées en cache jusqu'au prochain déploiement.
export const dynamicParams = true
export const revalidate = false

export async function generateStaticParams() {
  return ['fr', 'en'].flatMap((lang) => allEtabSlugs().map((slug) => ({ lang, slug })))
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params
  const nom = etabNomFromSlug(slug)
  if (!nom) return {}
  return {
    title: nom.trim(),
    alternates: getAlternates(`/etab/${slug}`, lang),
  }
}

// Ville servant au cadre « Préparer votre visite » : ville du lieu parent (déjà affichée en en-tête).
// Quelques lieux parents couvrent un trajet (« de Montréal à Québec », « Cantons-de-l'Est et Québec ») :
// pas de ville unique, le cadre passe alors à la version « tout le Québec ».
function villeUnique(ville) {
  if (!ville) return null
  if (/^(de|du|des)\s.+\s(à|a)\s/i.test(ville) || /\set\s/i.test(ville)) return null
  return ville
}

// Coordonnées d'un lieu de la même ville (pour le pôle DiscoverCars le plus proche).
function coordsVille(ville) {
  const a = getAllAttractions().find((x) => x.localisation?.ville === ville && x.localisation?.latitude != null)
  return a ? { lat: a.localisation.latitude, lng: a.localisation.longitude } : { lat: null, lng: null }
}

function mapsUrl(nom, place) {
  return `https://www.google.com/maps?q=${encodeURIComponent(`"${nom}" ${place} Québec`)}&t=h`
}

export default async function EtabPage({ params }) {
  const { lang, slug } = await params
  const t = getDictionary(lang)
  if (!t) notFound()

  const nom = etabNomFromSlug(slug)
  if (!nom) notFound()
  const info = findEtablissement(nom)
  // Infos de contact depuis services.json (lookup par nom exact)
  const svc = servicesData[nom] ?? null
  // Ville de la fiche : champ « ville » de services.json s'il existe, sinon ville du lieu parent le plus proche
  const villeFiche = svc?.ville ?? info?.ville ?? null
  const place = villeFiche ?? info?.region ?? 'Québec'
  const labels = [...new Set([info?.type, ...(info?.labels ?? [])].filter(Boolean))]
  const site = ''
  const vis = svc?.visibilite ?? {}
  const adresse = (vis.adresse !== false && svc?.adresse) ? svc.adresse : null
  const telephone = (vis.telephone !== false && svc?.telephone) ? svc.telephone : null
  const siteWeb = svc?.site_web ?? site ?? null

  // Cherche la photo de chaque label (server-side — existsSync autorisé ici)
  const withPhoto = []
  const withoutPhoto = []
  for (const label of labels) {
    const src = getActivityPhotoSrc(label)
    if (src) withPhoto.push({ label, src })
    else withoutPhoto.push(label)
  }

  const maps = mapsUrl(nom, place)

  // Cadre « Préparer votre visite » (même composant que les pages /sites/)
  const villeCadre = villeUnique(villeFiche)
  const { lat, lng } = villeCadre ? coordsVille(villeCadre) : { lat: null, lng: null }
  // Suivi : visite-<type>-etab-<slug>, raccourci pour rester sous 64 caractères (sid CJ)
  const slugSuivi = `etab-${slug}`.slice(0, 50).replace(/-+$/, '')

  return (
    <>
      {/* ── EN-TÊTE ──────────────────────────────────────────────────────── */}
      <div className="bg-gradient-to-r from-quebec-navy to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 py-10">
          <Link
            href={`/${lang}/activites`}
            className="text-sm text-blue-300 hover:text-white transition-colors mb-4 inline-block"
          >
            {t.etab.back}
          </Link>

          <h1 className="font-display text-3xl md:text-4xl font-bold leading-tight">{nom.trim()}</h1>

          {/* Infos de contact directement visibles */}
          <div className="mt-3 flex flex-col gap-1.5 text-sm">
            {adresse && (
              <p className="text-blue-100 flex items-start gap-2">
                <span className="mt-0.5" aria-hidden>📍</span>
                <span>{adresse}</span>
              </p>
            )}
            {!adresse && place && (
              <p className="text-blue-200 flex items-center gap-2">
                <span aria-hidden>📍</span>
                <span>{place}</span>
              </p>
            )}
            {telephone && (
              <a href={`tel:${telephone.replace(/\s/g, '')}`} className="text-blue-100 hover:text-white flex items-center gap-2 transition-colors">
                <span aria-hidden>📞</span>
                <span>{telephone}</span>
              </a>
            )}
            {siteWeb && (
              <a href={siteWeb} target="_blank" rel="noopener noreferrer" className="text-blue-100 hover:text-white flex items-center gap-2 transition-colors truncate">
                <span aria-hidden>🌐</span>
                <span className="truncate">{siteWeb.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* ── GRILLE D'ACTIVITÉS ───────────────────────────────────────────── */}
      <div className="max-w-4xl mx-auto px-4 py-10">
        {villeCadre ? (
          <PreparerVisite
            slug={slugSuivi}
            ville={villeCadre}
            lat={lat}
            lng={lng}
            region={info?.region}
            lang={lang}
            hotelHref={bookingVilleResultatsUrl(villeCadre, lang)}
            activitesHref={pageSepaqParcOuReserve(siteWeb)}
          />
        ) : (
          <PreparerVisite lang={lang} toutQuebec />
        )}

        {withPhoto.length > 0 ? (
          <>
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">
              {t.etab.activities_title}
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {withPhoto.map(({ label, src }) => (
                <div
                  key={label}
                  className="rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <div className="relative h-32">
                    <Image
                      src={src}
                      alt={label}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                    />
                  </div>
                  <p className="text-xs font-semibold text-gray-700 px-2 py-2 text-center leading-snug">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="text-gray-500 text-center py-10">{t.etab.no_photos}</p>
        )}

        {/* Labels sans photo */}
        {withoutPhoto.length > 0 && (
          <div className="mt-8">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
              {t.etab.other_activities}
            </h3>
            <div className="flex flex-wrap gap-2">
              {withoutPhoto.map((l) => (
                <span
                  key={l}
                  className="bg-gray-100 text-gray-600 text-xs font-medium px-3 py-1 rounded-full"
                >
                  {l}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Boutons répétés en bas pour mobile */}
        <div className="flex flex-wrap gap-3 mt-10 pt-8 border-t border-gray-100">
          {siteWeb && (
            <a
              href={siteWeb}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-quebec-blue text-white font-bold px-5 py-2.5 rounded-full text-sm hover:bg-blue-800 transition-colors"
            >
              🌐 {t.etab.official_site}
            </a>
          )}
          <a
            href={maps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 font-bold px-5 py-2.5 rounded-full text-sm hover:border-quebec-blue hover:text-quebec-blue transition-colors"
          >
            🗺️ Google Maps
          </a>
        </div>
      </div>
    </>
  )
}
