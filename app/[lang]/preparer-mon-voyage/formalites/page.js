import Link from 'next/link'
import EncadreVoyage from '@/components/EncadreVoyage'
import { LANGS, getAlternates } from '@/lib/i18n'
import { sonomadUrl } from '@/lib/affiliates'
import { getAccueilVoyage, getFormalites, BASE_RUBRIQUE } from '@/lib/preparerVoyage'

const CHEMIN = `${BASE_RUBRIQUE}/formalites`

export async function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }) {
  const { lang } = await params
  const t = getFormalites(lang)
  return {
    title: t.metaTitre,
    description: t.metaDescription,
    alternates: getAlternates(CHEMIN, lang),
  }
}

export default async function FormalitesPage({ params }) {
  const { lang } = await params
  const t = getFormalites(lang)
  const accueil = getAccueilVoyage(lang)
  const base = `/${lang}${BASE_RUBRIQUE}`

  // Liens internes du texte : adresse et code de mesure (data-clic-interne)
  const liensInternes = {
    assurance: { href: `${base}/assurance-voyage`, clic: 'voyage-formalites-vers-assurance' },
    animaux: { href: `/${lang}/animaux`, clic: 'voyage-formalites-vers-animaux' },
  }
  const classeLien = 'font-semibold text-quebec-blue underline-offset-2 hover:underline'

  const Morceaux = ({ parts }) =>
    parts.map((m, i) => {
      if (typeof m === 'string') return <span key={i}>{m}</span>
      if (m.lien) {
        const l = liensInternes[m.lien]
        return <Link key={i} href={l.href} data-clic-interne={l.clic} className={classeLien}>{m.libelle}</Link>
      }
      return <a key={i} href={m.href} target="_blank" rel="noopener" className={classeLien}>{m.libelle}</a>
    })

  const cartes = [
    { icone: 'bouclier', ...accueil.cartes.sonomad, emplacement: 'voyage-formalites-sonomad', href: sonomadUrl(lang) },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <nav aria-label={t.filAriane} className="mb-4 text-sm text-gray-500">
        <Link href={base} data-clic-interne="voyage-formalites-fil-ariane" className="hover:text-quebec-blue hover:underline">{t.filRubrique}</Link>
        <span aria-hidden="true" className="mx-2 text-gray-300">›</span>
        <span className="text-gray-700">{t.titre}</span>
      </nav>

      <h1 className="font-display text-3xl md:text-4xl font-bold text-gray-900">{t.titre}</h1>
      <p className="mt-3 mb-8 text-base text-gray-700 leading-relaxed">{t.chapeau}</p>

      {t.sections.map((s) => (
        <section key={s.titre} className="mb-7">
          <h2 className="font-display text-xl font-bold text-gray-900 mb-3 pb-2 border-b border-gray-100">{s.titre}</h2>
          <div className="flex flex-col gap-3 text-sm text-gray-700 leading-relaxed">
            {s.blocs.map((b, i) => {
              if (b.alerte) {
                return (
                  <p key={i} className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900">
                    <Morceaux parts={b.alerte} />
                  </p>
                )
              }
              if (b.ul) {
                return (
                  <ul key={i} className="flex flex-col gap-2 list-disc pl-5">
                    {b.ul.map((li, j) => <li key={j}><Morceaux parts={li} /></li>)}
                  </ul>
                )
              }
              return <p key={i}><Morceaux parts={b.p} /></p>
            })}
          </div>
        </section>
      ))}

      <EncadreVoyage titre={t.encadreTitre} cartes={cartes} lang={lang} />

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
