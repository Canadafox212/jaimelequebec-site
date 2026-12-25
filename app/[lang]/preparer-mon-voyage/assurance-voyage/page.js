import Link from 'next/link'
import EncadreVoyage from '@/components/EncadreVoyage'
import { LANGS, getAlternates } from '@/lib/i18n'
import { sonomadUrl } from '@/lib/affiliates'
import { getAssurance, BASE_RUBRIQUE } from '@/lib/preparerVoyage'

const CHEMIN = `${BASE_RUBRIQUE}/assurance-voyage`

export async function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }) {
  const { lang } = await params
  const t = getAssurance(lang)
  return {
    title: t.metaTitre,
    description: t.metaDescription,
    alternates: getAlternates(CHEMIN, lang),
  }
}

export default async function AssuranceVoyagePage({ params }) {
  const { lang } = await params
  const t = getAssurance(lang)
  const base = `/${lang}${BASE_RUBRIQUE}`

  const carte = (emplacement) => [
    { icone: 'bouclier', ...t.carte, emplacement, href: sonomadUrl(lang) },
  ]
  const h2 = 'font-display text-xl font-bold text-gray-900 mb-3 pb-2 border-b border-gray-100'

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <nav aria-label={t.filAriane} className="mb-4 text-sm text-gray-500">
        <Link href={base} data-clic-interne="voyage-assurance-fil-ariane" className="hover:text-quebec-blue hover:underline">{t.filRubrique}</Link>
        <span aria-hidden="true" className="mx-2 text-gray-300">›</span>
        <span className="text-gray-700">{t.titre}</span>
      </nav>

      <h1 className="font-display text-3xl md:text-4xl font-bold text-gray-900">{t.titre}</h1>
      <p className="mt-3 mb-8 text-base text-gray-700 leading-relaxed">{t.chapeau}</p>

      <EncadreVoyage cartes={carte('voyage-assurance-sonomad-haut')} lang={lang} />

      <section className="mb-8">
        <h2 className={h2}>{t.coutTitre}</h2>
        <p className="mb-4 text-sm text-gray-700 leading-relaxed">{t.coutIntro}</p>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-sm">
            <caption className="bg-slate-50 px-4 py-3 text-left text-sm font-semibold text-quebec-navy">{t.tableau.legende}</caption>
            <thead>
              <tr className="border-y border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                <th scope="col" className="px-4 py-2 text-left font-semibold">{t.tableau.entetes[0]}</th>
                <th scope="col" className="px-4 py-2 text-right font-semibold">{t.tableau.entetes[1]}</th>
              </tr>
            </thead>
            <tbody>
              {t.tableau.lignes.map(([soin, tarif]) => (
                <tr key={soin} className="border-b border-slate-100 last:border-0">
                  <th scope="row" className="px-4 py-2.5 text-left font-normal text-gray-700">{soin}</th>
                  <td className="px-4 py-2.5 text-right font-semibold tabular-nums text-quebec-navy">{tarif}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-gray-500 leading-relaxed">{t.tableau.note}</p>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
          {t.cas.map((c) => (
            <article key={c.titre} className="flex flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <h3 className="font-display text-base font-bold text-quebec-navy">{c.titre}</h3>
              {c.intro && <p className="mt-2 text-sm text-gray-700">{c.intro}</p>}
              <ul className="mt-2 flex flex-col gap-1.5 list-disc pl-5 text-sm text-gray-700">
                {c.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
              <p className="mt-3 text-sm font-semibold text-gray-900">{c.conclusion}</p>
            </article>
          ))}
        </div>
        <p className="mt-3 text-xs text-gray-500">{t.noteCas}</p>
      </section>

      {t.blocs.map((b) => (
        <section key={b.titre} className="mb-8">
          <h2 className={h2}>{b.titre}</h2>
          <div className="flex flex-col gap-3 text-sm text-gray-700 leading-relaxed">
            {b.intro && <p>{b.intro}</p>}
            {b.items && (
              <ul className="flex flex-col gap-2 list-disc pl-5">
                {b.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            )}
            {b.paragraphes && b.paragraphes.map((p) => <p key={p}>{p}</p>)}
          </div>
        </section>
      ))}

      <section className="mb-8">
        <h2 className={h2}>{t.retenirTitre}</h2>
        <p className="text-sm text-gray-700 leading-relaxed">
          {t.retenir.map((m, i) =>
            typeof m === 'string' ? (
              <span key={i}>{m}</span>
            ) : (
              <a key={i} href={`#${m.ancre}`} data-ancre-interne="voyage-assurance-vers-verifications" className="font-semibold text-quebec-blue underline-offset-2 hover:underline">{m.libelle}</a>
            )
          )}
        </p>
      </section>

      <section id="verifications" className="mb-8 scroll-mt-24">
        <h2 className={h2}>{t.verifTitre}</h2>
        <ol className="flex flex-col gap-3 list-decimal pl-5 text-sm text-gray-700 leading-relaxed marker:font-bold marker:text-quebec-blue">
          {t.verifs.map((v) => (
            <li key={v.gras}><strong className="text-gray-900">{v.gras}</strong>{v.texte}</li>
          ))}
        </ol>
        <p className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-gray-700">
          <strong className="text-gray-900">{t.bonASavoir.gras}</strong>{t.bonASavoir.texte}
        </p>
      </section>

      <EncadreVoyage cartes={carte('voyage-assurance-sonomad-bas')} lang={lang} />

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
