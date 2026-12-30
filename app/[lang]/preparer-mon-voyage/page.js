import Link from 'next/link'
import Image from 'next/image'
import EncadreVoyage from '@/components/EncadreVoyage'
import FormulaireClub from '@/components/FormulaireClub'
import { LANGS, getAlternates } from '@/lib/i18n'
import { bookingSearchUrl, cjExpediaUrl, discovercarsUrl, expediaAutosUrl, withSid, sonomadUrl, EXPEDIA_FORFAIT_MONTREAL } from '@/lib/affiliates'
import { getAccueilVoyage, BASE_RUBRIQUE } from '@/lib/preparerVoyage'

// Image des prises (le texte de l'image est en français). Légende sous l'image sur les pages non françaises ;
// texte alternatif anglais pour toutes les langues autres que le français.
const PRISES = {
  fr: { alt: 'Prises électriques au Québec : type A à 2 broches et type B à 3 broches, 120 V, 60 Hz', legende: null },
  en: {
    alt: 'Electrical outlets in Québec: type A (2 prongs) and type B (3 prongs), 120 V, 60 Hz',
    legende: 'Type A: 2 prongs · Type B: 3 prongs · 120 V, 60 Hz',
  },
}

export async function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }) {
  const { lang } = await params
  const t = getAccueilVoyage(lang)
  return {
    title: t.metaTitre,
    description: t.metaDescription,
    alternates: getAlternates(BASE_RUBRIQUE, lang),
  }
}

export default async function PreparerMonVoyagePage({ params }) {
  const { lang } = await params
  const t = getAccueilVoyage(lang)
  const base = `/${lang}${BASE_RUBRIQUE}`
  // Liens internes des listes : adresse et code de mesure (data-clic-interne)
  const liensInternes = {
    planifier: { href: `/${lang}/planifier`, clic: 'voyage-accueil-vers-planifier' },
    animaux: { href: `/${lang}/animaux`, clic: 'voyage-accueil-vers-animaux' },
    assurance: { href: `${base}/assurance-voyage`, clic: 'voyage-accueil-liste-assurance' },
    auto: { href: `${base}/auto-et-conduite`, clic: 'voyage-accueil-distances-auto' },
  }
  const classeLien = 'font-semibold text-quebec-blue underline-offset-2 hover:underline'
  const LigneAvecLien = ({ c }) => (
    <>
      {c.morceaux && c.morceaux.map((m, i) => (
        typeof m === 'string'
          ? <span key={i}>{m}</span>
          : <a key={i} href={m.href} target="_blank" rel="noopener" className={classeLien}>{m.libelle}</a>
      ))}
      {c.debut}
      {c.lien && (
        <Link href={liensInternes[c.lien].href} data-clic-interne={liensInternes[c.lien].clic} className={classeLien}>{c.libelle}</Link>
      )}
      {c.href && (
        <a href={c.href} target="_blank" rel="noopener" className={classeLien}>{c.libelle}</a>
      )}
      {c.fin}
      {c.lien2 && (
        <Link href={liensInternes[c.lien2].href} data-clic-interne={liensInternes[c.lien2].clic} className={classeLien}>{c.libelle2}</Link>
      )}
      {c.fin2}
    </>
  )

  const expediaBase = EXPEDIA_FORFAIT_MONTREAL || (lang === 'fr' ? 'https://www.expedia.ca/fr' : 'https://www.expedia.ca')

  const cartes = [
    { icone: 'bouclier', ...t.cartes.sonomad, emplacement: 'voyage-accueil-sonomad', href: sonomadUrl(lang) },
    { icone: 'avion',    ...t.cartes.expedia, emplacement: 'voyage-accueil-expedia', href: withSid(cjExpediaUrl(expediaBase), 'voyage-accueil-expedia') },
    {
      icone: 'auto', titre: t.cartes.auto.titre, texte: t.cartes.auto.texte,
      boutons: [
        { bouton: t.cartes.auto.boutonDc, href: discovercarsUrl('yul', lang), emplacement: 'voyage-accueil-auto' },
        { bouton: t.cartes.auto.boutonExpedia, href: expediaAutosUrl('Montréal', 'voyage-accueil-auto-expedia'), emplacement: 'voyage-accueil-auto-expedia', expedia: true },
      ],
    },
    { icone: 'hotel',    ...t.cartes.hotel,   emplacement: 'voyage-accueil-hotel',   href: withSid(bookingSearchUrl('Montréal', lang), 'voyage-accueil-hotel') },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="font-display text-3xl md:text-4xl font-bold text-gray-900">{t.titre}</h1>
      <p className="mt-3 mb-8 text-base text-gray-700 leading-relaxed">{t.chapeau}</p>

      <EncadreVoyage titre={t.encadreTitre} cartes={cartes} lang={lang} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
        {t.sousPages.map((p) => (
          <Link
            key={p.cle}
            href={`${base}/${p.slug}`}
            data-clic-interne={`voyage-accueil-vers-${p.cle}`}
            className="group rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-quebec-blue hover:shadow-md"
          >
            <span className="block text-base font-semibold text-quebec-navy">{p.titre} <span aria-hidden="true" className="text-slate-300 group-hover:text-quebec-blue">→</span></span>
            <span className="mt-1 block text-sm text-slate-500">{p.texte}</span>
          </Link>
        ))}
      </div>

      <section className="mb-8">
        <h2 className="font-display text-xl font-bold text-gray-900 mb-3 pb-2 border-b border-gray-100">{t.avantTitre}</h2>
        <ul className="flex flex-col gap-2">
          {t.avant.map((c, i) => (
            <li key={i} className="flex gap-2 text-sm text-gray-700">
              <span aria-hidden="true" className="text-quebec-blue">✓</span>
              <span>
                <LigneAvecLien c={c} />
                {c.alerte && (
                  <span className="mt-2 block rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                    {c.alerte}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mb-8">
        <FormulaireClub lang={lang} compacte />
      </div>

      <section className="mb-8">
        <h2 className="font-display text-xl font-bold text-gray-900 mb-3 pb-2 border-b border-gray-100">{t.surPlaceTitre}</h2>
        <ul className="flex flex-col gap-2 list-disc pl-5">
          {t.surPlace.map((c, i) => (
            <li key={i} className="text-sm text-gray-700">
              {c.illustration === 'prises' ? (
                <>
                  <LigneAvecLien c={c} />
                  <figure className="mt-3 mb-2 flex flex-col items-center text-center">
                    <Image
                      src="/images/preparer-voyage/prises-nord-americaines.png"
                      alt={(lang === 'fr' ? PRISES.fr : PRISES.en).alt}
                      width={222}
                      height={100}
                      className="h-auto w-full max-w-[222px]"
                    />
                    {lang !== 'fr' && (
                      <figcaption className="mt-1.5 text-xs text-gray-500">{PRISES.en.legende}</figcaption>
                    )}
                  </figure>
                </>
              ) : (
                <LigneAvecLien c={c} />
              )}
            </li>
          ))}
        </ul>
      </section>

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
