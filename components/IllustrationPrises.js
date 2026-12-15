// Prises du Québec, vues de face : type A (2 broches) et type B (3 broches), chacune avec la fiche mâle
// à gauche et la prise murale femelle à droite. Dessin maison (#003087, #001a4d, fond #E8EEF8).
export default function IllustrationPrises({ lang }) {
  const isFr = lang === 'fr'
  const alt = isFr
    ? 'Prises du Québec : type A à deux broches plates et type B à deux broches plates avec une broche ronde de mise à la terre, 120 V.'
    : 'Québec outlets: type A with two flat prongs and type B with two flat prongs plus a round grounding pin, 120 V.'
  const legendeA = isFr ? 'Type A · 2 broches' : 'Type A · 2 prongs'
  const legendeB = isFr ? 'Type B · 3 broches' : 'Type B · 3 prongs'
  return (
    <svg viewBox="0 0 200 98" width="220" height="108" role="img" aria-label={alt} className="shrink-0">
      <title>{alt}</title>
      <rect width="200" height="98" rx="10" fill="#E8EEF8" />
      <line x1="100" y1="12" x2="100" y2="62" stroke="#001a4d" strokeWidth="1" opacity="0.15" />

      {/* Type A : fiche */}
      <rect x="8" y="12" width="36" height="44" rx="4" fill="#fff" stroke="#003087" strokeWidth="2" />
      <rect x="17" y="18" width="4" height="20" fill="#003087" />
      <rect x="31" y="18" width="4" height="20" fill="#003087" />
      {/* Type A : prise murale */}
      <rect x="56" y="12" width="36" height="44" rx="4" fill="#003087" />
      <rect x="65" y="18" width="4" height="20" fill="#E8EEF8" />
      <rect x="79" y="18" width="4" height="20" fill="#E8EEF8" />

      {/* Type B : fiche */}
      <rect x="108" y="12" width="36" height="44" rx="4" fill="#fff" stroke="#003087" strokeWidth="2" />
      <rect x="117" y="18" width="4" height="20" fill="#003087" />
      <rect x="131" y="18" width="4" height="20" fill="#003087" />
      <circle cx="126" cy="47" r="3.6" fill="#003087" />
      {/* Type B : prise murale */}
      <rect x="156" y="12" width="36" height="44" rx="4" fill="#003087" />
      <rect x="165" y="18" width="4" height="20" fill="#E8EEF8" />
      <rect x="179" y="18" width="4" height="20" fill="#E8EEF8" />
      <circle cx="174" cy="47" r="3.8" fill="#E8EEF8" />

      <text x="50" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#001a4d">{legendeA}</text>
      <text x="150" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#001a4d">{legendeB}</text>
      <text x="100" y="89" textAnchor="middle" fontSize="10" fontWeight="700" fill="#003087">120 V · 60 Hz</text>
    </svg>
  )
}
