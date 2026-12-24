import { getAllAttractions } from '@/lib/attractions'
import { etabSlug } from '@/lib/etabSlugs'

// « Où manger et boire » : restaurants (champ restaurants_proximite des fiches) et bars
// (activités de type « Bar, boîte de nuit », celles du thème « Bars et vie nocturne »).

export const TYPE_BAR = 'Bar, boîte de nuit'

export function lienWeb(web) {
  if (!web) return null
  return web.startsWith('http') ? web : `https://${web}`
}

export function lienMaps(nom, ville) {
  return `https://www.google.com/maps?q=${encodeURIComponent(`"${nom.trim()}" ${ville ?? ''} Québec`)}&t=h`
}

// Ville affichable : écarte les trajets (« de Montréal à Québec », « Cantons-de-l'Est et Québec »)
function villeSimple(ville) {
  if (!ville) return null
  if (/^(de|du|des)\s.+\s(à|a)\s/i.test(ville) || /\set\s/i.test(ville)) return null
  return ville
}

// Bars d'une fiche (été + hiver, sans doublon), avec leur page /etab/
export function barsDeLaFiche(attraction) {
  const vus = new Map()
  for (const saison of ['ete', 'hiver']) {
    for (const act of attraction.activites?.[saison] ?? []) {
      if (act.type !== TYPE_BAR || vus.has(act.nom)) continue
      vus.set(act.nom, { nom: act.nom.trim(), slug: etabSlug(act.nom), dist_km: act.dist_km ?? null })
    }
  }
  return [...vus.values()].sort((a, b) => (a.dist_km ?? 9999) - (b.dist_km ?? 9999))
}

// Restaurants d'une région, sans doublon (nom + ville), regroupés par ville (ordre alphabétique).
// Retourne [{ ville, items: [{ nom, type, cuisine, ville, tel, web }] }]
export function getRestaurantsRegion(regionNum) {
  const vus = new Map()
  for (const a of getAllAttractions()) {
    if (a.localisation?.region_num !== Number(regionNum)) continue
    for (const r of a.restaurants_proximite ?? []) {
      const cle = `${r.nom}|${r.ville ?? ''}`
      if (!vus.has(cle)) vus.set(cle, r)
    }
  }
  const parVille = new Map()
  for (const r of vus.values()) {
    const ville = r.ville || ''
    if (!parVille.has(ville)) parVille.set(ville, [])
    parVille.get(ville).push(r)
  }
  return [...parVille.entries()]
    .sort((a, b) => a[0].localeCompare(b[0], 'fr'))
    .map(([ville, items]) => ({ ville, items: items.sort((x, y) => x.nom.localeCompare(y.nom, 'fr')) }))
}

// Bars d'une région (activités de type bar des fiches de la région), avec la ville du lieu le plus proche
export function getBarsRegion(regionNum) {
  const vus = new Map()
  for (const a of getAllAttractions()) {
    if (a.localisation?.region_num !== Number(regionNum)) continue
    for (const saison of ['ete', 'hiver']) {
      for (const act of a.activites?.[saison] ?? []) {
        if (act.type !== TYPE_BAR) continue
        const d = act.dist_km ?? 9999
        const prev = vus.get(act.nom)
        if (!prev || d < prev._d) {
          vus.set(act.nom, { nom: act.nom.trim(), slug: etabSlug(act.nom), ville: villeSimple(a.localisation?.ville), _d: d })
        }
      }
    }
  }
  return [...vus.values()].sort((a, b) => a.nom.localeCompare(b.nom, 'fr'))
}

export function compterRestaurantsEtBarsRegion(regionNum) {
  return getRestaurantsRegion(regionNum).reduce((n, g) => n + g.items.length, 0) + getBarsRegion(regionNum).length
}
