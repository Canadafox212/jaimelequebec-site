import LienDates from '@/components/LienDates'
import { bookingVilleResultatsUrl, getHotelAffiliation, withSid } from '@/lib/affiliates'

// Types d'hébergement pour lesquels on propose une recherche Booking quand aucun lien vérifié n'existe
export const RECHERCHE_BOOKING_TYPES = ['Hôtel', 'Gîte touristique']

// Boutons Booking d'un hébergement (fiches /sites/[slug] et pages /activites/[region]/hebergements).
// - lien vérifié (data/hotel-affiliations.json) : « Voir les disponibilités » + mention « via Booking.com »
// - sinon, hôtels et gîtes : recherche Booking pour la ville
// - campings et pourvoiries sans lien vérifié : aucun bouton
// sansRecherche : pas de bouton de recherche de ville (page des hébergements par région : un lien discret par ville)
export default function BoutonsHebergement({ h, lang, sansRecherche = false }) {
  const isFr = lang === 'fr'
  const affiliation = getHotelAffiliation(h.hebergement_id)

  if (affiliation) {
    return (
      <>
        <LienDates famille="booking" href={withSid(affiliation.affiliate_url, `heb-${h.hebergement_id}-booking`)} target="_blank" rel="sponsored nofollow noopener"
          className="ml-4 mt-1.5 inline-flex items-center justify-center gap-1.5 self-start bg-[#003580] hover:bg-[#002a66] text-white text-xs font-bold px-4 py-2 rounded-full transition-colors shadow-sm">
          {isFr ? (affiliation.button_label || 'Voir les disponibilités') : 'Check availability'}
        </LienDates>
        <span className="block text-[10px] text-gray-500 ml-4 mt-0.5">via Booking.com</span>
      </>
    )
  }

  if (!sansRecherche && RECHERCHE_BOOKING_TYPES.includes(h.type)) {
    return (
      <LienDates famille="booking" href={withSid(bookingVilleResultatsUrl(h.ville, lang), `heb-${h.hebergement_id}-recherche`)} target="_blank" rel="sponsored nofollow noopener"
        className="ml-4 mt-1.5 inline-flex items-center justify-center gap-1.5 self-start border border-[#003580] text-[#003580] hover:bg-[#003580] hover:text-white text-xs font-bold px-4 py-2 rounded-full transition-colors">
        {isFr ? `Hôtels à ${h.ville} sur Booking.com` : `Hotels in ${h.ville} on Booking.com`}
      </LienDates>
    )
  }

  return null
}
