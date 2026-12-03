import table from '@/data/etab-slugs.json'

const reverse = Object.fromEntries(Object.entries(table).map(([nom, slug]) => [slug, nom]))

export function etabSlug(nom) {
  return table[nom] ?? null
}

export function etabNomFromSlug(slug) {
  return reverse[slug] ?? null
}

export function allEtabSlugs() {
  return Object.values(table)
}
