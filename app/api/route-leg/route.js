export const runtime = 'edge'

const ORS_URL = 'https://api.heigit.org/openrouteservice/v2/directions/driving-car/json'

export async function POST(request) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 9000)
  try {
    const { fromLat, fromLng, toLat, toLng } = await request.json()
    const apiKey = process.env.openrouteservice
    if (!apiKey) return Response.json({ error: 'No API key' }, { status: 500 })

    const res = await fetch(ORS_URL, {
      method: 'POST',
      headers: { Authorization: apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ coordinates: [[fromLng, fromLat], [toLng, toLat]] }),
      signal: ctrl.signal,
    })

    const text = await res.text()
    let data = null
    try { data = JSON.parse(text) } catch {}
    if (!res.ok || !data) {
      console.error('[route-leg] ORS HTTP', res.status, text.slice(0, 200))
      return Response.json({ error: 'route_unavailable' }, { status: 502 })
    }

    const summary = data.routes?.[0]?.summary
    if (!summary) return Response.json({ error: 'No route' }, { status: 400 })

    return Response.json({
      distanceKm: Math.round(summary.distance / 100) / 10,
      durationMin: Math.round(summary.duration / 60),
      geometry: data.routes[0].geometry,
    })
  } catch (err) {
    console.error('[route-leg] échec', err?.name === 'AbortError' ? 'délai dépassé (9 s)' : err?.name)
    return Response.json({ error: 'route_unavailable' }, { status: 502 })
  } finally {
    clearTimeout(timer)
  }
}
