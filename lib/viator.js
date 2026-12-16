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

// Villes Viator du Québec (seules destinations locales du catalogue)
const VILLES = { 625: 'Montréal', 626: 'Québec', 4808: 'Trois-Rivières', 28611: 'Mont-Tremblant', 50497: 'Tadoussac' }

// Villes Viator voisines de chaque région, de la plus proche à la plus éloignée.
// Seulement les villes à moins de 2 h 30 de route environ de la région (estimation). Absente = aucun voisin.
//   625 Montréal · 626 Québec · 4808 Trois-Rivières · 28611 Mont-Tremblant · 50497 Tadoussac
export const VIATOR_VOISINS = {
  1:  [28611, 4808],         // Montréal : Tremblant ~1 h 30, Trois-Rivières ~1 h 30
  2:  [4808, 625],           // Capitale-Nationale : Trois-Rivières ~1 h 30, Montréal ~2 h 30
  3:  [626, 50497],          // Charlevoix : Québec ~1 h, Tadoussac ~2 h
  5:  [626],                 // Bas-Saint-Laurent (Kamouraska, Rivière-du-Loup) : Québec ~2 h
  6:  [50497, 626],          // Saguenay–Lac-Saint-Jean : Tadoussac ~2 h, Québec ~2 h 30
  8:  [625, 4808, 626],      // Cantons-de-l'Est : Montréal ~1 h 30, Trois-Rivières ~2 h, Québec ~2 h 15
  9:  [625, 28611],          // Outaouais : Montréal ~2 h, Tremblant ~2 h 15
  10: [626, 625, 28611],     // Mauricie : Québec ~1 h 30, Montréal ~1 h 30, Tremblant ~2 h 15
  11: [625, 4808, 28611],    // Lanaudière : Montréal ~1 h, Trois-Rivières ~1 h 15, Tremblant ~1 h 45
  12: [625],                 // Laurentides : Montréal ~1 h 30
  13: [625, 4808, 28611],    // Montérégie : Montréal ~45 min, Trois-Rivières ~1 h 30, Tremblant ~2 h
  14: [626, 4808, 625],      // Chaudière-Appalaches : Québec ~45 min, Trois-Rivières ~1 h 30, Montréal ~2 h 30
  15: [4808, 625, 626],      // Centre-du-Québec : Trois-Rivières ~45 min, Montréal ~1 h 15, Québec ~1 h 30
  19: [625, 28611, 4808, 626], // Laval : Montréal ~30 min, Tremblant ~1 h 15, Trois-Rivières ~1 h 30, Québec ~2 h 30
  // 4 Gaspésie, 7 Côte-Nord, 16 Îles-de-la-Madeleine, 17 Abitibi, 18 Nord-du-Québec : rien à moins de 2 h 30
}

const MIN_AVIS = 5       // au moins 5 avis
const MIN_OFFRES = 4     // complète avec les voisins jusqu'à 4 offres

// Mots exclus (titre ou adresse de l'offre) : autres pays, hors Québec, lieux hors sujet.
export const MOTS_EXCLUS = [
  'Tokyo', 'Japan', 'Japon', 'Rugby World Cup', 'Paris', 'London', 'Londres', 'New York', 'Boston',
  'Mexico', 'Mexique', 'Cuba', 'Eastern Canada', "Est du Canada", 'Ottawa', 'Toronto', 'Niagara',
  'Parc Omega', 'Omega Park', 'Omega',
  'test', 'testing',   // fausses visites de test (« ...Testing-Phase ») ; mots entiers seulement
]

const norm = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[-_/]+/g, ' ')
const RE_EXCLUS = new RegExp('\\b(' + MOTS_EXCLUS.map((m) => norm(m).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\b')

const LANG_HEADER = {
  fr: 'fr', en: 'en-US', es: 'es', de: 'de', pt: 'pt', ru: 'ru', zh: 'zh', hi: 'hi',
}

// Renvoie les destinations Viator de la région (tableau vide = aucune offre locale),
// ou null pour la province entière.
export function getViatorRegionDests(regionNum) {
  if (!(regionNum in VIATOR_REGION_DESTS)) return []
  return VIATOR_REGION_DESTS[regionNum]
}

const refPrincipale = (p) => {
  const d = p.destinations ?? []
  return (d.find((x) => x.primary) ?? d[0])?.ref
}
// Numéro du produit Viator = ce qui précède le « P » du code (434899P1 → 434899)
const cleProduit = (p) => String(p.productCode ?? '').split('P')[0]

// Filtres : destination, 5 avis minimum, mots exclus, un seul produit par numéro (le mieux noté)
function nettoyer(products, villes) {
  const ok = villes ? new Set(villes.map(String)) : null
  const bons = products.filter((p) => {
    if (ok && !ok.has(String(refPrincipale(p)))) return false
    if ((p.reviews?.totalReviews ?? 0) < MIN_AVIS) return false
    let slug = ''
    try { slug = new URL(p.productUrl).pathname } catch {}
    if (RE_EXCLUS.test(norm(p.title)) || RE_EXCLUS.test(norm(slug))) return false
    return true
  })
  const meilleur = new Map()
  for (const p of bons) {
    const k = cleProduit(p)
    const m = meilleur.get(k)
    const note = (x) => (x.reviews?.combinedAverageRating ?? 0) * 1e6 + (x.reviews?.totalReviews ?? 0)
    if (!m || note(p) > note(m)) meilleur.set(k, p)
  }
  return bons.filter((p) => meilleur.get(cleProduit(p)) === p)
}

// Destination Viator pour les liens « voir tout » d'une région : sa propre ville Viator si elle en a une,
// sinon la ville voisine la plus proche (table VIATOR_VOISINS), sinon la province (264).
export function viatorDestinationPourRegion(regionNum) {
  return (VIATOR_REGION_DESTS[regionNum] ?? [])[0] ?? (VIATOR_VOISINS[regionNum] ?? [])[0] ?? PROVINCE_DEST
}

export async function searchViatorProducts({ regionNum, themeId, count = 6, lang = 'fr' }) {
  const vide = { locales: [], voisines: [] }
  const apiKey = process.env.VIATOR_API_KEY
  if (!apiKey || apiKey === 'COLLE_TA_CLÉ_ICI') return vide

  // Thèmes sans produits Viator pertinents
  if (themeId === 'hebergement') return vide

  const dests = getViatorRegionDests(regionNum)
  const voisins = VIATOR_VOISINS[regionNum] ?? []
  if (Array.isArray(dests) && dests.length === 0 && voisins.length === 0) return vide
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

  const chercher = async (filtering) => {
    try {
      const res = await fetch(`${BASE_URL}/products/search`, {
        method: 'POST', headers,
        body: JSON.stringify({
          filtering: { ...filtering, startDate, endDate },
          sorting: { sort: 'TRAVELER_RATING', order: 'DESCENDING' },
          pagination: { start: 1, count: 20 },   // large : les filtres en retirent
          currency: 'CAD',
        }),
        next: { revalidate: 3600 },
      })
      if (!res.ok) return []
      return (await res.json()).products ?? []
    } catch { return [] }
  }

  // Offres d'une destination : tag du thème d'abord, complété par les offres populaires sans tag
  const offresDe = async (destId, villes) => {
    let brut = []
    if (primaryTag) brut = await chercher({ destination: String(destId), tags: [primaryTag] })
    let out = nettoyer(brut, villes)
    if (out.length < MIN_OFFRES) {
      out = nettoyer([...brut, ...(await chercher({ destination: String(destId) }))], villes)
    }
    return out
  }

  const annoter = (list, voisine) => list.map((p) => ({ ...p, _ville: VILLES[refPrincipale(p)] ?? null, _voisine: voisine }))

  let locales = []
  if (!Array.isArray(dests) || dests.length > 0) {
    locales = (await offresDe(dests ? dests[0] : PROVINCE_DEST, dests)).slice(0, count)
  }

  const voisines = []
  const vus = new Set(locales.map(cleProduit))
  for (const v of voisins) {
    if (locales.length + voisines.length >= MIN_OFFRES) break
    for (const p of await offresDe(v, [v])) {
      if (locales.length + voisines.length >= MIN_OFFRES) break
      if (vus.has(cleProduit(p))) continue
      vus.add(cleProduit(p))
      voisines.push(p)
    }
  }
  return { locales: annoter(locales, false), voisines: annoter(voisines, true) }
}
