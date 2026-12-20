import Link from 'next/link'
import EncadreVoyage from '@/components/EncadreVoyage'
import { LANGS, getAlternates } from '@/lib/i18n'
import { discovercarsUrl, expediaAutosUrl } from '@/lib/affiliates'
import { getAuto, BASE_RUBRIQUE } from '@/lib/preparerVoyage'

const CHEMIN = `${BASE_RUBRIQUE}/auto-et-conduite`

export async function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }) {
  const { lang } = await params
  const t = getAuto(lang)
  return {
    title: t.metaTitre,
    description: t.metaDescription,
    alternates: getAlternates(CHEMIN),
  }
}

export default async function AutoEtConduitePage({ params }) {
  const { lang } = await params
  const t = getAuto(lang)
  const base = `/${lang}${BASE_RUBRIQUE}`

  // Liens internes du texte : adresse et code de mesure (data-clic-interne)
  const liensInternes = {
    formalites: { href: `${base}/formalites`, clic: 'voyage-auto-vers-formalites' },
    planifier: { href: `/${lang}/planifier`, clic: 'voyage-auto-vers-planifier' },
  }
  const classeLien = 'font-semibold text-quebec-blue underline-offset-2 hover:underline'

  const Morceaux = ({ parts }) =>
    parts.map((m, i) => {
      if (typeof m === 'string') return <span key={i}>{m}</span>
      if (m.gras) return <strong key={i} className="text-gray-900">{m.gras}</strong>
      if (m.lien) {
        const l = liensInternes[m.lien]
        return <Link key={i} href={l.href} data-clic-interne={l.clic} className={classeLien}>{m.libelle}</Link>
      }
      return <a key={i} href={m.href} target="_blank" rel="noopener" className={classeLien}>{m.libelle}</a>
    })

  // Deux cartes à deux boutons : DiscoverCars (sans sid) et Expedia (sid CJ, dates ajoutées dans le navigateur)
  const cartes = [
    {
      icone: 'auto', titre: t.carte.titre, texte: t.carte.texte,
      boutons: [
        { bouton: t.carte.boutonYul, href: discovercarsUrl('yul', lang), emplacement: 'voyage-auto-discovercars-yul' },
        { bouton: t.carte.boutonYqb, href: discovercarsUrl('yqb', lang), emplacement: 'voyage-auto-discovercars-yqb' },
      ],
    },
    {
      icone: 'auto', titre: t.carteExpedia.titre, texte: t.carteExpedia.texte,
      boutons: [
        { bouton: t.carteExpedia.boutonMontreal, href: expediaAutosUrl('Montréal', 'voyage-auto-expedia-montreal'), emplacement: 'voyage-auto-expedia-montreal', expedia: true },
        { bouton: t.carteExpedia.boutonQuebec, href: expediaAutosUrl('Québec', 'voyage-auto-expedia-quebec'), emplacement: 'voyage-auto-expedia-quebec', expedia: true },
      ],
    },
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <nav aria-label={t.filAriane} className="mb-4 text-sm text-gray-500">
        <Link href={base} data-clic-interne="voyage-auto-fil-ariane" className="hover:text-quebec-blue hover:underline">{t.filRubrique}</Link>
        <span aria-hidden="true" className="mx-2 text-gray-300">›</span>
        <span className="text-gray-700">{t.titre}</span>
      </nav>

      <h1 className="font-display text-3xl md:text-4xl font-bold text-gray-900">{t.titre}</h1>
      <p className="mt-3 mb-8 text-base text-gray-700 leading-relaxed">{t.chapeau}</p>

      <EncadreVoyage cartes={cartes} lang={lang} />

      {t.sections.map((s) => (
        <section key={s.titre} className="mb-8">
          <h2 className="font-display text-xl font-bold text-gray-900 mb-3 pb-2 border-b border-gray-100">{s.titre}</h2>
          <div className="flex flex-col gap-3 text-sm text-gray-700 leading-relaxed">
            {s.blocs.map((b, i) =>
              b.ul ? (
                <ul key={i} className="flex flex-col gap-2 list-disc pl-5">
                  {b.ul.map((li, j) => <li key={j}><Morceaux parts={li} /></li>)}
                </ul>
              ) : (
                <p key={i}><Morceaux parts={b.p} /></p>
              )
            )}
          </div>
        </section>
      ))}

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
