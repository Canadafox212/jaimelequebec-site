// Page Sépaq d'un parc ou d'une réserve faunique, à partir du site web connu du lieu.
// Sert au bouton « Activités » de « Préparer votre visite » : pour ces lieux, Viator ne montre
// que la province, la page Sépaq du lieu est plus utile (choix de Fox, 21 déc. 2026).
// Renvoie null pour tout autre site, et pour l'Aquarium du Québec (ni parc ni réserve).
export function pageSepaqParcOuReserve(siteWeb) {
  if (!siteWeb) return null
  let u
  try {
    u = new URL(/^https?:\/\//i.test(siteWeb) ? siteWeb : `https://${siteWeb}`)
  } catch {
    return null
  }
  if (!/(^|\.)sepaq\.com$/i.test(u.hostname)) return null
  if (!/^\/(fr\/|en\/)?(pq|rf|destinations)\//i.test(u.pathname)) return null
  if (/aquarium/i.test(u.pathname)) return null
  u.protocol = 'https:'
  if (u.hostname.toLowerCase() === 'sepaq.com') u.hostname = 'www.sepaq.com'
  return u.toString()
}
