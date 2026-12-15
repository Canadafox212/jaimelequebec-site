import { sonomadUrl } from '@/lib/affiliates'

// Encart « Assurance voyage » (partenaire soNomad).
// Texte et lien français sur les pages fr ; texte et lien anglais sur toutes les autres langues (choix de Fox, 15 déc. 2026).
// Le bouton porte rel="sponsored" + data-emplacement (lu par AffiliateTracker).
const TEXTES = {
  fr: {
    titre: 'Assurance voyage : ne partez pas au Canada sans elle',
    intro: "Le régime public d'assurance maladie du Canada est réservé aux résidents. Touristes, étudiants étrangers ou travailleurs en attente de couverture paient leurs soins plein tarif : au Québec, une journée d'hospitalisation dépasse 4 700 $ pour un non-résident.",
    partenaire: 'Notre partenaire soNomad, assureur canadien, propose une assurance Visiteurs au Canada qui couvre :',
    points: [
      "les soins médicaux et dentaires d'urgence, l'hospitalisation et l'ambulance ;",
      'les médecins et les médicaments sur ordonnance ;',
      "l'assistance d'urgence 24 h sur 24, 7 jours sur 7 ;",
      'la COVID-19, sans frais supplémentaires.',
    ],
    details: 'Couverture de 25 000 $ à 300 000 $, aucuns frais de modification. Soumission en 30 secondes, achat en moins de 3 minutes.',
    bouton: 'Obtenir ma soumission',
    mention: "Lien d'affiliation : si vous souscrivez par ce lien, nous touchons une petite commission, sans frais supplémentaires pour vous.",
  },
  en: {
    titre: "Travel insurance: don't come to Canada without it",
    intro: "Canada's public health insurance is for residents only. Tourists, international students and workers waiting for coverage pay full price for care: in Quebec, one day in hospital costs a non-resident more than $4,700.",
    partenaire: 'Our partner soNomad, a Canadian insurer, offers Visitors to Canada insurance that covers:',
    points: [
      'emergency medical and dental care, hospital stays and ambulance;',
      'doctors and prescription drugs;',
      '24/7 emergency assistance;',
      'COVID-19 at no extra cost.',
    ],
    details: 'Coverage from $25,000 to $300,000, no change fees. Get a quote in 30 seconds and buy in under 3 minutes.',
    bouton: 'Get my quote',
    mention: 'Affiliate link: if you buy through this link, we earn a small commission at no extra cost to you.',
  },
}

function IllustrationBouclier() {
  return (
    <svg viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" focusable="false" className="shrink-0">
      <rect width="64" height="64" rx="12" fill="#E8EEF8" />
      <path d="M32 10 L50 17 V31 Q50 46 32 55 Q14 46 14 31 V17 Z" fill="#003087" />
      <path d="M32 15 L45 20 V31 Q45 42 32 49.5 Z" fill="#001a4d" opacity="0.35" />
      <rect x="28.5" y="22" width="7" height="20" rx="1.5" fill="#fff" />
      <rect x="22" y="28.5" width="20" height="7" rx="1.5" fill="#fff" />
      <circle cx="50" cy="50" r="7" fill="#D42B2B" />
      <path d="M46.8 50.2 L49.2 52.6 L53.4 47.8" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function EncartAssuranceVoyage({ lang, emplacement }) {
  const t = TEXTES[lang] ?? TEXTES.en
  const lien = sonomadUrl(lang)
  const lienPret = Boolean(lien)
  // Préversion Vercel : bouton visible sans lien, pour voir la mise en page complète.
  const apercu = !lienPret && process.env.VERCEL_ENV !== 'production'

  return (
    <section className="bg-slate-50 border-t border-slate-100 py-14 px-4">
      <div className="max-w-3xl mx-auto rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        <div className="flex items-start gap-4 mb-4">
          <IllustrationBouclier />
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-quebec-navy leading-tight">
            {t.titre}
          </h2>
        </div>
        <p className="text-gray-700 text-base leading-relaxed mb-4">{t.intro}</p>
        <p className="text-gray-700 text-base leading-relaxed mb-2">{t.partenaire}</p>
        <ul className="mb-4 space-y-1.5 text-gray-700 text-base">
          {t.points.map((p) => (
            <li key={p} className="flex gap-2.5">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-quebec-blue" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
        <p className="text-gray-700 text-base leading-relaxed mb-6">{t.details}</p>

        {lienPret && (
          <div className="text-center">
            <a
              href={lien}
              target="_blank"
              rel="noopener sponsored nofollow"
              data-emplacement={emplacement}
              className="inline-block bg-quebec-blue text-white font-bold px-8 py-3.5 rounded-full hover:bg-blue-800 transition-colors shadow-lg text-sm"
            >
              {t.bouton}
            </a>
            <p className="mt-3 text-xs italic text-slate-500">{t.mention}</p>
          </div>
        )}
        {apercu && (
          <div className="text-center">
            <span
              aria-disabled="true"
              title="Lien soNomad à venir"
              className="inline-block bg-quebec-blue/60 text-white font-bold px-8 py-3.5 rounded-full shadow-lg text-sm cursor-not-allowed"
            >
              {t.bouton}
            </span>
            <p className="mt-3 text-xs italic text-slate-500">{t.mention}</p>
          </div>
        )}
      </div>
    </section>
  )
}
