import Link from 'next/link'
import EncadreVoyage from '@/components/EncadreVoyage'
import { LANGS, getAlternates } from '@/lib/i18n'
import { cjExpediaUrl, discovercarsUrl, withSid, EXPEDIA_FORFAIT_MONTREAL, EXPEDIA_FORFAIT_QUEBEC } from '@/lib/affiliates'
import { getVols, BASE_RUBRIQUE } from '@/lib/preparerVoyage'

const CHEMIN = `${BASE_RUBRIQUE}/vols-et-aeroports`

export async function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }) {
  const { lang } = await params
  const t = getVols(lang)
  return {
    title: t.metaTitre,
    description: t.metaDescription,
    alternates: getAlternates(CHEMIN, lang),
  }
}

export default async function VolsEtAeroportsPage({ params }) {
  const { lang } = await params
  const t = getVols(lang)
  const base = `/${lang}${BASE_RUBRIQUE}`
  const h2 = 'font-display text-xl font-bold text-gray-900 mb-3 pb-2 border-b border-gray-100'

  // Expedia : accueil d'expedia.ca tant que les adresses « Vol + Hôtel » ne sont pas fournies (CJ + sid)
  const expediaAccueil = lang === 'fr' ? 'https://www.expedia.ca/fr' : 'https://www.expedia.ca'
  // Une seule carte : un bouton vers l'accueil expedia.ca tant que les deux adresses sont vides ;
  // deux boutons (Montréal, Québec) quand les deux adresses « Vol + Hôtel » sont remplies.
  const deuxAdresses = Boolean(EXPEDIA_FORFAIT_MONTREAL && EXPEDIA_FORFAIT_QUEBEC)
  const e = t.expedia
  const carteExpedia = deuxAdresses
    ? { icone: 'avion', titre: e.titre, texte: e.texte, boutons: [
        { bouton: e.boutonMontreal, href: withSid(cjExpediaUrl(EXPEDIA_FORFAIT_MONTREAL), 'voyage-vols-expedia-montreal'), emplacement: 'voyage-vols-expedia-montreal' },
        { bouton: e.boutonQuebec, href: withSid(cjExpediaUrl(EXPEDIA_FORFAIT_QUEBEC), 'voyage-vols-expedia-quebec'), emplacement: 'voyage-vols-expedia-quebec' },
      ] }
    : { icone: 'avion', titre: e.titre, texte: e.texte, bouton: e.bouton, emplacement: 'voyage-vols-expedia',
        href: withSid(cjExpediaUrl(expediaAccueil), 'voyage-vols-expedia') }
  const cartesExpedia = [carteExpedia]

  // Boutons DiscoverCars : sans sid
  const auto = {
    yul: { href: discovercarsUrl('yul', lang), emplacement: 'voyage-vols-auto-yul' },
    yqb: { href: discovercarsUrl('yqb', lang), emplacement: 'voyage-vols-auto-yqb' },
  }

  const Aeroport = ({ bloc }) => (
    <section className="mb-8">
      <h2 className={h2}>{bloc.titre}</h2>
      <ul className="flex flex-col gap-3 list-disc pl-5 text-sm text-gray-700 leading-relaxed">
        {bloc.items.map((it, i) =>
          typeof it === 'string' ? (
            <li key={i}>{it}</li>
          ) : (
            <li key={i}>
              {it.texte}{' '}
              <a
                href={auto[it.cle].href}
                target="_blank"
                rel="noopener sponsored nofollow"
                data-emplacement={auto[it.cle].emplacement}
                className="mt-1 inline-block rounded-full bg-quebec-blue px-3 py-1 text-xs font-bold text-white transition-opacity hover:opacity-90"
              >
                {it.bouton} ↗
              </a>
            </li>
          )
        )}
      </ul>
    </section>
  )

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <nav aria-label={t.filAriane} className="mb-4 text-sm text-gray-500">
        <Link href={base} data-clic-interne="voyage-vols-fil-ariane" className="hover:text-quebec-blue hover:underline">{t.filRubrique}</Link>
        <span aria-hidden="true" className="mx-2 text-gray-300">›</span>
        <span className="text-gray-700">{t.titre}</span>
      </nav>

      <h1 className="font-display text-3xl md:text-4xl font-bold text-gray-900">{t.titre}</h1>
      <p className="mt-3 mb-8 text-base text-gray-700 leading-relaxed">{t.chapeau}</p>

      <section className="mb-6">
        <h2 className={h2}>{t.choixTitre}</h2>
        <p className="text-sm text-gray-700 leading-relaxed">{t.choix}</p>
      </section>

      <EncadreVoyage cartes={cartesExpedia} lang={lang} />

      <Aeroport bloc={t.yul} />
      <Aeroport bloc={t.yqb} />

      <p className="mb-4 text-xs text-slate-500">{t.mentionAuto}</p>

      <p className="text-xs text-gray-500 mb-4">{t.verifie}</p>
      <section className="border-t border-gray-100 pt-4">
        <h2 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">{t.sourcesTitre}</h2>
        <ul className="flex flex-col gap-1">
          {t.sources.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener" className="text-sm text-quebec-blue hover:underline">
                {s.libelle} ↗
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
