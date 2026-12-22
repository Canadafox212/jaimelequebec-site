// Construit data/circuit-electrique-brcc.json à partir de l'export officiel du Circuit électrique (CSV).
// Garde seulement les bornes rapides (BRCC) d'au moins 50 kW, regroupées par parc.
// Usage : node scripts/bornes-brcc.mjs "data/import/export_sites_fr.csv"
import { readFileSync, writeFileSync } from 'node:fs'

const KW_MIN = 50
const src = process.argv[2]
if (!src) { console.error('Indique le chemin du CSV'); process.exit(1) }
const out = process.argv[3] || 'data/circuit-electrique-brcc.json'

function lireCsv(texte) {
  const lignes = []
  let ligne = [], champ = '', guillemets = false
  for (let i = 0; i < texte.length; i++) {
    const c = texte[i]
    if (guillemets) {
      if (c === '"') { if (texte[i + 1] === '"') { champ += '"'; i++ } else guillemets = false }
      else champ += c
    } else if (c === '"') guillemets = true
    else if (c === ',') { ligne.push(champ); champ = '' }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && texte[i + 1] === '\n') i++
      ligne.push(champ); champ = ''
      if (ligne.length > 1 || ligne[0] !== '') lignes.push(ligne)
      ligne = []
    } else champ += c
  }
  if (champ !== '' || ligne.length) { ligne.push(champ); lignes.push(ligne) }
  return lignes
}

const [entete, ...rangs] = lireCsv(readFileSync(src, 'utf8').replace(/^\uFEFF/, ''))
const col = (nom) => {
  const i = entete.indexOf(nom)
  if (i < 0) { console.error('Colonne absente :', nom); process.exit(1) }
  return i
}
const C = {
  parc: col('Nom du parc'), adresse: col('Rue'), ville: col('Ville'), region: col('Région'),
  niveau: col('Niveau de recharge'), lat: col('Latitude'), lng: col('Longitude'), kw: col('Puissance (kW)'),
}

const parcs = new Map()
for (const r of rangs) {
  if (r[C.niveau] !== 'BRCC') continue
  const kw = Number(r[C.kw]), la = Number(r[C.lat]), ln = Number(r[C.lng])
  if (!(kw >= KW_MIN) || !Number.isFinite(la) || !Number.isFinite(ln)) continue
  const cle = `${r[C.parc]}|${la.toFixed(4)}|${ln.toFixed(4)}`
  const p = parcs.get(cle) ?? {
    n: r[C.parc].replace(/^BRCC\s*-\s*/i, '').trim(),
    a: r[C.adresse].trim(), v: r[C.ville].trim(), r: r[C.region].trim(),
    la: Math.round(la * 1e5) / 1e5, ln: Math.round(ln * 1e5) / 1e5, kw: 0, nb: 0,
  }
  p.kw = Math.max(p.kw, kw)
  p.nb++
  parcs.set(cle, p)
}
const liste = [...parcs.values()].sort((a, b) => a.v.localeCompare(b.v, 'fr') || a.n.localeCompare(b.n, 'fr'))
writeFileSync(out, JSON.stringify(liste))
console.log(`${liste.length} parcs, ${liste.reduce((s, p) => s + p.nb, 0)} bornes d'au moins ${KW_MIN} kW → ${out}`)
