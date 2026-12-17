// Endpoint de diagnostic — vérifie si la clé ORS fonctionne (api.heigit.org)
// À supprimer après le débogage. N'affiche aucune partie de la clé.
async function fetchJson(url, options) {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), 9000)
  try {
    const res = await fetch(url, { ...options, signal: ctrl.signal })
    const text = await res.text()
    let data = null
    try { data = JSON.parse(text) } catch {}
    return { status: res.status, ok: res.ok, data, text }
  } finally {
    clearTimeout(timer)
  }
}

export async function GET() {
  const apiKey = process.env.openrouteservice

  if (!apiKey) {
    return Response.json({ ok: false, error: 'Variable openrouteservice introuvable dans Vercel' })
  }

  const out = { ok: false }

  // Test 1 — directions : Montréal → Québec
  try {
    const r = await fetchJson('https://api.heigit.org/openrouteservice/v2/directions/driving-car/json', {
      method: 'POST',
      headers: { Authorization: apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ coordinates: [[-73.5536, 45.5089], [-71.2082, 46.8139]] }),
    })
    const summary = r.data?.routes?.[0]?.summary
    out.directions = {
      ok: !!summary,
      http_status: r.status,
      distance_km: summary ? Math.round(summary.distance / 100) / 10 : null,
      duration_min: summary ? Math.round(summary.duration / 60) : null,
      raw_error: summary ? null : r.text.slice(0, 300),
    }
  } catch (err) {
    out.directions = { ok: false, error: err?.name === 'AbortError' ? 'délai dépassé (9 s)' : err?.name }
  }

  // Test 2 — geocode « Shawinigan » (Pelias)
  try {
    const r = await fetchJson(`https://api.heigit.org/pelias/v1/autocomplete?api_key=${apiKey}&text=Shawinigan&layers=locality,county&boundary.country=CA&size=6`)
    const features = r.data?.features ?? []
    out.geocode = {
      ok: r.ok && features.length > 0,
      http_status: r.status,
      resultats: features.length,
      premier_libelle: features[0]?.properties?.label ?? null,
      raw_error: r.ok && r.data ? null : r.text.slice(0, 300),
    }
  } catch (err) {
    out.geocode = { ok: false, error: err?.name === 'AbortError' ? 'délai dépassé (9 s)' : err?.name }
  }

  out.ok = !!(out.directions?.ok && out.geocode?.ok)
  return Response.json(out)
}
