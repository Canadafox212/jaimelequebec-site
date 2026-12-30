import Link from 'next/link'
import { LANGS } from '@/lib/i18n'
import EncartGroupeFacebook from '@/components/EncartGroupeFacebook'

const TEXTES = {
  fr: {
    titre: 'Bienvenue au Club, ton inscription est confirmée !',
    bouton: 'Télécharger la check-list (PDF)',
    pdf: '/telechargements/check-list-voyage-quebec-FR.pdf',
    ensuite: 'Pour continuer',
    preparer: 'Préparer mon voyage',
    roadtrip: "L'outil road trip",
  },
  en: {
    titre: 'Welcome to the Club, your subscription is confirmed!',
    bouton: 'Download the checklist (PDF)',
    pdf: '/telechargements/quebec-travel-checklist-EN.pdf',
    ensuite: 'Next steps',
    preparer: 'Plan my trip',
    roadtrip: 'Road trip planner',
  },
}

export async function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }) {
  const { lang } = await params
  const t = lang === 'fr' ? TEXTES.fr : TEXTES.en
  return { title: t.titre, robots: { index: false, follow: true } }
}

export default async function ClubMerciPage({ params }) {
  const { lang } = await params
  const t = lang === 'fr' ? TEXTES.fr : TEXTES.en
  const classeLien = 'rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-quebec-navy shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-quebec-blue hover:shadow-md'

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <h1 className="font-display text-3xl font-bold text-gray-900">{t.titre}</h1>
      <a
        href={t.pdf}
        download
        className="mt-8 inline-block rounded-lg bg-quebec-blue px-6 py-3 text-base font-bold text-white transition-colors hover:bg-blue-800"
      >
        {t.bouton}
      </a>
      <div className="mt-10">
        <EncartGroupeFacebook lang={lang} variante="club" />
      </div>
      <p className="mt-12 mb-3 text-xs font-bold uppercase tracking-widest text-gray-500">{t.ensuite}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href={`/${lang}/preparer-mon-voyage`} className={classeLien}>{t.preparer} →</Link>
        <Link href={`/${lang}/planifier`} className={classeLien}>{t.roadtrip} →</Link>
      </div>
    </div>
  )
}
