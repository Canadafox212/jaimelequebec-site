import { notFound, permanentRedirect } from 'next/navigation'
import AttractionCard from '@/components/AttractionCard'
import ThemeSeasonView from '@/components/ThemeSeasonView'
import AvisSection from '@/components/AvisSection'
import ViatorWidget from '@/components/ViatorWidget'
import LiensViatorSorties, { REGIONS_BALEINES } from '@/components/LiensViatorSorties'
import { getRegion, getTheme, getRegionThemeResults, getRegions, getRegionThemeList } from '@/lib/activites'
import { dicts, LANGS, getAlternates } from '@/lib/i18n'

// Pré-génération : fr + en. Les autres langues sont générées à la première visite
// puis gardées en cache jusqu'au prochain déploiement.
export const dynamicParams = true
export const revalidate = false

export async function generateStaticParams() {
  const out = []
  for (const r of getRegions()) {
    for (const x of getRegionThemeList(String(r.num))) {
      const id = x.theme?.id ?? x.id
      if (id) for (const lang of ['fr', 'en']) out.push({ lang, region: String(r.num), theme: id })
    }
  }
  return out
}

export async function generateMetadata({ params }) {
  const { lang, region, theme } = await params
  const r = getRegion(region)
  const th = getTheme(theme)
  if (!r || !th) return {}
  const nom = r[`nom_${lang}`] ?? r.nom_en ?? r.nom_fr
  const thNom = th[`nom_${lang}`] ?? th.nom_en ?? th.nom_fr
  return {
    title: `${thNom} · ${nom} — J'aime le Québec`,
    // canonical auto-référent, sans paramètres (?saison=… ne crée pas de doublon)
    alternates: getAlternates(`/activites/${region}/${theme}`, lang),
  }
}

export default async function ThemeResults({ params }) {
  const { lang, region, theme } = await params
  const t = dicts[lang]
  if (!t) notFound()
  // Ancien lien « Hébergement » de l'annuaire : la vraie page est /activites/<région>/hebergements
  if (theme === 'hebergement' && getRegion(region)) permanentRedirect(`/${lang}/activites/${region}/hebergements`)
  const r = getRegion(region)
  const th = getTheme(theme)
  if (!r || !th) notFound()

  const nom = r[`nom_${lang}`] ?? r.nom_en ?? r.nom_fr
  const thNom = th[`nom_${lang}`] ?? th.nom_en ?? th.nom_fr

  const seasonToggle = th.saison === 'les_deux'
  const pick = (res) => ({ selections: res.selections ?? [], etablissements: res.etablissements ?? [] })
  const base = getRegionThemeResults(region, theme, null)
  const attractions = base.attractions ?? []
  const variants = { all: pick(base) }
  if (seasonToggle) {
    variants.ete = pick(getRegionThemeResults(region, theme, 'ete'))
    variants.hiver = pick(getRegionThemeResults(region, theme, 'hiver'))
  }

  const attractionsNode = attractions.length > 0 ? (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {attractions.map((a) => (
        <AttractionCard key={a.id} attraction={a} lang={lang} t={t} />
      ))}
    </div>
  ) : null

  return (
    <>
      <ThemeSeasonView
        lang={lang} t={t} region={region} theme={theme}
        thEmoji={th.emoji} thNom={thNom} nom={nom}
        seasonToggle={seasonToggle}
        variants={variants}
        attractionsNode={attractionsNode}
        hasAttractions={attractions.length > 0}
      />
      <div className="max-w-6xl mx-auto px-4 pb-10 space-y-14">
        <LiensViatorSorties
          lang={lang}
          motoneige={theme === 'sports-hiver'}
          baleines={(theme === 'sports-nautiques' || theme === 'parcs-jardins-faune') && REGIONS_BALEINES.includes(Number(region))}
          suivi={`r${region}`}
        />
        <ViatorWidget regionNum={Number(region)} themeId={theme} lang={lang} regionNom={nom} />
        <AvisSection type="activite" cible={theme} lang={lang} />
      </div>
    </>
  )
}
