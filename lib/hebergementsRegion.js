import { getAllAttractions } from '@/lib/attractions'

const GAMMES = ['economique', 'confort', 'haut_gamme']

// Hébergements d'une région (champ `hebergement` des sites de la région),
// sans doublon (hebergement_id), regroupés par ville (ordre alphabétique).
// Retourne [{ ville, items: [{ ...hebergement, gamme }] }]
export function getHebergementsRegion(regionNum) {
  const vus = new Map()
  for (const a of getAllAttractions()) {
    if (a.localisation?.region_num !== Number(regionNum)) continue
    for (const gamme of GAMMES) {
      for (const h of a.hebergement?.[gamme] ?? []) {
        if (h?.hebergement_id && !vus.has(h.hebergement_id)) vus.set(h.hebergement_id, { ...h, gamme })
      }
    }
  }
  const parVille = new Map()
  for (const h of vus.values()) {
    const ville = h.ville || ''
    if (!parVille.has(ville)) parVille.set(ville, [])
    parVille.get(ville).push(h)
  }
  return [...parVille.entries()]
    .sort((a, b) => a[0].localeCompare(b[0], 'fr'))
    .map(([ville, items]) => ({
      ville,
      items: items.sort((x, y) => x.nom.localeCompare(y.nom, 'fr')),
    }))
}

export function compterHebergementsRegion(regionNum) {
  return getHebergementsRegion(regionNum).reduce((n, g) => n + g.items.length, 0)
}
