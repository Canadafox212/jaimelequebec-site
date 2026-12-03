export default function robots() {
  return {
    rules: [
      // Robots d'indexation / d'entraînement bloqués (économie de CPU)
      {
        userAgent: ['PetalBot', 'GPTBot', 'Amazonbot', 'SERankingBacklinksBot'],
        disallow: '/',
      },
      // Tous les autres (Googlebot, Bingbot, Applebot, OAI-SearchBot…) restent autorisés
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/'],
      },
    ],
    sitemap: 'https://jaimelequebec.org/sitemap.xml',
  }
}
