import { getAllArticles } from '@/lib/articles'
import { LANGS } from '@/lib/i18n'
import { viatorUrl, bookingRegionUrl, discovercarsUrl, withSid, sonomadUrl } from '@/lib/affiliates'

// Éléments du cadre « À découvrir ». Une seule carte fixe par page vue, tirée au hasard (pondéré)
// côté navigateur (components/CadreDynamique.js). Le composant écarte la page déjà ouverte et ses
// pages parentes, ainsi que les types de pages listés dans masquerSur (fiches, articles, regions).
// Colonne « masquer_sur » de la feuille : remplace la valeur du code ; « aucune » = rien de masqué ;
// case vide ou colonne absente = valeur du code.
// Le code fournit les éléments par défaut ; une feuille Google publiée en CSV (variable
// d'environnement CADRE_CSV_URL) décide de leur état (actif, pages, poids, dates) et peut
// remplacer leurs textes, ou ajouter de nouveaux éléments. Feuille absente ou illisible :
// comportement du code, sans erreur visible.
// Règle des 21 jours pour l'article : appliquée dans le composant (la date du jour change sans rebuild).

const PAGES_VALIDES = ['toutes', 'fiches', 'articles', 'regions']
const TYPES_PAGES = ['fiches', 'articles', 'regions']
const DOMAINES_PROPRES = ['jaimelequebec.com', 'jaimelequebec.org']

// ─── Éléments par défaut (code) ───────────────────────────────────────────────
// Liste complète, y compris les éléments inactifs ou sans lien.
function elementsParDefaut(lang) {
  const fr = lang === 'fr'
  const l = (p) => `/${lang}${p}`
  const base = { pages: 'toutes', poids: 1, duree: 8, debut: null, fin: null, bouton: '', image: '', masquerSur: [] }
  const liste = []

  const dernier = getAllArticles(lang)[0]
  if (dernier) {
    const c = dernier[lang] || dernier.en || dernier.fr
    liste.push({
      ...base, id: 'dernier-article', type: 'article', actif: true, illustration: 'article',
      titre: c.titre,
      texte: c.resume.length > 140 ? c.resume.slice(0, 137).trimEnd() + '…' : c.resume,
      lien: l(`/articles/${dernier.slug}`), date: dernier.date,
    })
  }

  liste.push(
    {
      ...base, id: 'viator', type: 'partenaire', actif: true, illustration: 'activites', masquerSur: ['regions'],
      titre: fr ? 'Visites guidées et activités' : 'Guided tours and activities',
      texte: fr ? 'Réservez des expériences partout au Québec.' : 'Book experiences across Québec.',
      lien: viatorUrl(lang, 'cadre-viator'),
    },
    {
      ...base, id: 'booking', type: 'partenaire', actif: true, illustration: 'hotel', masquerSur: ['fiches'],
      titre: fr ? 'Hôtels au Québec' : 'Hotels in Québec',
      texte: fr ? 'Comparez et réservez votre hébergement.' : 'Compare and book your stay.',
      lien: withSid(bookingRegionUrl(lang), 'cadre-booking'),
    },
    {
      ...base, id: 'discovercars', type: 'partenaire', actif: true, illustration: 'auto',
      titre: fr ? "Location d'auto" : 'Car rental',
      texte: fr ? 'Comparez les offres de location pour votre road trip.' : 'Compare rental offers for your road trip.',
      // Lien par défaut (articles) : DiscoverCars à l'aéroport de Montréal. Pages région et fiches : le composant
      // remplace ce lien par celui du bouton « Location d'auto » de la page (prop auto, Expedia hors Montréal et Québec).
      lien: discovercarsUrl('yul', lang),
    },
    {
      // La carte suit la case « actif » de la feuille.
      ...base, id: 'sonomad', type: 'partenaire', actif: true, illustration: 'sonomad',
      titre: fr ? 'Assurance voyage au Canada' : 'Travel insurance for Canada',
      texte: fr ? 'Une assurance pensée pour les visiteurs. À regarder avant de partir.' : 'Insurance designed for visitors. Worth a look before you leave.',
      lien: sonomadUrl(lang),
    },
    {
      ...base, id: 'preparer-voyage', type: 'rubrique', actif: true, illustration: 'voyage',
      titre: fr ? 'Préparer mon voyage' : 'Plan my trip',
      texte: fr ? 'Tout ce qu’il faut savoir avant de partir.' : 'Everything to know before you go.',
      lien: l('/preparer-mon-voyage'),
    },
    {
      ...base, id: 'explorer-regions', type: 'rubrique', actif: true, illustration: 'region',
      titre: fr ? 'Explorer les régions' : 'Explore the regions',
      texte: fr ? '19 régions, leurs activités et leurs incontournables.' : '19 regions, their activities and must-sees.',
      lien: l('/activites'),
    },
  )
  return liste
}

// ─── Lecture de la feuille (CSV) ──────────────────────────────────────────────
// Analyseur CSV (guillemets, virgules et retours à la ligne dans les cases).
export function parseCsv(texte) {
  const rows = []
  let row = [], cell = '', q = false
  const t = texte.replace(/^\uFEFF/, '')
  for (let i = 0; i < t.length; i++) {
    const c = t[i]
    if (q) {
      if (c === '"') { if (t[i + 1] === '"') { cell += '"'; i++ } else q = false }
      else cell += c
    } else if (c === '"') q = true
    else if (c === ',') { row.push(cell); cell = '' }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && t[i + 1] === '\n') i++
      row.push(cell); cell = ''
      if (row.some((x) => x.trim() !== '')) rows.push(row)
      row = []
    } else cell += c
  }
  row.push(cell)
  if (row.some((x) => x.trim() !== '')) rows.push(row)
  return rows
}

const norm = (s) => (s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()

async function lireFeuille() {
  const url = process.env.CADRE_CSV_URL
  if (!url || !/^https:\/\//i.test(url)) return []
  try {
    const res = await fetch(url, { next: { revalidate: 600 } })
    if (!res.ok) return []
    const lignes = parseCsv(await res.text())
    if (lignes.length < 2) return []
    const cols = lignes[0].map(norm)
    if (!cols.includes('id')) return []
    return lignes.slice(1).map((cells) => {
      const o = {}
      cols.forEach((c, i) => { if (c) o[c] = (cells[i] ?? '').trim() })
      return o
    }).filter((o) => o.id)
  } catch {
    return []
  }
}

// ─── Validation des cases ─────────────────────────────────────────────────────
function dateValide(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s || '')) return null
  const d = new Date(s + 'T00:00:00Z')
  return Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== s ? null : s
}

// Lien accepté : http(s) complet, ou chemin interne (préfixé par la langue si absente). Sinon null.
function lienValide(brut, lang) {
  const s = (brut || '').trim()
  if (!s) return null
  if (/^https?:\/\//i.test(s)) {
    try { new URL(s); return s } catch { return null }
  }
  if (s.startsWith('/') && !s.startsWith('//')) {
    const premier = s.split('/')[1]
    return LANGS.includes(premier) ? s : `/${lang}${s}`
  }
  return null
}

const estExterne = (lien) => {
  if (!/^https?:\/\//i.test(lien)) return false
  try { return !DOMAINES_PROPRES.includes(new URL(lien).hostname.replace(/^www\./, '')) } catch { return true }
}

// Images : toujours locales (règle du projet), donc chemin commençant par « / » seulement.
const imageValide = (s) => (s && s.startsWith('/') && !s.startsWith('//') ? s : '')

// Liste de types de pages (virgules ou espaces). « aucune » = []. Case vide : null (valeur du code).
function listeTypes(s) {
  const v = norm(s)
  if (!v) return null
  if (v === 'aucune') return []
  return [...new Set(v.split(/[\s,;]+/).filter((x) => TYPES_PAGES.includes(x)))]
}

const ouiNon = (s) => {
  const v = norm(s)
  if (['oui', 'o', 'yes', 'y', 'true', '1'].includes(v)) return true
  if (['non', 'n', 'no', 'false', '0'].includes(v)) return false
  return null // case vide ou illisible : on garde la valeur du code
}

// ─── Fusion code + feuille ────────────────────────────────────────────────────
function fusionner(defauts, lignes, lang) {
  const fr = lang === 'fr'
  const parId = new Map(defauts.map((e) => [e.id, { ...e }]))

  for (const l of lignes) {
    const id = norm(l.id).replace(/\s+/g, '-')
    if (!id) continue
    const titre = fr ? l.titre_fr : l.titre_en || l.titre_fr
    const texte = fr ? l.texte_fr : l.texte_en || l.texte_fr
    const bouton = fr ? l.bouton_fr : l.bouton_en || l.bouton_fr
    const actif = ouiNon(l.actif)
    const lien = lienValide(l.lien, lang)
    const existant = parId.get(id)

    // Champs communs (pages, poids, dates), ignorés s'ils sont mal remplis
    const commun = {}
    if (PAGES_VALIDES.includes(norm(l.pages))) commun.pages = norm(l.pages)
    const poids = Number(String(l.poids ?? '').replace(',', '.'))
    if (l.poids !== '' && Number.isFinite(poids) && poids >= 0) commun.poids = poids
    // Durée d'affichage en secondes : 8 par défaut (case vide ou illisible), 3 au minimum
    const duree = Number(String(l.duree_secondes ?? '').replace(',', '.'))
    if (l.duree_secondes !== '' && Number.isFinite(duree)) commun.duree = Math.max(3, duree)
    const masquer = listeTypes(l.masquer_sur)
    if (masquer) commun.masquerSur = masquer
    if (dateValide(l.debut)) commun.debut = l.debut
    if (dateValide(l.fin)) commun.fin = l.fin

    if (existant) {
      const e = { ...existant, ...commun }
      if (actif !== null) e.actif = actif
      if (titre) e.titre = titre
      if (texte) e.texte = texte
      if (bouton) e.bouton = bouton
      if (lien) e.lien = lien
      if (imageValide(l.image)) e.image = imageValide(l.image)
      parId.set(id, e)
    } else {
      // Nouvel élément : minimum titre_fr, lien valide, actif = oui
      if (!l.titre_fr || !lien || actif !== true) continue
      parId.set(id, {
        id, actif: true, pages: 'toutes', poids: 1, duree: 8, debut: null, fin: null, masquerSur: [], ...commun,
        type: estExterne(lien) ? 'partenaire' : 'rubrique',
        illustration: 'region',
        titre, texte: texte || '', bouton: bouton || '', image: imageValide(l.image), lien,
      })
    }
  }
  return [...parId.values()]
}

const retenus = (liste) => liste.filter((e) => e.actif && e.lien && e.titre)

// Éléments du code, filtrés (utilisé par les pages comme valeur de repli).
export function getElementsCadre(lang = 'fr') {
  return retenus(elementsParDefaut(lang))
}

// Code + feuille, pour toutes les langues (route /api/cadre).
export async function getElementsCadreFusionnes() {
  const lignes = await lireFeuille()
  const out = {}
  for (const lang of LANGS) {
    const defauts = elementsParDefaut(lang)
    try {
      out[lang] = retenus(lignes.length ? fusionner(defauts, lignes, lang) : defauts)
    } catch {
      out[lang] = retenus(defauts)
    }
  }
  return { feuille: lignes.length > 0, elements: out }
}
