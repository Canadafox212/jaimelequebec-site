import { notFound } from 'next/navigation'
import SitesBrowser from '@/components/SitesBrowser'
import PreparerVisite from '@/components/PreparerVisite'
import { getAllAttractions, getFiltres, getAttractionImageSrc } from '@/lib/attractions'
import { getTaxonomie, getRegionThemes } from '@/lib/activites'
import { dicts, LANGS, getAlternates } from '@/lib/i18n'
import { locationAutoRegion, viatorUrl } from '@/lib/affiliates'
import { REGIONS_AFFILIATION } from '@/lib/regionsAffiliation'
import regionsDesc from '@/data/regions-descriptions.json'
import animauxData from '@/data/animaux.json'
import pmrData from '@/data/pmr.json'

// Page statique : tous les filtres (?region, ?theme, ?saison, ?q, ?chien, ?pmr, ?view…)
// sont appliqués côté client par <SitesBrowser>. Aucun searchParams côté serveur.
export const revalidate = false

const petMap = Object.fromEntries(
  animauxData.filter(a => a.slug_attraction).map(a => [a.slug_attraction, a.chiens])
)

export async function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }) {
  const { lang } = await params
  const t = dicts[lang]
  if (!t) notFound()
  return {
    title: `${t.list.title} — J'aime le Québec`,
    description: t.list.grand_guide_sub,
    // canonical sans paramètres, auto-référent
    alternates: getAlternates('/sites', lang),
  }
}

function norm(str) {
  return (str ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
}

export default async function AttractionsPage({ params }) {
  const { lang } = await params
  const t = dicts[lang]
  if (!t) notFound()
  const filtres = getFiltres()
  // Bouton « Location d'auto » quand l'annuaire est filtré par région (?region=) : même lien que la page de la région.
  const autoParRegion = {}
  for (const r of filtres.regions) {
    const lien = locationAutoRegion({ num: r.num, lang, sid: `sites-boutons-auto-${REGIONS_AFFILIATION[r.num]?.code ?? r.num}` })
    if (lien) autoParRegion[r.num] = { href: lien.href, expedia: !!lien.expedia }
  }
  const all = getAllAttractions()
  const tax = getTaxonomie()

  const themeOf = (a) => {
    const cat = a.fr?.categorie_thematique
    const id = cat ? (tax.categories[cat] ?? null) : null
    return id ? tax.themes.find((th) => th.id === id) ?? null : null
  }
  const saisonMatch = (a, sel) => {
    const theme = themeOf(a)
    if (theme) return theme.saison === sel || theme.saison === 'les_deux'
    return (a.activites?.[sel]?.length ?? 0) > 0
  }

  // Données allégées + champs pré-calculés pour le filtrage client
  const attractions = all.map((a) => {
    const theme = themeOf(a)
    const tr = a[lang]
    const titre  = tr ? norm(tr.titre)  : (lang === 'fr' ? norm(a.fr?.titre)  : norm(a.en?.title))
    const resume = tr ? norm(tr.resume) : (lang === 'fr' ? norm(a.fr?.resume) : norm(a.en?.summary))
    return {
      rn: a.localisation.region_num ?? null,
      th: theme?.id ?? null,
      ete: saisonMatch(a, 'ete'),
      hiver: saisonMatch(a, 'hiver'),
      chien: ['OUI', 'PARTIEL'].includes(petMap[a.slug]),
      pmr: !!pmrData[a.slug],
      s: [titre, resume, norm(a.localisation?.region_touristique), norm(a.localisation?.ville)].join('\u0001'),
      card: {
        id: a.id,
        slug: a.slug,
        _imageSrc: getAttractionImageSrc(a.slug),
        fr: a.fr ? { titre: a.fr.titre, resume: a.fr.resume, categorie_thematique: a.fr.categorie_thematique } : undefined,
        en: a.en ? { title: a.en.title, summary: a.en.summary, theme_category: a.en.theme_category } : undefined,
        localisation: {
          region_touristique: a.localisation?.region_touristique,
          latitude: a.localisation?.latitude ?? null,
          longitude: a.localisation?.longitude ?? null,
        },
      },
    }
  })

  const slimTheme = (th) => {
    const o = { id: th.id, emoji: th.emoji, saison: th.saison }
    for (const k of Object.keys(th)) if (k.startsWith('nom_')) o[k] = th[k]
    return o
  }
  const themes = tax.themes.map(slimTheme)
  const presents = new Set(attractions.map((a) => a.th).filter(Boolean))
  const themesDisponibles = themes.filter((th) => presents.has(th.id))

  // Résolution ?categorie= (fr, en ou nom FR) → id de thème, même priorité qu'avant
  const cats = filtres.categories_thematiques
  const catToTheme = {}
  for (const [k, v] of Object.entries(tax.categories)) catToTheme[k] = v
  cats.en.forEach((en, i) => { const v = tax.categories[cats.fr[i]]; if (v && !(en in catToTheme)) catToTheme[en] = v })
  cats.fr.forEach((fr) => { const v = tax.categories[fr]; if (v && !(fr in catToTheme)) catToTheme[fr] = v })

  // Pour le « pont » : thèmes réellement disponibles par région dans /activites
  const preciseByRegion = {}
  for (const r of filtres.regions) {
    const { ete, hiver } = getRegionThemes(r.num)
    preciseByRegion[r.num] = [...new Set([...ete, ...hiver].map((x) => x.theme.id))]
  }

  const descByRegion = {}
  for (const [k, v] of Object.entries(regionsDesc)) descByRegion[k] = v?.[lang] ?? v?.fr ?? null

  return (
    <>
      <div className="bg-gradient-to-r from-quebec-navy to-quebec-blue text-white py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-bold text-blue-300 uppercase tracking-widest mb-2">
            {t.list.grand_guide}
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-1">{t.list.title}</h1>
          <p className="text-blue-200 text-lg">
            {t.list.grand_guide_sub}
          </p>
        </div>
      </div>

      <SitesBrowser
        lang={lang}
        t={t}
        regions={filtres.regions}
        themes={themes}
        themesDisponibles={themesDisponibles}
        attractions={attractions}
        catToTheme={catToTheme}
        preciseByRegion={preciseByRegion}
        regionsDesc={descByRegion}
        petMap={petMap}
        pmrMap={pmrData}
        viatorHref={viatorUrl(lang, 'sites')}
        boutonsPartenaires={<PreparerVisite lang={lang} toutQuebec autoParRegion={autoParRegion} />}
      />
    </>
  )
}
