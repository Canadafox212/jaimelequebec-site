import hotelAffiliations from '@/data/hotel-affiliations.json'
import villesAutoExpedia from '@/data/expedia-autos-villes.json'
import bookingDestinations from '@/data/booking-destinations.json'
import filtres from '@/data/filtres.json'

// ─── Identifiants affiliés ────────────────────────────────────────────────────
// Remplir ces valeurs dès réception des IDs — tous les liens du site
// se mettront à jour automatiquement.

const IDS = {
  gyg:     'A069RD0',   // GetYourGuide  → partner_id reçu lors de l'inscription
  viator:  'P00309379',   // Viator        → pid reçu lors de l'inscription
}

// ─── Devise : dollars canadiens (CAD) partout ─────────────────────────────────
// Ajoute un paramètre de devise à une URL partenaire (jamais touché : pid, mcid, sid, partner_id, a_aid).
export function withParam(url, nom, valeur) {
  if (!url) return url
  return `${url}${url.includes('?') ? '&' : '?'}${nom}=${encodeURIComponent(valeur)}`
}

// ─── GetYourGuide ─────────────────────────────────────────────────────────────
// destination : slug GYG (ex: 'province-de-quebec-l561', 'montreal-l157')
export function gygUrl(destination = 'province-de-quebec-l561', lang = 'fr') {
  const locale = lang === 'fr' ? 'fr-fr' : 'en'
  const base   = `https://www.getyourguide.com/${locale}/${destination}/`
  return IDS.gyg ? `${base}?partner_id=${IDS.gyg}&currency=CAD` : withParam(base, 'currency', 'CAD')
}

// ─── Viator ───────────────────────────────────────────────────────────────────
// emplacement : code de campagne optionnel (accueil, pied-page, sites), ajouté en fin de lien.
// cible : numéro de destination Viator (264 = province du Québec, 625 Montréal, 626 Québec…), ou un texte
// (« Montréal », « Québec », « Trois-Rivières », « Mont-Tremblant », « Tadoussac ») converti en destination. Pas de recherche par mots : Viator y mélange des
// activités du monde entier. Page de destination officielle : /<locale>/x/d<ID>-ttd
const VIATOR_PROVINCE = 264
function viatorDestination(cible) {
  if (typeof cible === 'number') return cible
  const t = String(cible ?? '').split(',')[0].normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase()
  if (t === 'montreal') return 625
  if (t === 'quebec') return 626
  if (t === 'trois-rivieres') return 4808
  if (t === 'mont-tremblant') return 28611
  if (t === 'tadoussac') return 50497
  return VIATOR_PROVINCE
}
export function viatorUrl(lang = 'fr', emplacement = null, cible = VIATOR_PROVINCE) {
  const locale = lang === 'fr' ? 'fr-FR' : 'en-US'
  const base   = `https://www.viator.com/${locale}/x/d${viatorDestination(cible)}-ttd`
  if (!IDS.viator) return withParam(base, 'currency', 'CAD')
  const url = `${base}?pid=${IDS.viator}&mcid=42383&medium=link&currency=CAD`
  return emplacement ? `${url}&campaign=${encodeURIComponent(emplacement)}` : url
}

// Page Viator précise (ex. catégorie motoneige du Québec : '/Quebec-tours/Snowmobiling/d264-tag21450'),
// avec les mêmes paramètres d'affiliation que viatorUrl.
export function viatorPageUrl(chemin, lang = 'fr', emplacement = null) {
  const locale = lang === 'fr' ? 'fr-FR' : 'en-US'
  const base   = `https://www.viator.com/${locale}${chemin}`
  if (!IDS.viator) return withParam(base, 'currency', 'CAD')
  const url = `${base}?pid=${IDS.viator}&mcid=42383&medium=link&currency=CAD`
  return emplacement ? `${url}&campaign=${encodeURIComponent(emplacement)}` : url
}

// ─── Booking.com via CJ ───────────────────────────────────────────────────────
// Même lien de suivi que data/hotel-affiliations.json
export function cjBookingUrl(base) {
  return 'https://www.dpbolvw.net/click-101829987-17288959?url=' + encodeURIComponent(withParam(base, 'selected_currency', 'CAD'))
}

// Ajoute un identifiant de suivi CJ (sid) juste après le « ? », avant url= (qui reste le dernier paramètre).
export function withSid(url, sid) {
  if (!url || !sid) return url
  const i = url.indexOf('?')
  const enc = encodeURIComponent(sid)
  return i === -1 ? `${url}?sid=${enc}` : `${url.slice(0, i + 1)}sid=${enc}&${url.slice(i + 1)}`
}

// ─── Booking.com — régions et villes, toujours par numéro de destination ─────
// Passées par le lien CJ, les pages /region/ et /city/ de Booking gardent la dernière recherche
// du visiteur (ex. Baie-Saint-Paul) et les recherches par nom (ss=) renvoient à l'accueil.
// Les numéros (dest_id) gardent la bonne destination.
const BOOKING_REGIONS = {
  quebec: { id: 660, type: 'region' },                    // Québec (province)
  charlevoix: { id: 4547, type: 'region' },
  gaspesie: { id: 3602, type: 'region' },
  'bas-saint-laurent': { id: 4687, type: 'region' },
  'saguenay-lac-saint-jean': { id: 4786, type: 'region' },
  'cantons-de-l-est': { id: 4782, type: 'region' },
  outaouais: { id: 15468, type: 'region' },               // Ottawa-Gatineau chez Booking
  mauricie: { id: 4780, type: 'region' },
  lanaudiere: { id: 4773, type: 'region' },
  laurentide: { id: 4751, type: 'region' },
  laurentides: { id: 4751, type: 'region' },
  monteregie: { id: 4772, type: 'region' },
  'chaudiere-appalaches': { id: -567916, type: 'city' },  // pas de région Booking : Lévis
  'iles-de-la-madeleine': { id: 4659, type: 'region' },
  'abitibi-temiscamingue': { id: 4776, type: 'region' },
}

function bookingDestinationUrl(d, lang = 'fr') {
  const locale = lang === 'en' ? 'en-gb' : lang // Booking : anglais = en-gb
  return cjBookingUrl(`https://www.booking.com/searchresults.${locale}.html?dest_id=${d.id}&dest_type=${d.type}`)
}

// ─── Booking.com — tout le Québec ────────────────────────────────────────────
export function bookingRegionUrl(lang = 'fr') {
  return bookingDestinationUrl(BOOKING_REGIONS.quebec, lang)
}

// ─── Booking.com — région touristique par slug (ex: 'gaspesie') ──────────────
export function bookingRegionPageUrl(slug, lang = 'fr') {
  return bookingDestinationUrl(BOOKING_REGIONS[slug] || BOOKING_REGIONS.quebec, lang)
}

// ─── Booking.com — ville (fiches sites, Préparer votre visite, régions) ──────
export function bookingSearchUrl(ville, lang = 'fr') {
  return bookingVilleResultatsUrl(ville, lang)
}

// ─── Booking.com — recherche par ville (résultats de recherche, via CJ) ───────
// Les pages /city/ca/<ville>.html n'existent pas pour toutes les localités : on passe par la recherche.
// Numéros Booking (dest_id) des villes vérifiées, pour trouver la plus proche d'une étape sans numéro
const BOOKING_VILLES_COORDS = [
  { id: -569541, lat: 45.50, lng: -73.57 },     // Montréal
  { id: -571851, lat: 46.81, lng: -71.21 },     // Québec
  { id: -567785, lat: 45.57, lng: -73.69 },     // Laval
  { id: -561713, lat: 45.46, lng: -73.47 },     // Brossard
  { id: -567916, lat: 46.80, lng: -71.18 },     // Lévis
  { id: -574988, lat: 46.35, lng: -72.55 },     // Trois-Rivières
  { id: -573541, lat: 45.40, lng: -71.89 },     // Sherbrooke
  { id: -565140, lat: 45.48, lng: -75.70 },     // Gatineau
  { id: -569558, lat: 46.12, lng: -74.60 },     // Mont-Tremblant
  { id: -567646, lat: 47.65, lng: -70.15 },     // La Malbaie
  { id: -574494, lat: 48.14, lng: -69.72 },     // Tadoussac
  { id: -560529, lat: 49.22, lng: -68.15 },     // Baie-Comeau
  { id: -573411, lat: 50.20, lng: -66.38 },     // Sept-Îles
  { id: -572272, lat: 48.45, lng: -68.52 },     // Rimouski
  { id: 900040525, lat: 48.52, lng: -64.21 },   // Percé
  { id: -563690, lat: 48.88, lng: -72.23 },     // Dolbeau-Mistassini
  { id: -565124, lat: 48.83, lng: -64.48 },     // Gaspé
]

// Destination Booking d'une ville : numéro de ville vérifié, sinon région touristique Booking
// (data/booking-destinations.json), sinon ville vérifiée la plus proche (si coordonnées), sinon tout le Québec.
export function bookingDestination(ville, lat = null, lng = null) {
  const nom = (ville || '').split(',')[0].trim()
  if (bookingDestinations[nom]) return bookingDestinations[nom]
  const la = Number(lat), lo = Number(lng)
  if (lat != null && lng != null && Number.isFinite(la) && Number.isFinite(lo)) {
    let best = null, bd = Infinity
    for (const c of BOOKING_VILLES_COORDS) {
      const d = Math.hypot(la - c.lat, (lo - c.lng) * Math.cos((la * Math.PI) / 180))
      if (d < bd) { bd = d; best = c }
    }
    if (best && bd < 1.2) return { id: best.id, type: 'city' } // ~100 km
  }
  return { id: 660, type: 'region' } // Québec (province)
}

// Recherche Booking pour une ville, via CJ. Booking renvoie à son accueil les recherches par nom (ss=)
// qui arrivent par le lien CJ ; avec le numéro de destination (dest_id), la recherche est gardée.
export function bookingVilleResultatsUrl(ville, lang = 'fr', lat = null, lng = null) {
  return bookingDestinationUrl(bookingDestination(ville, lat, lng), lang)
}

// ─── Booking.com — hébergement individuel (table maître) ──────────────────────
// Table centrale : data/hotel-affiliations.json, une entrée par hebergement_id.
// N'affiche un bouton que si l'entrée existe ET status === 'verified' — un lien
// "probable"/"ambiguous"/"not_found" ne doit jamais être publié automatiquement.
// Les liens de la table maître sont déjà construits : on ajoute la devise dans l'adresse Booking (url=).
function forceCadSurLienCj(lien) {
  const m = lien.match(/([?&]url=)([^&]+)/)
  if (!m) return lien
  const cible = decodeURIComponent(m[2])
  if (/[?&]selected_currency=/.test(cible)) return lien
  return lien.replace(m[0], m[1] + encodeURIComponent(withParam(cible, 'selected_currency', 'CAD')))
}
export function getHotelAffiliation(hebergementId) {
  if (!hebergementId) return null
  const entry = hotelAffiliations[hebergementId]
  if (!entry || entry.status !== 'verified' || !entry.affiliate_url) return null
  return { ...entry, affiliate_url: forceCadSurLienCj(entry.affiliate_url) }
}

// ─── DiscoverCars — location de voitures ──────────────────────────────────────
// Mapping ville normalisée → slug DiscoverCars
const DC_SLUGS = {
  montreal:           'montreal',
  yul:                'montreal/yul',
  chicoutimi:         'chicoutimi',
  saguenay:           'chicoutimi',
  tremblant:          'mont-tremblant',
  'mont-tremblant':   'mont-tremblant',
  quebec:             'quebec',
  'quebec city':      'quebec',
  yqb:                'quebec/yqb',
  sherbrooke:         'sherbrooke',
  'trois-rivieres':   'trois-rivieres',
  rimouski:           'rimouski',
  gaspe:              'gaspe',
  'sept-iles':        'sept-iles',
}

function normCity(str) {
  return (str ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim()
}

// ville : nom de ville libre (ex: 'Montréal', 'Chicoutimi') ou null pour URL générique
// lang  : 'fr' | 'en' | 'de' | 'es' | 'pt' | …
export function discovercarsUrl(ville = null, lang = 'fr') {
  const AID = 'Canadafox'
  const localeMap = { fr: 'fr', de: 'de', es: 'es', pt: 'pt' }
  const locale = localeMap[lang] ?? 'en'
  const slug = ville ? (DC_SLUGS[normCity(ville)] ?? null) : null
  const path = slug ? `/canada/${slug}` : ''
  return `https://www.discovercars.com/${locale}${path}?a_aid=${AID}&currency=CAD`
}

// ─── DiscoverCars — pôle le plus proche d'une fiche (coordonnées GPS) ─────────
// 9 villes qui ont leur page DiscoverCars (/canada/<slug>).
const DC_POLES = [
  { slug: 'montreal',       lat: 45.5017, lng: -73.5673 },
  { slug: 'quebec',         lat: 46.8139, lng: -71.2080 },
  { slug: 'chicoutimi',     lat: 48.4284, lng: -71.0685 }, // Saguenay
  { slug: 'mont-tremblant', lat: 46.1185, lng: -74.5962 },
  { slug: 'sherbrooke',     lat: 45.4042, lng: -71.8929 },
  { slug: 'trois-rivieres', lat: 46.3432, lng: -72.5419 },
  { slug: 'rimouski',       lat: 48.4489, lng: -68.5236 },
  { slug: 'gaspe',          lat: 48.8316, lng: -64.4869 },
  { slug: 'sept-iles',      lat: 50.2125, lng: -66.3810 },
]

function distKm(lat1, lng1, lat2, lng2) {
  const r = (d) => (d * Math.PI) / 180
  const a = Math.sin(r(lat2 - lat1) / 2) ** 2 +
    Math.cos(r(lat1)) * Math.cos(r(lat2)) * Math.sin(r(lng2 - lng1) / 2) ** 2
  return 12742 * Math.asin(Math.sqrt(a))
}

// Retourne le lien DiscoverCars du pôle le plus proche ; lien générique sans coordonnées.
// region : région touristique de la fiche (optionnelle). Côte-Nord : longitude < -69 → Saguenay
// (Tadoussac, Les Bergeronnes), sinon → Sept-Îles (jusqu'à Natashquan et Anticosti).
export function discovercarsNearestUrl(lat, lng, lang = 'fr', region = null) {
  const la = lat == null || lat === '' ? NaN : Number(lat)
  const ln = lng == null || lng === '' ? NaN : Number(lng)
  if (!Number.isFinite(la) || !Number.isFinite(ln)) return discovercarsUrl(null, lang)
  if (region && /c[oô]te-nord/i.test(region)) return discovercarsUrl(ln < -69 ? 'chicoutimi' : 'sept-iles', lang)
  let best = DC_POLES[0], bestD = Infinity
  for (const p of DC_POLES) {
    const d = distKm(la, ln, p.lat, p.lng)
    if (d < bestD) { bestD = d; best = p }
  }
  return discovercarsUrl(best.slug, lang)
}

// ─── Location d'auto : DiscoverCars près de Montréal et Québec, Expedia ailleurs ─
// DiscoverCars a beaucoup d'offres à Montréal et à Québec, presque rien en région.
// Expedia (via CJ, compte Expedia Canada, autos 1,5 %) couvre les villes régionales.
// data/expedia-autos-villes.json : villes où Expedia avait des autos à louer (vérifié le 18 déc. 2026,
// recherche du 15 au 18 janv. 2027). Une fiche dans une de ces villes cherche dans sa ville ;
// sinon, dans la ville vérifiée la plus proche. Pour ajouter une ville : une ligne dans ce fichier.
const AUTO_RAYON_DC_KM = 60 // à moins de 60 km du centre de Montréal ou de Québec : DiscoverCars
const AUTO_DC_VILLES = [
  { slug: 'montreal', lat: 45.5017, lng: -73.5673 },
  { slug: 'quebec',   lat: 46.8139, lng: -71.2080 },
]

// Exceptions à la règle de distance (le fleuve n'a pas de pont en aval de Québec) :
//   'dc:<ville>' = DiscoverCars de cette ville (voir DC_SLUGS) ; sinon, nom d'une ville pour Expedia.
const AUTO_FORCER = {
  'baie-saint-paul': 'dc:quebec',               // Charlevoix : Québec plutôt que Kamouraska (autre rive)
  'petite-riviere-saint-francois': 'dc:quebec',
  "l'isle-aux-coudres": 'dc:quebec',
  'saint-irenee': 'dc:quebec',
  'la malbaie': 'dc:quebec',
  'clermont': 'dc:quebec',
  'tadoussac': 'Saguenay',                      // Haute-Côte-Nord : Saguenay plutôt que Rivière-du-Loup
  'les bergeronnes': 'Saguenay',
  'riviere-eternite': 'Saguenay',
  'baie-trinite': 'Baie-Comeau',                // plutôt que Matane (autre rive)
  // Îles et Nunavik : aucune offre Expedia (même en juillet pour les Îles) : lien DiscoverCars d'avant.
  'les iles-de-la-madeleine': 'dc:gaspe',
  'kuujjuaq (village nordique)': 'dc:sept-iles',
}

// Recherche d'autos Expedia dans une ville. Les dates (date1, date2) sont ajoutées dans le navigateur
// par components/LienAutoDates.js : sans dates, Expedia propose des dates par défaut souvent sans offre.
export const expediaAutosUrl = (ville, sid) =>
  withSid(cjExpediaUrl(`https://www.expedia.ca/carsearch?locn=${encodeURIComponent(`${ville}, Quebec, Canada`)}&time1=1000AM&time2=1000AM`), sid ? sid.slice(0, 64) : sid)

const normVille = (s) => (s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()

// Ville Expedia la plus utile : la ville elle-même si elle est vérifiée, sinon la ville vérifiée la plus proche.
// Renvoie { ville, km } (km = 0 pour la ville elle-même) ou null.
export function villeAutoExpedia(ville, lat, lng) {
  const n = normVille(ville)
  const meme = n && villesAutoExpedia.find((v) => normVille(v.ville) === n)
  if (meme) return { ville: meme.ville, km: 0 }
  const la = Number(lat), ln = Number(lng)
  if (lat == null || lng == null || !Number.isFinite(la) || !Number.isFinite(ln)) return null
  let best = null, bestD = Infinity
  for (const v of villesAutoExpedia) {
    const d = distKm(la, ln, v.lat, v.lng)
    if (d < bestD) { bestD = d; best = v }
  }
  return best ? { ville: best.ville, km: bestD } : null
}

// Lien du bouton « Location d'auto » d'une fiche ou d'une région. Règle :
//  1. à moins de 60 km de Montréal ou de Québec : DiscoverCars de cette ville ;
//  2. ville vérifiée chez Expedia : Expedia dans cette ville ;
//  3. sinon, la plus proche entre la ville Expedia vérifiée et Montréal / Québec (DiscoverCars).
// Renvoie { href, expedia } : expedia vrai si le lien mène à Expedia (dates ajoutées dans le navigateur).
// Sans coordonnées : voir locationAutoSansCoords (ville, puis région, puis DiscoverCars Montréal).
export function locationAutoLien({ ville = null, lat, lng, lang = 'fr', sid = null, region = null }) {
  const la = lat == null || lat === '' ? NaN : Number(lat)
  const ln = lng == null || lng === '' ? NaN : Number(lng)
  if (!Number.isFinite(la) || !Number.isFinite(ln)) return locationAutoSansCoords({ ville, lang, sid, region })
  let dc = null, dcKm = Infinity
  for (const c of AUTO_DC_VILLES) {
    const d = distKm(la, ln, c.lat, c.lng)
    if (d < dcKm) { dcKm = d; dc = c }
  }
  if (dcKm < AUTO_RAYON_DC_KM) return { href: discovercarsUrl(dc.slug, lang), expedia: false }
  const force = AUTO_FORCER[normVille(ville)]
  if (force?.startsWith('dc:')) return { href: discovercarsUrl(force.slice(3), lang), expedia: false }
  if (force) return { href: expediaAutosUrl(force, sid), expedia: true, ville: force }
  const ex = villeAutoExpedia(ville, la, ln)
  if (!ex || (ex.km > 0 && dcKm <= ex.km)) return { href: discovercarsUrl(dc.slug, lang), expedia: false }
  return { href: expediaAutosUrl(ex.ville, sid), expedia: true, ville: ex.ville }
}

// Ville du bouton « Location d'auto » d'une région (numéro de data/filtres.json).
// Sans ville : ville Expedia vérifiée la plus proche du centre de la région.
// Charlevoix (DiscoverCars Québec) et Îles-de-la-Madeleine (DiscoverCars Gaspé) : voir AUTO_FORCER.
export const AUTO_VILLE_REGION = { 3: 'Baie-Saint-Paul', 6: 'Saguenay', 9: 'Gatineau', 10: 'Trois-Rivières', 12: 'Sainte-Adèle', 16: 'Les Îles-de-la-Madeleine' }

// Lien « Location d'auto » d'une région touristique : par son numéro, ou par son nom (fiches).
// Renvoie null si la région est inconnue (ou « Incontournables transversaux », qui n'a pas de centre).
export function locationAutoRegion({ num = null, nom = null, lang = 'fr', sid = null }) {
  const n = normVille(nom)
  const r = num != null
    ? filtres.regions.find((x) => x.num === Number(num))
    : n ? filtres.regions.find((x) => normVille(x.nom_fr) === n) : null
  if (!r || r.num > 19) return null
  return locationAutoLien({ ville: AUTO_VILLE_REGION[r.num] ?? null, lat: r.lat, lng: r.lng, lang, sid })
}

// Fiche sans coordonnées : ville imposée, sinon ville vérifiée chez Expedia (par son nom),
// sinon le lien de sa région, sinon DiscoverCars à l'aéroport de Montréal (jamais l'accueil général de DiscoverCars).
function locationAutoSansCoords({ ville, lang, sid, region }) {
  const force = AUTO_FORCER[normVille(ville)]
  if (force?.startsWith('dc:')) return { href: discovercarsUrl(force.slice(3), lang), expedia: false }
  if (force) return { href: expediaAutosUrl(force, sid), expedia: true, ville: force }
  const ex = villeAutoExpedia(ville, null, null)
  if (ex) return { href: expediaAutosUrl(ex.ville, sid), expedia: true, ville: ex.ville }
  const parRegion = region ? locationAutoRegion({ nom: region, lang, sid }) : null
  return parRegion ?? { href: discovercarsUrl('yul', lang), expedia: false }
}

// ── soNomad (assurance voyage « Visiteurs au Canada ») ────────────────────────
// Liens partenaires reçus de soNomad le 15 décembre 2026 (code JLQC).
// Source unique : changer ici seulement. Français sur les pages fr, anglais ailleurs.
export const SONOMAD_URLS = {
  fr: 'https://www.sonomad.com/fr-ca/partners/jaime-le-quebec/?pCode=JLQC',
  en: 'https://www.sonomad.com/partners/jaime-le-quebec/?pCode=JLQC',
}
export function sonomadUrl(lang) {
  return lang === 'fr' ? SONOMAD_URLS.fr : SONOMAD_URLS.en
}
// Ancien nom, gardé pour le code qui l'importe encore : lien français.
// Pour une page bilingue, utiliser sonomadUrl(lang).
export const SONOMAD_URL = SONOMAD_URLS.fr

// ─── Rubrique « Préparer mon voyage » (étape 4) ──────────────────────────────
// Expedia via CJ (même compte que Booking). Pas de devise forcée : expedia.ca affiche déjà le dollar canadien.
export const cjExpediaUrl = (base) => 'https://www.kqzyfj.com/click-101829987-13859169?url=' + encodeURIComponent(base)

// Recherche d'hôtels Expedia sur une ville (page Hébergements par région), avec sid de suivi CJ.
// Les dates sont ajoutées côté navigateur (startDate, endDate, adults) par components/LienDates.js.
export const expediaHotelsVilleUrl = (ville, sid) =>
  withSid(cjExpediaUrl(`https://www.expedia.ca/Hotel-Search?destination=${encodeURIComponent(`${ville}, Quebec, Canada`)}`), sid)

// Adresses « Vol + Hôtel » copiées sur expedia.ca (à fournir). Vides : repli sur l'accueil d'expedia.ca.
export const EXPEDIA_FORFAIT_MONTREAL = ''
export const EXPEDIA_FORFAIT_QUEBEC = ''

// ─── Skip (SkipTheDishes) via Awin — livraison de repas ──────────────────────
// Lien de suivi Awin reçu le 17 décembre 2026 (marchand 107752). Source unique : changer ici seulement.
export const SKIP_AWIN_BASE = 'https://www.awin1.com/cread.php?awinmid=107752&awinaffid=3087835'

// Villes du Québec où Skip livre : liste « Now Serving » de skipthedishes.com/canada-food-delivery,
// relevée le 17 décembre 2026. Clé = nom de ville normalisé (sans accents, minuscules) ; valeur = page Skip.
const SKIP_VILLES = {
  montreal: 'montreal',
  quebec: 'quebec',
  laval: 'laval',
  longueuil: 'longueuil',
  brossard: 'brossard',
  gatineau: 'gatineau',
  sherbrooke: 'sherbrooke',
  'trois-rivieres': 'trois-rivieres',
  saguenay: 'saguenay',
  levis: 'levis',
  rimouski: 'rimouski',
  'rouyn-noranda': 'rouyn-noranda',
  terrebonne: 'terrebonne',
  repentigny: 'repentigny',
  'saint-jerome': 'saint-jerome',
  'saint-jean-sur-richelieu': 'saint-jean-sur-richelieu',
  'saint-eustache': 'saint-eustache',
  'saint-constant': 'saint-constant',
  'saint-bruno-de-montarville': 'saint-bruno-de-montarville',
  'sainte-therese': 'sainte-therese',
  blainville: 'blainville',
  granby: 'granby',
  drummondville: 'drummondville',
  victoriaville: 'victoriaville',
  'salaberry-de-valleyfield': 'salaberry-de-valleyfield',
  'vaudreuil-dorion': 'vaudreuil-dorion',
  chateauguay: 'chateauguay',
  'cote-saint-luc': 'cote-saint-luc',
  kirkland: 'kirkland',
}

// Lien Skip vers la page du quartier (SKIP_QUARTIERS) ou de la ville (français sur les pages fr, anglais ailleurs).
// Renvoie null si Skip ne livre pas dans cette ville : le bouton ne s'affiche pas.
// emplacement : ajouté en clickref pour le suivi Awin.
// Fiches de Montréal dont le quartier a une page Skip bien garnie (relevé du 22 décembre 2026).
// Clé = slug de la fiche ; valeur = page quartier Skip (city-area/montreal/…). Les autres fiches mènent à la page de la ville.
// Pages quartier presque vides écartées : Vieux-Montréal, Quartier chinois, Quartier du Musée (2 restos ou moins),
// et tous les quartiers de Québec (Vieux-Québec–Montcalm : 3 restos). Centre-ville, Plateau, Rosemont et Hochelaga : 24 ; Côte-des-Neiges : 14.
const SKIP_QUARTIERS = {
  'vieux-montreal-et-la-place-jacques-cartier': 'montreal/centre-ville',
  'basilique-notre-dame-de-montreal': 'montreal/centre-ville',
  'marche-bonsecours': 'montreal/centre-ville',
  'pointe-a-calliere-cite-darcheologie-et-dhistoire-de-montreal': 'montreal/centre-ville',
  'chateau-ramezay-musee-et-site-historique-de-montreal': 'montreal/centre-ville',
  'quartier-chinois-de-montreal': 'montreal/centre-ville',
  'musee-des-beaux-arts-de-montreal': 'montreal/centre-ville',
  'musee-dart-contemporain-de-montreal': 'montreal/centre-ville',
  'parc-jean-drapeau-ile-sainte-helene-et-ile-notre-dame': 'montreal/centre-ville',
  'biosphere': 'montreal/centre-ville',
  'casino-de-montreal': 'montreal/centre-ville',
  'parc-du-mont-royal': 'montreal/le-plateau-mont-royal',
  'jardin-botanique-de-montreal': 'montreal/rosemont-la-petite-patrie',
  'marche-jean-talon': 'montreal/rosemont-la-petite-patrie',
  'biodome-de-montreal': 'montreal/mercier-hochelaga-maisonneuve',
  'planetarium-rio-tinto-alcan': 'montreal/mercier-hochelaga-maisonneuve',
  'oratoire-saint-joseph-du-mont-royal': 'montreal/cote-des-neiges',
}

export function skipUrl(ville, lang = 'fr', emplacement = null, slugFiche = null) {
  const slug = SKIP_VILLES[normCity(ville)]
  if (!slug) return null
  const quartier = slugFiche ? SKIP_QUARTIERS[slugFiche] : null
  const chemin = quartier ? `city-area/${quartier}` : `cities/${slug}`
  const page = `https://www.skipthedishes.com/${lang === 'fr' ? 'fr/' : ''}${chemin}`
  const lien = `${SKIP_AWIN_BASE}&ued=${encodeURIComponent(page)}`
  return emplacement ? `${lien}&clickref=${encodeURIComponent(emplacement)}` : lien
}
