import hotelAffiliations from '@/data/hotel-affiliations.json'

// ─── Identifiants affiliés ────────────────────────────────────────────────────
// Remplir ces valeurs dès réception des IDs — tous les liens du site
// se mettront à jour automatiquement.

const IDS = {
  gyg:     'A069RD0',   // GetYourGuide  → partner_id reçu lors de l'inscription
  viator:  'P00309379',   // Viator        → pid reçu lors de l'inscription
}

// ─── GetYourGuide ─────────────────────────────────────────────────────────────
// destination : slug GYG (ex: 'province-de-quebec-l561', 'montreal-l157')
export function gygUrl(destination = 'province-de-quebec-l561', lang = 'fr') {
  const locale = lang === 'fr' ? 'fr-fr' : 'en'
  const base   = `https://www.getyourguide.com/${locale}/${destination}/`
  return IDS.gyg ? `${base}?partner_id=${IDS.gyg}` : base
}

// ─── Viator ───────────────────────────────────────────────────────────────────
// emplacement : code de campagne optionnel (accueil, pied-page, sites), ajouté en fin de lien.
export function viatorUrl(lang = 'fr', emplacement = null) {
  const locale = lang === 'fr' ? 'fr-FR' : 'en-US'
  const base   = `https://www.viator.com/${locale}/searchResults/all?text=province+de+quebec`
  if (!IDS.viator) return base
  const url = `${base}&pid=${IDS.viator}&mcid=42383&medium=link`
  return emplacement ? `${url}&campaign=${encodeURIComponent(emplacement)}` : url
}

// ─── Booking.com via CJ ───────────────────────────────────────────────────────
// Même lien de suivi que data/hotel-affiliations.json
export function cjBookingUrl(base) {
  return 'https://www.dpbolvw.net/click-101829987-17288959?url=' + encodeURIComponent(base)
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

// ─── Booking.com — hébergement individuel (table maître) ──────────────────────
// Table centrale : data/hotel-affiliations.json, une entrée par hebergement_id.
// N'affiche un bouton que si l'entrée existe ET status === 'verified' — un lien
// "probable"/"ambiguous"/"not_found" ne doit jamais être publié automatiquement.
export function getHotelAffiliation(hebergementId) {
  if (!hebergementId) return null
  const entry = hotelAffiliations[hebergementId]
  if (!entry || entry.status !== 'verified' || !entry.affiliate_url) return null
  return entry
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
  return `https://www.discovercars.com/${locale}${path}?a_aid=${AID}`
}
