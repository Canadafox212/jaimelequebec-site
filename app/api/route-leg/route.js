export const runtime = 'edge'

const ORS_URL = 'https://api.heigit.org/openrouteservice/v2/directions/driving-car/json'

// Traverses saisonnières du Saint-Laurent : jamais prises par le calcul automatique.
// Les traverses à l'année (Matane–Baie-Comeau, Matane–Godbout, Tadoussac–Baie-Sainte-Catherine,
// Québec–Lévis, Sorel-Tracy–Saint-Ignace, L'Isle-aux-Coudres…) restent permises.
// Le visiteur peut quand même ajouter un port saisonnier comme étape (traversier: true).
const QUAIS_SAISONNIERS = [
  { nom: 'Rivière-du-Loup',  lat: 47.8269, lng: -69.5345, km: 6 },
  { nom: 'Saint-Siméon',     lat: 47.8385, lng: -69.8833, km: 6 },
  { nom: 'Trois-Pistoles',   lat: 48.1192, lng: -69.1788, km: 6 },
  { nom: 'Les Escoumins',    lat: 48.3567, lng: -69.5186, km: 6 },
  { nom: 'Rimouski',         lat: 48.4500, lng: -68.5200, km: 10 },
  { nom: 'Forestville',      lat: 48.7380, lng: -69.0700, km: 10 },
]
// extra_info « waytype » d'OpenRouteService : 9 = traversier.
// En secours, une traversée se voit aussi dans la géométrie : un saut de plus de 5 km entre deux points.
const WAYTYPE_TRAVERSIER = 9
const SAUT_KM = 5

function distKm(lat1, lng1, lat2, lng2) {
  const R = 6371, r = (d) => d * Math.PI / 180
  const a = Math.sin(r(lat2 - lat1) / 2) ** 2 + Math.cos(r(lat1)) * Math.cos(r(lat2)) * Math.sin(r(lng2 - lng1) / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

// Polyline encodée (précision 5) → [[lat, lng], …]
function decoder(str) {
  const pts = []
  let i = 0, lat = 0, lng = 0
  while (i < str.length) {
    for (const axe of [0, 1]) {
      let b, shift = 0, res = 0
      do { b = str.charCodeAt(i++) - 63; res |= (b & 0x1f) << shift; shift += 5 } while (b >= 0x20)
      const d = (res & 1) ? ~(res >> 1) : (res >> 1)
      if (axe === 0) lat += d; else lng += d
    }
    pts.push([lat / 1e5, lng / 1e5])
  }
  return pts
}

// Milieux des tronçons en traversier saisonnier (sur l'eau), pour les éviter au calcul suivant
function traversesSaisonnieres(route) {
  const geo = typeof route.geometry === 'string' ? decoder(route.geometry) : null
  if (!geo) return []
  const ex = route.extras ?? {}
  const sections = ((ex.waytype ?? ex.waytypes)?.values ?? []).filter(([, , v]) => v === WAYTYPE_TRAVERSIER)
  for (let i = 0; i < geo.length - 1; i++) {
    if (distKm(geo[i][0], geo[i][1], geo[i + 1][0], geo[i + 1][1]) > SAUT_KM) sections.push([i, i + 1])
  }
  const pres = (p) => QUAIS_SAISONNIERS.some(q => distKm(p[0], p[1], q.lat, q.lng) <= q.km)
  const milieux = []
  for (const [debut, fin] of sections) {
    const a = geo[debut], b = geo[fin]
    if (!a || !b) continue
    if (!(pres(a) || pres(b))) continue
    // Milieu de la traversée : moyenne des deux points du milieu (sur l'eau même si le tronçon n'a que 2 points)
    const m1 = geo[Math.floor((debut + fin) / 2)], m2 = geo[Math.ceil((debut + fin) / 2)]
    milieux.push([(m1[0] + m2[0]) / 2, (m1[1] + m2[1]) / 2])
  }
  return milieux
}

function carre([lat, lng]) {
  const d = 0.01 // environ 1 km, au milieu du fleuve
  return [[[lng - d, lat - d], [lng + d, lat - d], [lng + d, lat + d], [lng - d, lat + d], [lng - d, lat - d]]]
}

async function appelerOrs(apiKey, coordinates, aEviter, signal) {
  const body = { coordinates, extra_info: ['waytype'] }
  if (aEviter.length) body.options = { avoid_polygons: { type: 'MultiPolygon', coordinates: aEviter.map(carre) } }
  const res = await fetch(ORS_URL, {
    method: 'POST',
    headers: { Authorization: apiKey, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  })
  const text = await res.text()
  let data = null
  try { data = JSON.parse(text) } catch {}
  if (!res.ok || !data) {
    console.error('[route-leg] ORS HTTP', res.status, text.slice(0, 200))
    return null
  }
  return data.routes?.[0] ?? null
}

export async function POST(request) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 9000)
  try {
    const { fromLat, fromLng, toLat, toLng, traversier } = await request.json()
    const apiKey = process.env.openrouteservice
    if (!apiKey) return Response.json({ error: 'No API key' }, { status: 500 })
    const coordinates = [[fromLng, fromLat], [toLng, toLat]]

    // Jusqu'à 3 essais : si le trajet passe par une traverse saisonnière, on la bloque et on recalcule.
    // Un tronçon qui part d'un port choisi par le visiteur (traversier: true) garde toutes les traverses.
    const aEviter = []
    let route = null
    for (let essai = 0; essai < 3; essai++) {
      route = await appelerOrs(apiKey, coordinates, aEviter, ctrl.signal)
      if (!route || traversier) break
      const saisonnieres = traversesSaisonnieres(route)
      if (saisonnieres.length === 0) break
      aEviter.push(...saisonnieres)
      route = null
    }
    if (!route) return Response.json({ error: 'route_unavailable' }, { status: 502 })

    const summary = route.summary
    if (!summary) return Response.json({ error: 'No route' }, { status: 400 })

    return Response.json({
      distanceKm: Math.round(summary.distance / 100) / 10,
      durationMin: Math.round(summary.duration / 60),
      geometry: route.geometry,
    })
  } catch (err) {
    console.error('[route-leg] échec', err?.name === 'AbortError' ? 'délai dépassé (9 s)' : err?.name)
    return Response.json({ error: 'route_unavailable' }, { status: 502 })
  } finally {
    clearTimeout(timer)
  }
}
