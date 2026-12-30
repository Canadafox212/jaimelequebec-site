// Outils partagés par les routes d'avis : connexion Redis et noms des clés.

export function getRedis() {
  const { Redis } = require('@upstash/redis')
  return new Redis({
    url:   process.env.KV_REST_API_URL,
    token: process.env.KV_REST_API_TOKEN,
  })
}

// Avis publiés : même clé qu'avant la modération, pour garder les avis déjà en ligne.
export function cleAvisPublies(type, cible) {
  return `avis:${type}:${encodeURIComponent(cible)}`
}

export function cleAvisEnAttente(id) {
  return `avis:attente:${id}`
}

export const CLE_INDEX_ATTENTE = 'avis:attente:index'
export const DUREE_ATTENTE_S = 60 * 24 * 3600 // 60 jours

export function echapper(texte) {
  return String(texte ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}
