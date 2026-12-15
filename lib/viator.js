// Viator Affiliate API — server-side only (clé jamais exposée côté client)
// Doc: https://docs.viator.com/partner-api/affiliate/technical/

const BASE_URL = 'https://api.viator.com/partner'

// Destinations Viator réellement situées dans chaque région touristique.
// Le catalogue Viator du Québec (destination 264) ne compte que 5 villes : Montréal (625),
// Québec (626), Trois-Rivières (4808), Mont-Tremblant (28611) et Tadoussac (50497).
// Une région absente de cette table n'a aucune offre Viator locale : le bloc est alors
// remplacé par un lien de recherche (voir ViatorWidget). Région 20 (Incontournables) =
// province entière, sans filtre.
const VIATOR_REGION_DESTS = {
  1:  [625],     // Montréal
  2:  [626],     // Capitale-Nationale : Québec (ville)
  7:  [50497],   // Côte-Nord : Tadoussac
  10: [4808],    // Mauricie : Trois-Rivières
  12: [28611],   // Laurentides : Mont-Tremblant
  20: null,      // Incontournables : toute la province
}
const PROVINCE_DEST = 264

// Mapping theme ID → tag Viator principal (UN SEUL — filtre ET sinon 0 résultats)
// Fallback : si 0 résultats avec le tag → on relance sans filtre (produits populaires région)
const THEME_PRIMARY_TAG = {
  'bars-vie-nocturne':    12054,   // Nightlife
  'musique-spectacle':    21765,   // Shows
  'culture-patrimoine':   12028,   // Cultural Tours
  'gastronomie-terroir':  12053,   // Culinary Tours
  'sports-nautiques':     12047,   // Kayaking Tours
  'sports-hiver':         19075,   // Skiing
  'rando-nature':         11902,   // Hiking Tours
  'velo':                 18902,   // Bicycle Tours
  'golf':                 12037,   // Golf Tours
  'spa-bien-etre':        null,    // Pas de tag pertinent
  'familles-attractions': 21769,   // All Activities
  'parcs-jardins-faune':  11903,   // Nature & Wildlife Tours
  'casino-jeux':          null,    // Pas de tag pertinent
  'peche':                11903,   // Nature & Wildlife Tours
  'aventure-pleinair':    22046,   // Adventure Tours
  'hebergement':          null,    // Pas de produits Viator
  'sports-mecaniques':    21421,   // ATV Tours
}

// Renvoie la liste des destinations Viator de la région (tableau vide = aucune offre locale),
// ou null pour la province entière.
export function getViatorRegionDests(regionNum) {
  if (!(regionNum in VIATOR_REGION_DESTS)) return []
  return VIATOR_REGION_DESTS[regionNum]
}

const LANG_HEADER = {
  fr: 'fr', en: 'en-US', es: 'es', de: 'de', pt: 'pt', ru: 'ru', zh: 'zh', hi: 'hi',
}

// Garde seulement les offres dont la destination principale fait partie de la région.
function dansRegion(products, dests) {
  if (!dests) return products
  const ok = new Set(dests.map(String))
  return products.filter((p) => {
    const prim = (p.destinations ?? []).find((x) => x.primary) ?? (p.destinations ?? [])[0]
    return prim && ok.has(String(prim.ref))
  })
}

export async function searchViatorProducts({ regionNum, themeId, count = 6, lang = 'fr' }) {
  const apiKey = process.env.VIATOR_API_KEY
  if (!apiKey || apiKey === 'COLLE_TA_CLÉ_ICI') return []

  // Thèmes sans produits Viator pertinents
  if (themeId === 'hebergement') return []

  const dests = getViatorRegionDests(regionNum)
  if (Array.isArray(dests) && dests.length === 0) return []   // aucune offre Viator dans cette région
  const destinationId = dests ? dests[0] : PROVINCE_DEST
  const primaryTag = THEME_PRIMARY_TAG[themeId] ?? null

  const headers = {
    'exp-api-key': apiKey,
    'Content-Type': 'application/json',
    'Accept': 'application/json;version=2.0',
    'Accept-Language': LANG_HEADER[lang] ?? 'en-US',
  }
  // Filtre de dates : produits disponibles dans les 3 prochains mois
  const today = new Date()
  const startDate = today.toISOString().slice(0, 10)
  const end = new Date(today); end.setMonth(end.getMonth() + 3)
  const endDate = end.toISOString().slice(0, 10)

  const body = (filtering) => JSON.stringify({
    filtering: { ...filtering, startDate, endDate },
    sorting: { sort: 'TRAVELER_RATING', order: 'DESCENDING' },
    pagination: { start: 1, count },
    currency: 'CAD',
  })

  try {
    // 1er essai : avec tag thème si disponible
    if (primaryTag) {
      const res = await fetch(`${BASE_URL}/products/search`, {
        method: 'POST', headers,
        body: body({ destination: String(destinationId), tags: [primaryTag] }),
        next: { revalidate: 3600 },
      })
      if (res.ok) {
        const data = await res.json()
        const ok = dansRegion(data.products ?? [], dests)
        if (ok.length > 0) return ok
      }
    }

    // Fallback : produits populaires de la région sans filtre thème
    const res2 = await fetch(`${BASE_URL}/products/search`, {
      method: 'POST', headers,
      body: body({ destination: String(destinationId) }),
      next: { revalidate: 3600 },
    })
    if (!res2.ok) return []
    const data2 = await res2.json()
    return dansRegion(data2.products ?? [], dests)
  } catch {
    return []
  }
}
