import { getAllArticles } from '@/lib/articles'
import { viatorUrl, bookingRegionUrl, discovercarsUrl, withSid } from '@/lib/affiliates'

// Éléments du cadre « À découvrir ». Un seul est affiché par page vue, choisi au hasard
// côté navigateur parmi ceux qui sont actifs (voir components/CadreDynamique.js).
// type : 'article' | 'partenaire' | 'rubrique'
// illustration : clé d'une illustration SVG définie dans le composant.
// lien vide ou actif:false => jamais proposé.
// Règle des 21 jours : appliquée dans components/CadreDynamique.js (côté navigateur, la date du jour change sans rebuild).

export function getElementsCadre(lang = 'fr') {
  const fr = lang === 'fr'
  const l = (p) => `/${lang}${p}`
  const elements = []

  // Dernier article publié ; le navigateur l'écarte s'il a plus de ARTICLE_MAX_JOURS jours.
  const dernier = getAllArticles()[0]
  if (dernier) {
    const c = dernier[lang] || dernier.en || dernier.fr
    elements.push({
      id: 'article', type: 'article', actif: true,
      titre: c.titre,
      texte: c.resume.length > 140 ? c.resume.slice(0, 137).trimEnd() + '…' : c.resume,
      illustration: 'article', lien: l(`/articles/${dernier.slug}`), date: dernier.date,
    })
  }

  elements.push(
    {
      id: 'viator', type: 'partenaire', actif: true, illustration: 'activites',
      titre: fr ? 'Visites guidées et activités' : 'Guided tours and activities',
      texte: fr ? 'Réservez des expériences partout au Québec.' : 'Book experiences across Québec.',
      lien: viatorUrl(lang, 'cadre-viator'),
    },
    {
      id: 'booking', type: 'partenaire', actif: true, illustration: 'hotel',
      titre: fr ? 'Hôtels au Québec' : 'Hotels in Québec',
      texte: fr ? 'Comparez et réservez votre hébergement.' : 'Compare and book your stay.',
      lien: withSid(bookingRegionUrl(lang), 'cadre-booking'),
    },
    {
      id: 'discovercars', type: 'partenaire', actif: true, illustration: 'auto',
      titre: fr ? "Location d'auto" : 'Car rental',
      texte: fr ? 'Comparez les offres de location pour votre road trip.' : 'Compare rental offers for your road trip.',
      lien: discovercarsUrl(null, lang),
    },
    {
      // Lien à fournir par Philippe.
      id: 'sonomad', type: 'partenaire', actif: false, illustration: 'sonomad',
      titre: 'soNomad',
      texte: fr ? 'À compléter.' : 'To be completed.',
      lien: '',
    },
    {
      // Actif quand la rubrique existera ; mettre le lien à jour à ce moment-là.
      id: 'preparer-voyage', type: 'rubrique', actif: false, illustration: 'voyage',
      titre: fr ? 'Préparer mon voyage' : 'Plan my trip',
      texte: fr ? 'Tout ce qu’il faut savoir avant de partir.' : 'Everything to know before you go.',
      lien: '',
    },
    {
      id: 'regions', type: 'rubrique', actif: true, illustration: 'region',
      titre: fr ? 'Explorer les régions' : 'Explore the regions',
      texte: fr ? '19 régions, leurs activités et leurs incontournables.' : '19 regions, their activities and must-sees.',
      lien: l('/activites'),
    },
  )
  return elements.filter((e) => e.actif && e.lien)
}
