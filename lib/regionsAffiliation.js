import { viatorDestinationPourRegion } from '@/lib/viator'
import { bookingSearchUrl, bookingRegionUrl, bookingRegionPageUrl } from '@/lib/affiliates'

// Liens affiliés par région touristique (clé = numéro de région, voir data/filtres.json).
// code     : préfixe des emplacements de mesure (region-<code>-hotel, etc.)
// booking  : (lang) => lien Booking via CJ
// viator   : texte de recherche Viator
// Côte-Nord : la location d'auto utilise Chicoutimi (voir page région), pour aller avec Tadoussac.
// Ville du bouton « Location d'auto » des pages région et thème (sinon : ville vérifiée la plus proche du centre de la région).
// Charlevoix (DiscoverCars Québec) et Îles-de-la-Madeleine (DiscoverCars Gaspé) : exceptions dans lib/affiliates.js.
export const AUTO_VILLE_REGION = { 3: 'Baie-Saint-Paul', 6: 'Saguenay', 9: 'Gatineau', 10: 'Trois-Rivières', 12: 'Sainte-Adèle', 16: 'Les Îles-de-la-Madeleine' }

export const REGIONS_AFFILIATION = {
  1:  { code: 'montreal',              booking: (l) => bookingSearchUrl('Montréal', l),               viator: 'Montréal' },
  2:  { code: 'quebec',                booking: (l) => bookingSearchUrl('Québec', l),                 viator: 'Québec' },
  3:  { code: 'charlevoix',            booking: (l) => bookingRegionPageUrl('charlevoix', l),         viator: 'Charlevoix, Québec' },
  4:  { code: 'gaspesie',              booking: (l) => bookingRegionPageUrl('gaspesie', l),           viator: 'Gaspésie, Québec' },
  5:  { code: 'bas-saint-laurent',     booking: (l) => bookingRegionPageUrl('bas-saint-laurent', l),  viator: 'Bas-Saint-Laurent, Québec' },
  6:  { code: 'saguenay-lac-saint-jean', booking: (l) => bookingRegionPageUrl('saguenay-lac-saint-jean', l), viator: 'Saguenay–Lac-Saint-Jean, Québec' },
  7:  { code: 'cote-nord',             booking: (l) => bookingSearchUrl('Tadoussac', l),              viator: 'Côte-Nord, Québec' },
  8:  { code: 'cantons-de-l-est',      booking: (l) => bookingRegionPageUrl('cantons-de-l-est', l),   viator: "Cantons-de-l'Est, Québec" },
  9:  { code: 'outaouais',             booking: (l) => bookingRegionPageUrl('outaouais', l),          viator: 'Outaouais, Québec' },
  10: { code: 'mauricie',              booking: (l) => bookingRegionPageUrl('mauricie', l),           viator: 'Mauricie, Québec' },
  11: { code: 'lanaudiere',            booking: (l) => bookingRegionPageUrl('lanaudiere', l),         viator: 'Lanaudière, Québec' },
  12: { code: 'laurentides',           booking: (l) => bookingRegionPageUrl('laurentide', l),         viator: 'Laurentides, Québec' }, // « laurentide » chez Booking
  13: { code: 'monteregie',            booking: (l) => bookingRegionPageUrl('monteregie', l),         viator: 'Montérégie, Québec' },
  14: { code: 'chaudiere-appalaches',  booking: (l) => bookingRegionPageUrl('chaudiere-appalaches', l), viator: 'Chaudière-Appalaches, Québec' },
  15: { code: 'centre-du-quebec',      booking: (l) => bookingSearchUrl('Drummondville', l),          viator: 'Centre-du-Québec, Québec' },
  16: { code: 'iles-de-la-madeleine',  booking: (l) => bookingRegionPageUrl('iles-de-la-madeleine', l), viator: 'Îles-de-la-Madeleine, Québec' },
  17: { code: 'abitibi-temiscamingue', booking: (l) => bookingRegionPageUrl('abitibi-temiscamingue', l), viator: 'Abitibi-Témiscamingue, Québec' },
  18: { code: 'nord-du-quebec',        booking: (l) => bookingRegionUrl(l),                           viator: 'Nord-du-Québec, Québec' },
  19: { code: 'laval',                 booking: (l) => bookingSearchUrl('Laval', l),                  viator: 'Laval, Québec' },
}

// Destination Viator (page « activités ») de chaque région : ville Viator de la région ou la plus proche, sinon la province.
for (const [num, e] of Object.entries(REGIONS_AFFILIATION)) e.viatorDest = viatorDestinationPourRegion(Number(num))
