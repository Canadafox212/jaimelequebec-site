'use client'
import { useEffect, useState } from 'react'
import LienDates from '@/components/LienDates'

// Encart discret « Soldes d'après Noël chez Expedia » (page Hébergements par région).
// Bannière vue sur expedia.ca le 24 déc. 2026 : « Après Noël – Membres : -25 % ou + ».
// Fin des réservations le 4 janvier 2027 selon le programme d'affiliation Expedia (la bannière ne donne pas de date).
// L'encart s'affiche seulement dans le navigateur et disparaît tout seul après FIN (4 janvier 2027, 23 h 59, heure de Montréal).
// Pour la prochaine offre : changer FIN et TEXTES, ou retirer l'encart de la page.
const FIN = Date.parse('2027-01-05T05:00:00Z')

const TEXTES = {
  fr: {
    titre: "Soldes d'après Noël chez Expedia",
    texte: 'Les membres (inscription gratuite) économisent 25 % ou plus sur certains hébergements.',
    bouton: 'Voir les offres',
    badge: '-25 % ou +',
  },
  en: {
    titre: 'Expedia after-Christmas sale',
    texte: 'Members (free to join) save 25% or more on select stays.',
    bouton: 'See the deals',
    badge: '25%+ off',
  },
}

export default function EncartSoldesExpedia({ href, lang }) {
  const [actif, setActif] = useState(false)
  useEffect(() => { setActif(Date.now() < FIN) }, [])
  if (!actif || !href) return null
  const t = lang === 'fr' ? TEXTES.fr : TEXTES.en
  return (
    <aside className="mb-8 max-w-2xl rounded-xl border-2 border-amber-300 bg-amber-50 px-4 py-3 flex flex-wrap items-center gap-3 shadow-sm">
      <span className="flex-shrink-0 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white whitespace-nowrap">
        {t.badge}
      </span>
      <p className="flex-1 min-w-[12rem] text-sm text-gray-800">
        <span className="font-bold text-gray-900">{t.titre}</span> · {t.texte}
      </p>
      <LienDates famille="expedia" href={href} target="_blank" rel="sponsored nofollow noopener"
        data-emplacement="hebergements-soldes-expedia"
        className="inline-flex items-center justify-center text-sm font-bold px-4 py-2 rounded-full bg-quebec-blue hover:bg-blue-800 text-white transition-colors">
        {t.bouton} ↗
      </LienDates>
    </aside>
  )
}
