import hotelAffiliations from '@/data/hotel-affiliations.json'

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
// (« Montréal », « Québec ») converti en destination. Pas de recherche par mots : Viator y mélange des
// activités du monde entier. Page de destination officielle : /<locale>/x/d<ID>-ttd
const VIATOR_PROVINCE = 264
function viatorDestination(cible) {
  if (typeof cible === 'number') return cible
  const t = String(cible ?? '').split(',')[0].normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase()
  if (t === 'montreal') return 625
  if (t === 'quebec') return 626
  return VIATOR_PROVINCE
}
export function viatorUrl(lang = 'fr', emplacement = null, cible = VIATOR_PROVINCE) {
  const locale = lang === 'fr' ? 'fr-FR' : 'en-US'
  const base   = `https://www.viator.com/${locale}/x/d${viatorDestination(cible)}-ttd`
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

// ─── Booking.com — page région/destination ───────────────────────────────────
export function bookingRegionUrl(lang = 'fr') {
  const base = `https://www.booking.com/region/ca/quebec.${lang}.html`
  return cjBookingUrl(base)
}

// ─── Booking.com — page région par slug (ex: 'gaspesie') ─────────────────────
export function bookingRegionPageUrl(slug, lang = 'fr') {
  return cjBookingUrl(`https://www.booking.com/region/ca/${slug}.${lang}.html`)
}

// ─── Booking.com — recherche par ville (road trip, fiches sites) ──────────────
// Utilise les pages de destination /city/ca/ (stables, pas de recherche textuelle fragile)
function toBookingSlug(ville) {
  return ville
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[\s']+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}
export function bookingSearchUrl(ville, lang = 'fr') {
  const slug = toBookingSlug(ville)
  const base = `https://www.booking.com/city/ca/${slug}.${lang}.html`
  return cjBookingUrl(base)
}

// ─── Booking.com — recherche par ville (résultats de recherche, via CJ) ───────
// Les pages /city/ca/<ville>.html n'existent pas pour toutes les localités : on passe par la recherche.
export function bookingVilleResultatsUrl(ville, lang = 'fr') {
  const locale = lang === 'en' ? 'en-gb' : lang // Booking : anglais = en-gb
  const ss = `${ville}, Québec, Canada`
  return cjBookingUrl(`https://www.booking.com/searchresults.${locale}.html?ss=${encodeURIComponent(ss)}`)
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
  withSid(cjExpediaUrl(`https://www.expedia.ca/Hotel-Search?destination=${encodeURIComponent(`${ville}, Québec, Canada`)}`), sid)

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

// Lien Skip vers la page de la ville (français sur les pages fr, anglais ailleurs).
// Renvoie null si Skip ne livre pas dans cette ville : le bouton ne s'affiche pas.
// emplacement : ajouté en clickref pour le suivi Awin.
export function skipUrl(ville, lang = 'fr', emplacement = null) {
  const slug = SKIP_VILLES[normCity(ville)]
  if (!slug) return null
  const page = `https://www.skipthedishes.com/${lang === 'fr' ? 'fr/' : ''}cities/${slug}`
  const lien = `${SKIP_AWIN_BASE}&ued=${encodeURIComponent(page)}`
  return emplacement ? `${lien}&clickref=${encodeURIComponent(emplacement)}` : lien
}
