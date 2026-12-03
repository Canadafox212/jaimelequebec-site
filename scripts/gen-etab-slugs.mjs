// Génère/complète data/etab-slugs.json (nom d'établissement → slug d'URL).
// Les entrées existantes ne changent JAMAIS ; seuls les nouveaux noms sont ajoutés.
import { readFileSync, writeFileSync, existsSync } from 'fs'
import { join } from 'path'

const root = process.cwd()
const OUT = join(root, 'data', 'etab-slugs.json')

export function slugify(nom) {
  const s = nom
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&/g, ' et ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/, '')
  return s || 'etablissement'
}

const raw = JSON.parse(readFileSync(join(root, 'data', 'attractions.json'), 'utf8'))
const list = Array.isArray(raw) ? raw : Object.values(raw)
const noms = new Set()
for (const a of list)
  for (const s of ['ete', 'hiver'])
    for (const act of a.activites?.[s] || []) if (act?.nom) noms.add(act.nom)

const table = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : {}
const used = new Set(Object.values(table))
let added = 0
for (const nom of [...noms].sort((a, b) => a.localeCompare(b, 'fr'))) {
  if (table[nom]) continue
  const base = slugify(nom)
  let slug = base, i = 2
  while (used.has(slug)) slug = `${base}-${i++}`
  used.add(slug)
  table[nom] = slug
  added++
}
const sorted = Object.fromEntries(Object.entries(table).sort(([a], [b]) => a.localeCompare(b, 'fr')))
writeFileSync(OUT, JSON.stringify(sorted, null, 2) + '\n', 'utf8')
console.log(`etab-slugs: ${Object.keys(sorted).length} entrées (${added} ajoutées)`)
