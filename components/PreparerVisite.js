import { bookingSearchUrl, discovercarsNearestUrl, viatorUrl, withSid } from '@/lib/affiliates'

// Encadré « Préparer votre visite » : 3 boutons affiliés en haut de fiche.
// Chaque bouton porte data-emplacement (lu par AffiliateTracker).
export default function PreparerVisite({ slug, ville, lat, lng, region, lang }) {
  const isFr = lang === 'fr'
  const norm = (s) => (s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()
  const texteViator = norm(ville) === 'quebec' ? 'Québec' : `${ville}, Québec`

  const boutons = [
    {
      emplacement: `visite-hotel-${slug}`,
      label: isFr ? 'Hôtels' : 'Hotels',
      href: withSid(bookingSearchUrl(ville, lang), `visite-hotel-${slug}`),
    },
    {
      emplacement: `visite-activites-${slug}`,
      label: isFr ? 'Activités' : 'Activities',
      href: viatorUrl(lang, `visite-${slug}`, texteViator),
    },
    {
      emplacement: `visite-auto-${slug}`,
      label: isFr ? "Location d'auto" : 'Car rental',
      href: discovercarsNearestUrl(lat, lng, lang, region),
    },
  ]

  return (
    <section className="mb-8 rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm">
      <p className="text-xs font-bold uppercase tracking-widest text-quebec-blue">
        {isFr ? 'Préparer votre visite' : 'Plan your visit'}
      </p>
      <p className="mt-0.5 mb-4 text-sm text-slate-500">
        {isFr ? `à ${ville}` : `in ${ville}`}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {boutons.map((b) => (
          <a
            key={b.emplacement}
            href={b.href}
            target="_blank"
            rel="noopener sponsored nofollow"
            data-emplacement={b.emplacement}
            className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-quebec-blue transition-colors hover:border-quebec-blue hover:bg-blue-50"
          >
            <span>{b.label}</span>
            <span aria-hidden="true" className="text-slate-400">↗</span>
          </a>
        ))}
      </div>
    </section>
  )
}
