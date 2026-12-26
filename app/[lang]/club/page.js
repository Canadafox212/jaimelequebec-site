import FormulaireClub from '@/components/FormulaireClub'
import { LANGS, getAlternates } from '@/lib/i18n'

const TEXTES = {
  fr: {
    titre: "Le Club J'aime le Québec",
    description: "Rejoins gratuitement le Club J'aime le Québec : check-list du voyage en PDF, codes exclusifs, bons plans de saison et une infolettre environ une fois par mois.",
    chapeau: 'Gratuit, avec une infolettre environ une fois par mois.',
    recois: 'Ce que reçoit le membre',
    points: [
      'La check-list du voyage en PDF (3 mois avant, 1 mois avant, la semaine du départ, sur place)',
      'Les codes exclusifs de nos partenaires quand on en a',
      'Les bons plans de saison',
      'Une infolettre environ une fois par mois',
    ],
    questionsTitre: 'Questions courtes',
    questions: [
      ['Combien de courriels ?', 'Environ un par mois, parfois un de plus pour une offre limitée dans le temps.'],
      ['Comment me désabonner ?', 'Chaque courriel contient un lien de désabonnement.'],
      ['Que faites-vous de mon adresse ?', "Elle sert seulement à t'écrire. Elle n'est ni vendue ni prêtée. Les offres des partenaires passent par nous, et seulement si tu as coché la deuxième case."],
    ],
  },
  en: {
    titre: "The J'aime le Québec Club",
    description: "Join the J'aime le Québec Club for free: a travel checklist in PDF, exclusive codes, seasonal tips and a newsletter about once a month.",
    chapeau: 'Free, with a newsletter about once a month.',
    recois: 'What members get',
    points: [
      'The travel checklist PDF (3 months before, 1 month before, departure week, on site)',
      'Exclusive partner codes when we have them',
      'Seasonal tips',
      'A newsletter about once a month',
    ],
    questionsTitre: 'Quick questions',
    questions: [
      ['How many emails?', 'About one a month, sometimes one more for a time-limited offer.'],
      ['How do I unsubscribe?', 'Every email has an unsubscribe link.'],
      ['What do you do with my address?', 'We only use it to write to you. It is never sold or lent. Partner offers come from us, and only if you ticked the second box.'],
    ],
  },
}

export async function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }) {
  const { lang } = await params
  const t = lang === 'fr' ? TEXTES.fr : TEXTES.en
  return { title: t.titre, description: t.description, alternates: getAlternates('/club', lang) }
}

export default async function ClubPage({ params }) {
  const { lang } = await params
  const t = lang === 'fr' ? TEXTES.fr : TEXTES.en

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="font-display text-3xl md:text-4xl font-bold text-gray-900">{t.titre}</h1>
      <p className="mt-3 mb-8 text-base text-gray-700 leading-relaxed">{t.chapeau}</p>

      <section className="mb-8">
        <h2 className="font-display text-xl font-bold text-gray-900 mb-3 pb-2 border-b border-gray-100">{t.recois}</h2>
        <ul className="flex flex-col gap-2">
          {t.points.map((p) => (
            <li key={p} className="flex gap-2 text-sm text-gray-700">
              <span aria-hidden="true" className="text-quebec-blue">✓</span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mb-10">
        <FormulaireClub lang={lang} />
      </div>

      <section>
        <h2 className="font-display text-xl font-bold text-gray-900 mb-3 pb-2 border-b border-gray-100">{t.questionsTitre}</h2>
        <dl className="flex flex-col gap-4">
          {t.questions.map(([q, r]) => (
            <div key={q}>
              <dt className="text-sm font-semibold text-quebec-navy">{q}</dt>
              <dd className="mt-1 text-sm text-gray-700">{r}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}
