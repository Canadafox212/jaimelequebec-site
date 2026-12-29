import { readFileSync } from 'fs'
import { join } from 'path'

function load() {
  try {
    return JSON.parse(readFileSync(join(process.cwd(), 'data', 'articles.json'), 'utf8'))
  } catch { return [] }
}

// « publie: false » garde un article caché sur le site (brouillon), même si sa date est passée.
function isPublished(article) {
  return article.publie !== false && new Date(article.date) <= new Date()
}

// Un article peut se limiter à certaines langues (champ « langues », ex. ["fr", "en"]).
// Sans ce champ, il est publié dans toutes les langues du site.
export function articleInLang(article, lang) {
  return !lang || !Array.isArray(article.langues) || article.langues.includes(lang)
}

export function getAllArticles(lang = null) {
  return load()
    .filter(isPublished)
    .filter((a) => articleInLang(a, lang))
    .sort((a, b) => new Date(b.date) - new Date(a.date))
}

export function getArticleBySlug(slug, lang = null) {
  const article = load().find((a) => a.slug === slug) ?? null
  if (!article || !isPublished(article) || !articleInLang(article, lang)) return null
  return article
}

// L'article existe dans les données, publié ou non (sert à rediriger un ancien lien au lieu d'une page 404).
export function articleExists(slug) {
  return load().some((a) => a.slug === slug)
}

export function getFeaturedArticles(limit = 3) {
  return getAllArticles().filter((a) => a.featured).slice(0, limit)
}
