import { IllustrationPaysage, IllustrationAuto } from '@/components/PreparerVisite'
import LienAutoDates from '@/components/LienAutoDates'
import { viatorUrl, discovercarsNearestUrl, expediaAutosUrl, villeAutoExpedia } from '@/lib/affiliates'
import { REGIONS_AFFILIATION, AUTO_VILLE_REGION } from '@/lib/regionsAffiliation'

// Régions sans aucune offre d'autos Expedia (Îles-de-la-Madeleine).
const SANS_EXPEDIA = [16]

// Boutons partenaires des pages thème d'une région sans offre Viator à afficher.
// Viator et Expedia portent un identifiant de suivi par page ; DiscoverCars n'en a pas :
// tous les liens sont mesurés par data-emplacement (AffiliateTracker).
export default function BoutonsRegionTheme({ region, themeId, lang }) {
  const affil = REGIONS_AFFILIATION[region.num]
  if (!affil) return null
  const isFr = lang === 'fr'
  const emp = (partenaire) => `region-${affil.code}-${themeId}-${partenaire}`

  const villeExpedia = SANS_EXPEDIA.includes(region.num)
    ? null
    : villeAutoExpedia(AUTO_VILLE_REGION[region.num] ?? affil.viator.split(',')[0], region.lat, region.lng)?.ville

  const boutons = [
    {
      emplacement: emp('viator'),
      Icon: IllustrationPaysage,
      label: isFr ? 'Activités partenaires' : 'Partner activities',
      mention: 'via Viator',
      href: viatorUrl(lang, emp('viator'), affil.viatorDest),
    },
    {
      emplacement: emp('discovercars'),
      Icon: IllustrationAuto,
      label: isFr ? "Location d'auto" : 'Car rental',
      mention: 'via DiscoverCars',
      href: discovercarsNearestUrl(region.lat, region.lng, lang, region.nom_fr),
    },
    ...(villeExpedia ? [{
      emplacement: emp('expedia'),
      Icon: IllustrationAuto,
      label: isFr ? "Location d'auto" : 'Car rental',
      mention: 'via Expedia',
      href: expediaAutosUrl(villeExpedia, emp('expedia')),
      expedia: true,
    }] : []),
  ]

  return (
    <section>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {boutons.map((b) => { const Lien = b.expedia ? LienAutoDates : 'a'; return (
          <Lien
            key={b.emplacement}
            href={b.href}
            target="_blank"
            rel="noopener sponsored nofollow"
            data-emplacement={b.emplacement}
            className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-3 text-base font-semibold text-quebec-navy shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-quebec-blue hover:shadow-md"
          >
            <b.Icon />
            <span className="flex-1">
              {b.label}
              <span className="block text-xs font-normal text-slate-400">{b.mention}</span>
            </span>
            <span aria-hidden="true" className="hidden sm:inline pr-1 text-slate-300 transition-colors group-hover:text-quebec-blue">↗</span>
          </Lien>
        ) })}
      </div>
      <p className="mt-3 text-xs text-slate-500">
        {isFr
          ? "Liens partenaires : J'aime le Québec peut toucher une commission, sans frais pour vous."
          : "Partner links: J'aime le Québec may earn a commission at no cost to you."}
      </p>
    </section>
  )
}
