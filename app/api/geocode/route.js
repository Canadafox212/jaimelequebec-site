export const runtime = 'edge'

export async function GET(request) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 9000)
  try {
    const { searchParams } = new URL(request.url)
    const text = searchParams.get('q')?.trim()
    if (!text || text.length < 2) return Response.json({ results: [] })

    const apiKey = process.env.openrouteservice
    if (!apiKey) return Response.json({ error: 'No API key' }, { status: 500 })

    const url = `https://api.heigit.org/pelias/v1/autocomplete?api_key=${apiKey}&text=${encodeURIComponent(text)}&layers=locality,county&boundary.country=CA&boundary.rect.min_lat=44.9&boundary.rect.max_lat=62.6&boundary.rect.min_lon=-79.8&boundary.rect.max_lon=-56.9&size=6`
    const res = await fetch(url, { signal: ctrl.signal })

    const body = await res.text()
    let data = null
    try { data = JSON.parse(body) } catch {}
    if (!res.ok || !data) {
      console.error('[geocode] Pelias HTTP', res.status, body.slice(0, 200))
      return Response.json({ error: 'geocode_unavailable', results: [] }, { status: 502 })
    }

    const results = (data.features ?? [])
      .filter(f => {
        const [lng, lat] = f.geometry.coordinates
        return lat >= 44.9 && lat <= 62.6 && lng >= -79.8 && lng <= -56.9
      })
      .map((f) => ({
        label: f.properties.label,
        lat:   f.geometry.coordinates[1],
        lng:   f.geometry.coordinates[0],
      }))

    return Response.json({ results })
  } catch (err) {
    console.error('[geocode] échec', err?.name === 'AbortError' ? 'délai dépassé (9 s)' : err?.name)
    return Response.json({ error: 'geocode_unavailable', results: [] }, { status: 502 })
  } finally {
    clearTimeout(timer)
  }
}
