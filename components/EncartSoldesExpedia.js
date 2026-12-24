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
  },
  en: {
    titre: 'Expedia after-Christmas sale',
    texte: 'Members (free to join) save 25% or more on select stays.',
    bouton: 'See the deals',
  },
}

export default function EncartSoldesExpedia({ href, lang }) {
  const [actif, setActif] = useState(false)
  useEffect(() => { setActif(Date.now() < FIN) }, [])
  if (!actif || !href) return null
  const t = lang === 'fr' ? TEXTES.fr : TEXTES.en
  return (
    <aside className="mb-8 max-w-2xl rounded-xl border border-gray-200 bg-white px-4 py-3 flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-gray-700">
        <span className="font-semibold text-gray-900">{t.titre}</span> · {t.texte}
      </p>
      <LienDates famille="expedia" href={href} target="_blank" rel="sponsored nofollow noopener"
        data-emplacement="hebergements-soldes-expedia"
        className="inline-flex items-center justify-center text-xs font-bold px-3 py-1.5 rounded-full border border-gray-400 text-gray-700 hover:bg-gray-100 transition-colors">
        {t.bouton} ↗
      </LienDates>
    </aside>
  )
}
