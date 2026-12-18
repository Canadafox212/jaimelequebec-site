// Dates de séjour choisies par le visiteur (page Hébergements par région).
// Gardées dans le localStorage du navigateur (aucun compte, aucun cookie, rien envoyé à un serveur).

// Régions très touristiques l'été : la page affiche « Beaucoup d'établissements ouvrent seulement l'été… ».
// Pour modifier la liste : ajouter ou retirer des numéros de région (voir data/filtres.json).
//   3 Charlevoix · 4 Gaspésie · 5 Bas-Saint-Laurent · 6 Saguenay–Lac-Saint-Jean · 7 Côte-Nord · 16 Îles-de-la-Madeleine
export const REGIONS_SAISONNIERES = [3, 4, 5, 6, 7, 16]

const CLE = 'jlq_dates_hebergement'
const EVENEMENT = 'jlq-dates-hebergement'

const dateLocale = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const aujourdhui = () => dateLocale()
export const lendemain = (iso) => { const d = new Date(`${iso}T12:00:00`); d.setDate(d.getDate() + 1); return dateLocale(d) }

// Renvoie { arrivee, depart, adultes } si les dates sont valides, sinon null.
// Valide = format AAAA-MM-JJ, arrivée pas dans le passé, départ après l'arrivée, adultes entre 1 et 12.
export function validerDates({ arrivee, depart, adultes }) {
  const re = /^\d{4}-\d{2}-\d{2}$/
  const n = Math.round(Number(adultes))
  if (!re.test(arrivee || '') || !re.test(depart || '')) return null
  if (arrivee < aujourdhui() || depart <= arrivee) return null
  if (!(n >= 1 && n <= 12)) return null
  return { arrivee, depart, adultes: n }
}

export function analyserDates(brut) {
  if (!brut) return null
  try { return validerDates(JSON.parse(brut)) } catch { return null }
}

export function lireDatesBrut() {
  try { return window.localStorage.getItem(CLE) || '' } catch { return '' }
}
export function enregistrerDates(d) {
  try {
    if (d) window.localStorage.setItem(CLE, JSON.stringify(d))
    else window.localStorage.removeItem(CLE)
  } catch {}
  window.dispatchEvent(new Event(EVENEMENT))
}
export function abonnerDates(rappel) {
  window.addEventListener(EVENEMENT, rappel)
  window.addEventListener('storage', rappel)
  return () => { window.removeEventListener(EVENEMENT, rappel); window.removeEventListener('storage', rappel) }
}

// Ajoute les dates à l'adresse de destination encodée dans url= d'un lien CJ (le sid et le reste du lien ne changent pas).
//   Booking : checkin, checkout, group_adults   ·   Expedia : startDate, endDate, adults
export function avecDates(lien, famille, { arrivee, depart, adultes }) {
  const noms = famille === 'expedia'
    ? ['startDate', 'endDate', 'adults']
    : ['checkin', 'checkout', 'group_adults']
  const m = lien.match(/([?&]url=)([^&]+)/)
  if (!m) return lien
  const cible = decodeURIComponent(m[2])
  const nouvelle = `${cible}${cible.includes('?') ? '&' : '?'}${noms[0]}=${arrivee}&${noms[1]}=${depart}&${noms[2]}=${adultes}`
  return lien.replace(m[0], () => m[1] + encodeURIComponent(nouvelle))
}

// Location d'auto Expedia (carsearch) : prise en charge date1, remise date2, au format AAAA-MM-JJ.
// Dates du visiteur s'il en a choisi (page Hébergements), sinon dans 7 jours pour 3 jours.
// Le visiteur peut toujours changer les dates sur Expedia.
const plusJours = (iso, n) => { const d = new Date(`${iso}T12:00:00`); d.setDate(d.getDate() + n); return dateLocale(d) }
export function datesAuto(brut) {
  const d = analyserDates(brut)
  if (d) return { arrivee: d.arrivee, depart: d.depart }
  const arrivee = plusJours(aujourdhui(), 7)
  return { arrivee, depart: plusJours(arrivee, 3) }
}
export function avecDatesAuto(lien, { arrivee, depart }) {
  const m = lien.match(/([?&]url=)([^&]+)/)
  if (!m) return lien
  const cible = decodeURIComponent(m[2])
  const nouvelle = `${cible}${cible.includes('?') ? '&' : '?'}date1=${arrivee}&date2=${depart}`
  return lien.replace(m[0], () => m[1] + encodeURIComponent(nouvelle))
}
