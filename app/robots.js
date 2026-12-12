import { SITE_URL } from '@/lib/site'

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
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
