// Autonomie d'une auto électrique et arrêts de recharge pour le road trip.
// Règle de Fox : autonomie annoncée − 20 % (on recharge à 80 % sur la route), −25 % l'hiver,
// puis − 40 km de marge pour ne jamais tomber en panne. Valeurs estimatives.
export const EV_RECHARGE_PCT = 0.8
export const EV_COEFF_HIVER = 0.75
export const EV_MARGE_KM = 40
export const EV_RECHARGE_MIN = { summer: 45, winter: 65 }
export const EV_AUTONOMIE_DEFAUT = 400
const ECART_ROUTE_KM = 3      // borne retenue si elle est à 3 km ou moins du trajet
const ECART_ENTRE_RECHARGES = 20 // pas deux recharges à moins de 20 km l'une de l'autre
const RAYON_SECOURS_KM = 30   // sans borne sur le trajet : la plus proche du point, dans ce rayon

export function autonomieUtile(annoncee, season) {
  const a = Number(annoncee)
  if (!Number.isFinite(a) || a < 100) return null
  const km = a * EV_RECHARGE_PCT * (season === 'winter' ? EV_COEFF_HIVER : 1) - EV_MARGE_KM
  return Math.max(Math.round(km), 50)
}

// Polyline encodée (précision 5, format OpenRouteService) → [[lat, lng], …]
function decoder(str) {
  const pts = []
  let i = 0, lat = 0, lng = 0
  while (i < str.length) {
    for (const axe of [0, 1]) {
      let b, shift = 0, res = 0
      do { b = str.charCodeAt(i++) - 63; res |= (b & 0x1f) << shift; shift += 5 } while (b >= 0x20)
      const dd = (res & 1) ? ~(res >> 1) : (res >> 1)
      if (axe === 0) lat += dd; else lng += dd
    }
    pts.push([lat / 1e5, lng / 1e5])
  }
  return pts
}

function distKm(a, b) {
  const R = 6371, r = (x) => x * Math.PI / 180
  const h = Math.sin(r(b[0] - a[0]) / 2) ** 2 + Math.cos(r(a[0])) * Math.cos(r(b[0])) * Math.sin(r(b[1] - a[1]) / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h))
}

// Tracé du tronçon : points + distance cumulée, ramenée à la distance officielle du tronçon
function trace(leg) {
  let pts = typeof leg.geometry === 'string' && leg.geometry.length > 0 ? decoder(leg.geometry) : []
  if (pts.length < 2) {
    if (leg.fromLat == null || leg.toLat == null) return null
    pts = [[Number(leg.fromLat), Number(leg.fromLng)], [Number(leg.toLat), Number(leg.toLng)]]
  }
  const cumul = [0]
  for (let i = 1; i < pts.length; i++) cumul.push(cumul[i - 1] + distKm(pts[i - 1], pts[i]))
  const longueur = cumul[cumul.length - 1] || 1
  const echelle = (Number(leg.distanceKm) || longueur) / longueur
  return { pts, cumul: cumul.map(c => c * echelle) }
}

function pointA(t, km) {
  const { pts, cumul } = t
  for (let i = 1; i < pts.length; i++) {
    if (cumul[i] >= km) {
      const seg = cumul[i] - cumul[i - 1]
      const f = seg > 0 ? (km - cumul[i - 1]) / seg : 0
      return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f]
    }
  }
  return pts[pts.length - 1]
}

// Position d'un point sur le tracé : { km depuis le début, écart au tracé en km }
function projeter(t, p) {
  const { pts, cumul } = t
  const kx = 111.32 * Math.cos(p[0] * Math.PI / 180), ky = 110.57
  let meilleur = { km: 0, ecart: Infinity }
  for (let i = 1; i < pts.length; i++) {
    const ax = (pts[i - 1][1] - p[1]) * kx, ay = (pts[i - 1][0] - p[0]) * ky
    const bx = (pts[i][1] - p[1]) * kx, by = (pts[i][0] - p[0]) * ky
    const dx = bx - ax, dy = by - ay
    const l2 = dx * dx + dy * dy
    const f = l2 > 0 ? Math.min(Math.max(-(ax * dx + ay * dy) / l2, 0), 1) : 0
    const ex = ax + dx * f, ey = ay + dy * f
    const ecart = Math.sqrt(ex * ex + ey * ey)
    if (ecart < meilleur.ecart) meilleur = { km: cumul[i - 1] + (cumul[i] - cumul[i - 1]) * f, ecart }
  }
  return meilleur
}

function bornesDuTroncon(t, parcs) {
  if (!parcs?.length) return []
  let s = 90, n = -90, o = 180, e = -180
  for (const [la, ln] of t.pts) { s = Math.min(s, la); n = Math.max(n, la); o = Math.min(o, ln); e = Math.max(e, ln) }
  const m = 0.06
  return parcs
    .filter(p => p.la >= s - m && p.la <= n + m && p.ln >= o - m * 1.5 && p.ln <= e + m * 1.5)
    .map(p => ({ parc: p, ...projeter(t, [p.la, p.ln]) }))
    .filter(c => c.ecart <= ECART_ROUTE_KM)
    .sort((a, b) => a.km - b.km)
}

function plusProche(parcs, point) {
  let best = null, d = Infinity
  for (const p of parcs || []) {
    const k = distKm(point, [p.la, p.ln])
    if (k < d) { d = k; best = p }
  }
  return best && d <= RAYON_SECOURS_KM ? { parc: best, ecart: d } : null
}

// days : journées, chaque journée = legs dans l'ordre (distanceKm peut être null).
// parcs : bornes rapides de 50 kW et plus (data/circuit-electrique-brcc.json).
// L'auto est supposée chargée au départ et chaque matin (recharge pendant la nuit).
// Retour : { [leg.id]: [{ km, parc|null, ecartKm, lat, lng, surTrajet }] }
export function planRecharges(days, utile, parcs = []) {
  const out = {}
  if (!utile) return out
  for (const day of days) {
    let restant = utile
    for (const leg of day) {
      const d = Number(leg?.distanceKm)
      if (!leg || !Number.isFinite(d) || d <= 0) continue
      if (d <= restant) { restant -= d; continue }
      const t = trace(leg)
      const candidats = t ? bornesDuTroncon(t, parcs) : []
      let pos = 0, rechargeDansTroncon = false
      const arrets = []
      while (d - pos > restant) {
        const limite = pos + restant
        const min = rechargeDansTroncon ? pos + ECART_ENTRE_RECHARGES : -1
        const choix = candidats.filter(c => c.km > min && c.km <= limite).pop()
        if (choix) {
          arrets.push({ km: Math.round(choix.km), parc: choix.parc, ecartKm: Math.round(choix.ecart * 10) / 10, lat: choix.parc.la, lng: choix.parc.ln, surTrajet: true })
          pos = choix.km
        } else {
          const pt = t ? pointA(t, limite) : null
          const proche = pt ? plusProche(parcs, pt) : null
          arrets.push({ km: Math.round(limite), parc: proche?.parc ?? null, ecartKm: proche ? Math.round(proche.ecart) : null, lat: proche?.parc.la ?? pt?.[0] ?? null, lng: proche?.parc.ln ?? pt?.[1] ?? null, surTrajet: false })
          pos = limite
        }
        restant = utile
        rechargeDansTroncon = true
      }
      restant -= (d - pos)
      if (arrets.length) out[leg.id] = arrets
    }
  }
  return out
}

// Liens : carte officielle du Circuit électrique, itinéraire Google Maps vers la borne, recherche autour d'un point
export function lienCircuitElectrique(lang) {
  return lang === 'fr' ? 'https://www.lecircuitelectrique.com/trouver-une-borne' : 'https://www.lecircuitelectrique.com/en/finding-a-station'
}
export function lienVersBorne(lat, lng) {
  return `https://www.google.com/maps/search/?api=1&query=${Number(lat).toFixed(5)}%2C${Number(lng).toFixed(5)}`
}
export function lienBornesPres(lat, lng, lang) {
  const q = lang === 'fr' ? 'borne+de+recharge+rapide' : 'ev+fast+charging+station'
  return `https://www.google.com/maps/search/${q}/@${Number(lat).toFixed(5)},${Number(lng).toFixed(5)},11z`
}
