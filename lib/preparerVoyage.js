// Textes de la rubrique « Préparer mon voyage ». FR pour fr, EN pour les 8 autres langues.
// Une entrée par page : accueil (ajoutée), formalites, assurance, vols (à venir, texte fourni page par page).
// Dernière vérification des textes : 14 décembre 2026.

export const BASE_RUBRIQUE = '/preparer-mon-voyage'

const AVE_DEMANDE = {
  fr: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/visiter-canada/ave/demande.html',
  en: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta/apply.html',
}
const AVE_SITES_NON_OFFICIELS = {
  fr: 'https://ircc.canada.ca/francais/centre-aide/reponse.asp?qnum=1234&top=16',
  en: 'https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=1234&top=16',
}
const SAAQ_PERMIS_ETRANGER = 'https://saaq.gouv.qc.ca/permis-conduire/permis-etranger/non-resident-visiteur-touriste-ou-autre'
const OPC_POURBOIRE = {
  fr: 'https://www.opc.gouv.qc.ca/consommateur/sujet/prix-rabais/pourboire',
  en: 'https://www.opc.gouv.qc.ca/en/consumer/topic/price-discount/tips',
}
const RQ_POURBOIRE = {
  fr: 'https://www.revenuquebec.ca/fr/definitions/vente-pouvant-donner-lieu-a-la-perception-dun-pourboire',
  en: 'https://www.revenuquebec.ca/en/definitions/tippable-sales/',
}
const EDUCALOI_POURBOIRE = {
  fr: 'https://educaloi.qc.ca/testez-vos-connaissances/le-pourboire-qui-quand-comment-pourquoi/',
  en: 'https://educaloi.qc.ca/en/test-your-knowledge/tipping-101-everything-you-need-to-know/',
}
const SOURCES_TAXES = {
  fr: 'https://www.revenuquebec.ca/fr/entreprises/taxes/tpstvh-et-tvq/perception-de-la-tps-et-de-la-tvq/calcul-des-taxes/',
  en: 'https://www.revenuquebec.ca/en/businesses/consumption-taxes/gsthst-and-qst/collecting-gst-and-qst/calculating-the-taxes/',
}

const ARRIVECAN = {
  web: {
    fr: 'https://arrivecan.cbsa-asfc.cloud-nuage.canada.ca/fr/welcome',
    en: 'https://arrivecan.cbsa-asfc.cloud-nuage.canada.ca/welcome',
  },
  iphone: {
    fr: 'https://apps.apple.com/fr/app/arrivecan/id1505394667',
    en: 'https://apps.apple.com/ca/app/arrivecan/id1505394667',
  },
  android: {
    fr: 'https://play.google.com/store/apps/details?id=ca.gc.cbsa.coronavirus&hl=fr',
    en: 'https://play.google.com/store/apps/details?id=ca.gc.cbsa.coronavirus',
  },
}

const ACCUEIL = {
  fr: {
    metaTitre: 'Préparer mon voyage au Québec',
    metaDescription: "AVE, assurance, vol et premier hébergement : l'essentiel à régler avant de partir au Québec, vérifié sur les sites officiels.",
    titre: 'Préparer mon voyage au Québec',
    chapeau: "Un voyage au Québec se gagne avant le départ. Trois choses à régler tôt : l'AVE, l'assurance et le premier hébergement. Le reste s'organise sur place. Voici l'essentiel, vérifié sur les sites officiels le 14 décembre 2026.",
    encadreTitre: "Réserver l'essentiel",
    cartes: {
      sonomad: { titre: 'Assurance voyage', texte: 'Soins médicaux et rapatriement, devis en français.', bouton: 'Obtenir un prix' },
      expedia: { titre: 'Vol + Hôtel', texte: 'Réserver ensemble coûte souvent moins cher.', bouton: 'Voir les forfaits' },
      auto:    { titre: "Location d'auto", texte: 'Deux comparateurs, prix en dollars canadiens. En région, Expedia a souvent plus d’offres.', boutonDc: 'Montréal et Québec', boutonExpedia: 'Partout au Québec' },
      hotel:   { titre: 'Hôtels', texte: 'Votre première nuit à Montréal.', bouton: 'Voir les hôtels' },
    },
    sousPages: [
      { cle: 'formalites', slug: 'formalites', titre: "Formalités d'entrée", texte: 'Passeport, AVE, douane, permis de conduire.' },
      { cle: 'assurance', slug: 'assurance-voyage', titre: 'Assurance voyage', texte: 'Pourquoi elle est indispensable, et quoi vérifier avant d’acheter.' },
      { cle: 'vols', slug: 'vols-et-aeroports', titre: 'Vols et aéroports', texte: 'Arriver à Montréal ou à Québec, et rejoindre le centre-ville.' },
      { cle: 'auto', slug: 'auto-et-conduite', titre: 'Auto et conduite', texte: 'Louer une auto, règles de la route, hiver et faune.' },
    ],
    avantTitre: 'Avant de partir',
    avant: [
      { debut: 'Passeport valide pendant tout le séjour.' },
      {
        debut: 'AVE à demander avant de réserver le vol, uniquement sur le ',
        href: AVE_DEMANDE.fr, libelle: 'site officiel du gouvernement du Canada', fin: ' : 7 $ CA.',
        alerte: "Attention : des entreprises privées proposent de faire la demande à votre place, en promettant d'aller plus vite, et facturent bien plus cher. Elles n'agissent pas au nom du gouvernement du Canada. La seule demande officielle coûte 7 $ CA.",
      },
      { lien: 'assurance', libelle: 'Assurance voyage', fin: ' achetée avant le départ.' },
      { debut: 'Vol et première nuit réservés.' },
      { debut: "Permis de conduire : votre permis étranger valide suffit jusqu'à 6 mois consécutifs. Le permis international est recommandé s'il n'est ni en français ni en anglais, et obligatoire au-delà de 6 mois." },
      { morceaux: [
        "Gagnez du temps à l'aéroport : remplissez votre déclaration de douane dans les 72 heures avant votre arrivée, sur le ",
        { href: ARRIVECAN.web.fr, libelle: 'site ArriveCAN' },
        " ou dans l'appli ArriveCAN pour ",
        { href: ARRIVECAN.iphone.fr, libelle: 'iPhone' },
        ' ou ',
        { href: ARRIVECAN.android.fr, libelle: 'Android' },
        ' (facultatif).',
      ] },
    ],
    surPlaceTitre: 'Bons conseils une fois sur place',
    surPlace: [
      { debut: 'Les prix affichés sont avant taxes. À la caisse, on ajoute la TPS (5 %) et la TVQ (9,975 %) : près de 15 % de plus.' },
      { debut: "Au restaurant avec service aux tables, l'usage est de laisser 15 à 20 % de pourboire, calculé avant taxes. Aucune loi ne l'impose, mais il est attendu." },
      { debut: "Pour emporter et aux comptoirs des aires de restauration, le pourboire n'est pas l'usage au Québec. Si le terminal de paiement vous en propose un, la loi l'oblige à vous laisser inscrire votre propre montant : vous pouvez mettre 0." },
      { debut: 'Les prises sont nord-américaines : 120 V, fiches à lames plates (types A et B). Prévoyez un adaptateur.', illustration: 'prises' },
      { debut: 'Les distances sont longues : Montréal-Québec, c’est environ trois heures de route. Prévoyez vos étapes avec le ', lien: 'planifier', libelle: 'Road trip', fin: '. Règles de la route et conseils : ', lien2: 'auto', libelle2: 'Auto et conduite', fin2: '.' },
      { debut: 'Vous voyagez avec votre chien ? Voyez notre page ', lien: 'animaux', libelle: 'Voyager avec son chien', fin: '.' },
    ],
    verifie: 'Vérifié le 14 décembre 2026',
    sourcesTitre: 'Sources',
    sources: [
      { libelle: 'Gouvernement du Canada (AVE)', href: AVE_DEMANDE.fr },
      { libelle: "Gouvernement du Canada, Centre d'aide (sites non officiels de l'AVE)", href: AVE_SITES_NON_OFFICIELS.fr },
      { libelle: 'SAAQ (conduire avec un permis étranger)', href: SAAQ_PERMIS_ETRANGER },
      { libelle: 'Office de la protection du consommateur (pourboire suggéré au terminal)', href: OPC_POURBOIRE.fr },
      { libelle: 'Revenu Québec (ventes qui donnent lieu à un pourboire)', href: RQ_POURBOIRE.fr },
      { libelle: "Éducaloi (le pourboire n'est pas obligatoire)", href: EDUCALOI_POURBOIRE.fr },
      { libelle: 'Revenu Québec (TPS et TVQ)', href: SOURCES_TAXES.fr },
    ],
  },
  en: {
    metaTitre: 'Plan my trip to Québec',
    metaDescription: 'eTA, insurance, flight and first night: the essentials to sort out before you travel to Québec, checked on official sites.',
    titre: 'Plan my trip to Québec',
    chapeau: "A good trip to Québec starts before you leave. Sort out three things early: your eTA, your insurance and your first night's stay. Everything else can be arranged on the road. Here are the essentials, checked on official sites on December 14, 2026.",
    encadreTitre: 'Book the essentials',
    cartes: {
      sonomad: { titre: 'Travel insurance', texte: 'Medical care and repatriation cover.', bouton: 'Get a quote' },
      expedia: { titre: 'Flight + Hotel', texte: 'Booking both together often costs less.', bouton: 'See packages' },
      auto:    { titre: 'Car rental', texte: 'Two comparison sites, prices in Canadian dollars. Outside the big cities, Expedia often has more cars.', boutonDc: 'Montréal and Québec City', boutonExpedia: 'Anywhere in Québec' },
      hotel:   { titre: 'Hotels', texte: 'Your first night in Montréal.', bouton: 'See hotels' },
    },
    sousPages: [
      { cle: 'formalites', slug: 'formalites', titre: 'Entry requirements', texte: "Passport, eTA, customs, driver's licence." },
      { cle: 'assurance', slug: 'assurance-voyage', titre: 'Travel insurance', texte: 'Why you need it, and what to check before you buy.' },
      { cle: 'vols', slug: 'vols-et-aeroports', titre: 'Flights and airports', texte: 'Landing in Montréal or Québec City, and getting downtown.' },
      { cle: 'auto', slug: 'auto-et-conduite', titre: 'Car and driving', texte: 'Car rental, rules of the road, winter and wildlife.' },
    ],
    avantTitre: 'Before you go',
    avant: [
      { debut: 'Passport valid for your whole stay.' },
      {
        debut: 'eTA: apply before you book your flight, only on the ',
        href: AVE_DEMANDE.en, libelle: 'official Government of Canada site', fin: ': CAN$7.',
        alerte: "Watch out: private companies offer to apply for you, promising speed, and charge far more. They don't act for the Government of Canada. The only official application costs CAN$7.",
      },
      { lien: 'assurance', libelle: 'Travel insurance', fin: ' bought before departure.' },
      { debut: 'Flight and first night booked.' },
      { debut: "Driver's licence: your valid foreign licence is enough for up to 6 consecutive months. An International Driving Permit is recommended if it isn't in French or English, and required beyond 6 months." },
      { morceaux: [
        'Save time at the airport: fill in your customs declaration up to 72 hours before you arrive, on the ',
        { href: ARRIVECAN.web.en, libelle: 'ArriveCAN website' },
        ' or in the ArriveCAN app for ',
        { href: ARRIVECAN.iphone.en, libelle: 'iPhone' },
        ' or ',
        { href: ARRIVECAN.android.en, libelle: 'Android' },
        ' (optional).',
      ] },
    ],
    surPlaceTitre: "Good to know once you're there",
    surPlace: [
      { debut: 'Prices are shown before tax. At the till, GST (5%) and QST (9.975%) are added: almost 15% more.' },
      { debut: 'In sit-down restaurants, a 15 to 20% tip on the pre-tax amount is customary. No law requires it, but it is expected.' },
      { debut: "For take-out and at food-court counters, tipping isn't the custom in Québec. If the payment terminal suggests a tip, the law requires it to let you enter your own amount: you can enter 0." },
      { debut: 'Outlets are North American: 120 V, flat-blade plugs (types A and B). Bring an adapter.', illustration: 'prises' },
      { debut: 'Distances are long: Montréal to Québec City is about three hours by car. Plan your stops with the ', lien: 'planifier', libelle: 'Road trip planner', fin: '. Rules of the road and tips: ', lien2: 'auto', libelle2: 'Car and driving', fin2: '.' },
      { debut: 'Travelling with your dog? See our ', lien: 'animaux', libelle: 'Travelling with your dog', fin: ' page.' },
    ],
    verifie: 'Checked on December 14, 2026',
    sourcesTitre: 'Sources',
    sources: [
      { libelle: 'Government of Canada (eTA)', href: AVE_DEMANDE.en },
      { libelle: 'Government of Canada, Help Centre (unofficial eTA sites)', href: AVE_SITES_NON_OFFICIELS.en },
      { libelle: 'SAAQ (driving with a foreign licence)', href: SAAQ_PERMIS_ETRANGER },
      { libelle: 'Office de la protection du consommateur (tip suggested at the terminal)', href: OPC_POURBOIRE.en },
      { libelle: 'Revenu Québec (sales that may give rise to a tip)', href: RQ_POURBOIRE.en },
      { libelle: "Éducaloi (tipping isn't mandatory)", href: EDUCALOI_POURBOIRE.en },
      { libelle: 'Revenu Québec (GST and QST)', href: SOURCES_TAXES.en },
    ],
  },
}

export function getAccueilVoyage(lang) {
  return lang === 'fr' ? ACCUEIL.fr : ACCUEIL.en
}

// ───────────── Page « Formalités d'entrée » ─────────────
// Un paragraphe = tableau de morceaux : texte simple, { lien: 'assurance'|'animaux', libelle } (lien interne)
// ou { href, libelle } (lien externe). Blocs : { p }, { ul }, { alerte }.
const DIPLOMATIE_CANADA = 'https://www.diplomatie.gouv.fr/fr/information-par-pays/canada'
const ASFC_DECLARATION = {
  fr: 'https://www.canada.ca/fr/agence-services-frontaliers/services/arrivecan.html',
  en: 'https://www.canada.ca/en/border-services-agency/services/arrivecan.html',
}
const ASFC_10000 = {
  fr: 'https://www.cbsa-asfc.gc.ca/travel-voyage/ttd-vdd-fra.html',
  en: 'https://www.cbsa-asfc.gc.ca/travel-voyage/ttd-vdd-eng.html',
}
const ASFC_APPORTER = {
  fr: 'https://www.cbsa-asfc.gc.ca/travel-voyage/bring-apporter-fra.html',
  en: 'https://www.cbsa-asfc.gc.ca/travel-voyage/bring-apporter-eng.html',
}
const IRCC_SOINS = {
  fr: 'https://ircc.canada.ca/francais/centre-aide/reponse.asp?qnum=424&top=16',
  en: 'https://ircc.canada.ca/english/helpcentre/answer.asp?qnum=424&top=16',
}

const FORMALITES = {
  fr: {
    metaTitre: "Formalités d'entrée au Canada",
    metaDescription: "Passeport, AVE, douane, permis de conduire : les formalités à régler avant de partir au Canada, vérifiées sur les sites officiels.",
    titre: "Formalités d'entrée au Canada",
    chapeau: "Passeport, AVE, douane, permis de conduire : tout ce qu'il faut régler avant de monter dans l'avion. Vérifié le 14 décembre 2026. Les règles changent : avant de réserver, relisez les sites officiels cités en bas de page.",
    filAriane: "Fil d'Ariane",
    filRubrique: 'Préparer mon voyage',
    encadreTitre: 'Protégez votre voyage',
    sections: [
      { titre: 'Passeport : valide pendant tout le séjour.', blocs: [
        { p: ["On entend souvent qu'il faut six mois de validité restante. Pas pour le Canada : le passeport doit être valide pendant toute la durée du séjour, et c'est tout. Un piège, en revanche : votre AVE s'arrête le jour où votre passeport expire. Passeport à renouveler bientôt ? Faites-le avant de demander l'AVE."] },
      ] },
      { titre: 'Visa : pas pour un séjour touristique de moins de six mois.', blocs: [
        { p: ["C'est le cas des Français et de la plupart des Européens. L'agent des services frontaliers décide de la durée autorisée à votre arrivée."] },
      ] },
      { titre: 'AVE : 7 $ CA, en ligne, avant de réserver le vol.', blocs: [
        { p: ["Pour arriver en avion, il faut une autorisation de voyage électronique (AVE). Coût : 7 $ CA par personne. Validité : jusqu'à cinq ans, ou jusqu'à l'expiration du passeport. La réponse arrive en général en quelques minutes par courriel, parfois en plusieurs jours si on vous demande des documents."] },
        { alerte: ["Attention : des entreprises privées proposent de faire la demande à votre place, en promettant d'aller plus vite, et facturent bien plus cher. Elles n'agissent pas au nom du gouvernement du Canada. La seule demande officielle se fait sur le ", { href: AVE_DEMANDE.fr, libelle: 'site du gouvernement du Canada' }, ' : 7 $ CA, pas plus.'] },
        { p: ["Pas d'AVE si vous entrez par la route, le train ou le bateau, par exemple depuis les États-Unis. Les citoyens américains n'en ont pas besoin. Binational franco-canadien ? Voyagez avec votre passeport canadien."] },
      ] },
      { titre: 'Gagner du temps à l’arrivée : la Déclaration faite à l’avance.', blocs: [
        { p: ["À Montréal-Trudeau et à Québec, vous pouvez remplir votre déclaration de douane et d'immigration jusqu'à 72 heures avant votre arrivée, avec ArriveCAN, l'outil de l'Agence des services frontaliers (ASFC) : sur le ", { href: ARRIVECAN.web.fr, libelle: 'site ArriveCAN' }, " ou dans l'appli pour ", { href: ARRIVECAN.iphone.fr, libelle: 'iPhone' }, ' ou ', { href: ARRIVECAN.android.fr, libelle: 'Android' }, ". C'est facultatif. Sinon, une borne ou une porte électronique vous attend dans la salle d'arrivée."] },
      ] },
      { titre: 'Douane : ce que vous pouvez apporter sans payer.', blocs: [
        { ul: [
          ['Alcool (18 ans et plus au Québec) : 1,5 L de vin, ou 1,14 L de spiritueux, ou 8,5 L de bière.'],
          ['Tabac : par exemple 200 cigarettes ou 50 cigares.'],
          ["Cadeaux : jusqu'à 60 $ CA par cadeau. Ne les emballez pas, l'agent peut vouloir les voir."],
          ['Nourriture, plantes, animaux : tout se déclare, du saucisson au fromage. Un oubli = saisie et amende pouvant atteindre 1 300 $.'],
          ["Argent liquide : 10 000 $ CA ou plus, ou l'équivalent, se déclare à l'entrée comme à la sortie."],
          ["Médicaments : dans leur emballage d'origine, avec l'ordonnance."],
        ] },
      ] },
      { titre: 'Conduire au Québec : votre permis suffit.', blocs: [
        { p: ["Permis valide rédigé en français ou en anglais : vous pouvez conduire jusqu'à six mois consécutifs. Permis dans une autre langue : le permis international est recommandé. Séjour de plus de six mois : permis international obligatoire, en plus du permis d'origine."] },
      ] },
      { titre: 'Santé : aucun vaccin exigé.', blocs: [
        { p: ["Aucun vaccin n'est demandé à l'entrée. Mettez simplement à jour votre calendrier vaccinal habituel. En forêt et à la campagne, protégez-vous des tiques (maladie de Lyme) : vêtements longs, répulsif, examen de la peau au retour. Des mesures sanitaires temporaires peuvent viser des voyageurs venant de certains pays : vérifiez sur France-Diplomatie avant de partir."] },
        { p: ['Les soins ne sont pas gratuits pour les touristes : une journée d\'hôpital coûte 4 749 $. ', { lien: 'assurance', libelle: 'Voir Assurance voyage.' }] },
      ] },
      { titre: 'Votre chien ou votre chat voyage avec vous ?', blocs: [
        { p: ['Plus de trois mois : certificat de vaccination contre la rage obligatoire. ', { lien: 'animaux', libelle: 'Voir la page Voyager avec son chien →' }] },
      ] },
    ],
    verifie: 'Vérifié le 14 décembre 2026',
    sourcesTitre: 'Sources',
    sources: [
      { libelle: 'Gouvernement du Canada (AVE, demande officielle)', href: AVE_DEMANDE.fr },
      { libelle: "Gouvernement du Canada, Centre d'aide (sites non officiels de l'AVE)", href: AVE_SITES_NON_OFFICIELS.fr },
      { libelle: 'France-Diplomatie (Canada : entrée et séjour, santé)', href: DIPLOMATIE_CANADA },
      { libelle: 'Agence des services frontaliers du Canada (Déclaration faite à l’avance)', href: ASFC_DECLARATION.fr },
      { libelle: 'Agence des services frontaliers du Canada (argent liquide : 10 000 $)', href: ASFC_10000.fr },
      { libelle: 'Agence des services frontaliers du Canada (ce que les visiteurs peuvent apporter)', href: ASFC_APPORTER.fr },
      { libelle: 'SAAQ (conduire avec un permis étranger)', href: SAAQ_PERMIS_ETRANGER },
      { libelle: "Gouvernement du Canada, Centre d'aide (soins de santé des visiteurs)", href: IRCC_SOINS.fr },
    ],
  },
  en: {
    metaTitre: 'Entry requirements for Canada',
    metaDescription: "Passport, eTA, customs, driver's licence: the entry requirements to sort out before you travel to Canada, checked on official sites.",
    titre: 'Entry requirements for Canada',
    chapeau: "Passport, eTA, customs, driver's licence: everything to sort out before you board. Checked on December 14, 2026. Rules change, so read the official sites listed at the bottom of the page before you book.",
    filAriane: 'Breadcrumb',
    filRubrique: 'Plan my trip',
    encadreTitre: 'Protect your trip',
    sections: [
      { titre: 'Passport: valid for your whole stay.', blocs: [
        { p: ['You may have heard you need six months left on your passport. Not for Canada: it must simply be valid for the length of your stay. The real trap is elsewhere: your eTA ends the day your passport expires. If your passport is due for renewal, renew it before you apply for the eTA.'] },
      ] },
      { titre: 'Visa: not needed for a tourist stay under six months', blocs: [
        { p: ['This applies to French citizens and most Europeans. The border officer decides how long you may stay when you arrive.'] },
      ] },
      { titre: 'eTA: CAN$7, online, before you book your flight.', blocs: [
        { p: ['Flying in requires an Electronic Travel Authorization (eTA). Cost: CAN$7 per person. Valid up to five years, or until your passport expires. Most answers arrive by email within minutes; some take several days if documents are requested.'] },
        { alerte: ["Watch out: private companies offer to apply for you, promising speed, and charge far more. They don't act for the Government of Canada. The only official application is on the ", { href: AVE_DEMANDE.en, libelle: 'Government of Canada website' }, ': CAN$7, no more.'] },
        { p: ["No eTA is needed if you arrive by road, rail or sea, for example from the United States. U.S. citizens don't need one. Dual Canadian citizens travel on their Canadian passport."] },
      ] },
      { titre: 'Save time on arrival: Advance Declaration.', blocs: [
        { p: ["At Montréal-Trudeau and Québec City airports you can complete your customs and immigration declaration up to 72 hours before you arrive, with the CBSA's ArriveCAN: on the ", { href: ARRIVECAN.web.en, libelle: 'ArriveCAN website' }, ' or in the app for ', { href: ARRIVECAN.iphone.en, libelle: 'iPhone' }, ' or ', { href: ARRIVECAN.android.en, libelle: 'Android' }, ". It's optional; otherwise a kiosk or eGate handles it in the arrivals hall."] },
      ] },
      { titre: 'Customs: what you can bring duty-free.', blocs: [
        { ul: [
          ['Alcohol (18+ in Québec): 1.5 L of wine, or 1.14 L of spirits, or 8.5 L of beer.'],
          ['Tobacco: for example 200 cigarettes or 50 cigars.'],
          ['Gifts: up to CAN$60 each. Leave them unwrapped; officers may inspect them.'],
          ['Food, plants and animals: declare everything, cheese and cured meat included. Forgetting means seizure and a fine of up to $1,300.'],
          ['Cash: CAN$10,000 or more (or the equivalent) must be declared.'],
          ['Medication: in its original packaging, with the prescription.'],
        ] },
      ] },
      { titre: 'Driving in Québec: your licence is enough.', blocs: [
        { p: ['A valid licence written in French or English lets you drive for up to six consecutive months. Licence in another language: an International Driving Permit is recommended. Staying more than six months: the IDP is required, along with your original licence.'] },
      ] },
      { titre: 'Health: no vaccines required.', blocs: [
        { p: ["No vaccine is required to enter. Just keep your routine vaccinations up to date. In forests and fields, protect yourself from ticks (Lyme disease): long sleeves, repellent, a skin check afterwards. Temporary health measures can apply to travellers from certain countries; check your own government's travel advice before you leave."] },
        { p: ["Health care isn't free for visitors: one day in hospital costs CAN$4,749. ", { lien: 'assurance', libelle: 'See Travel insurance.' }] },
      ] },
      { titre: 'Travelling with a dog or cat?', blocs: [
        { p: ['Animals over three months need a rabies vaccination certificate. ', { lien: 'animaux', libelle: 'See the Travelling with your dog page →' }] },
      ] },
    ],
    verifie: 'Checked on December 14, 2026',
    sourcesTitre: 'Sources',
    sources: [
      { libelle: 'Government of Canada (eTA, official application)', href: AVE_DEMANDE.en },
      { libelle: 'Government of Canada, Help Centre (unofficial eTA sites)', href: AVE_SITES_NON_OFFICIELS.en },
      { libelle: 'France-Diplomatie (Canada: entry and stay, health; in French)', href: DIPLOMATIE_CANADA },
      { libelle: 'Canada Border Services Agency (Advance Declaration)', href: ASFC_DECLARATION.en },
      { libelle: 'Canada Border Services Agency (cash: CAN$10,000)', href: ASFC_10000.en },
      { libelle: 'Canada Border Services Agency (what visitors can bring)', href: ASFC_APPORTER.en },
      { libelle: 'SAAQ (driving with a foreign licence)', href: SAAQ_PERMIS_ETRANGER },
      { libelle: 'Government of Canada, Help Centre (health care for visitors)', href: IRCC_SOINS.en },
    ],
  },
}

export function getFormalites(lang) {
  return lang === 'fr' ? FORMALITES.fr : FORMALITES.en
}

// ───────────── Page « Assurance voyage » ─────────────
// Paragraphe = tableau de morceaux : texte, { ancre, libelle } (lien vers une ancre de la page).
const SANTE_MONTEREGIE = 'https://www.santemonteregie.qc.ca/sites/default/files/2026/04/depots-exigibles-uniformises-2026-2027-resp-9-2.pdf'
const CHUM_TARIFS = 'https://www.chumontreal.qc.ca/sites/default/files/2025-09/frais_hospitallisation-grille_tarifs_chum_sep-2025.pdf'
const QC_AMBULANCE = 'https://www.quebec.ca/sante/systeme-et-services-de-sante/services-prehospitaliers-urgence/cout-transport-ambulancier'
const QC_PHARMACIENS = 'https://www.quebec.ca/sante/systeme-et-services-de-sante/organisation-des-services/pharmaciens'
const SP_SOINS_ETRANGER = 'https://www.service-public.gouv.fr/particuliers/vosdroits/F213'
const SP_CONSULTATION = 'https://www.service-public.gouv.fr/associations/vosdroits/F1069'
const DIPLO_SANTE = 'https://www.diplomatie.gouv.fr/fr/information-par-pays/canada/conseils-aux-voyageurs-sante'
const DIPLO_RAPATRIEMENT = 'https://www.diplomatie.gouv.fr/fr/informations-pratiques/preparer-son-depart/prise-en-charge-medicale-assurance-assistance-et-rapatriement'
const NOOVO_RAPATRIEMENT = 'https://www.noovo.info/nouvelles/societe/article/rapatriement-medical-a-70-000-dans-les-coulisses-dune-grosse-danse-logistique/'

const ASSURANCE = {
  fr: {
    metaTitre: 'Assurance voyage : ne partez pas sans elle',
    metaDescription: "Au Québec, les soins coûtent cher aux visiteurs : une journée d'hôpital, 4 749 $. Tarifs 2026-2027, cas réels et quatre vérifications avant d'acheter.",
    titre: 'Assurance voyage : ne partez pas sans elle',
    chapeau: "Au Québec, le régime public de santé couvre les résidents, pas les touristes. Une chute à ski, une appendicite, une ambulance : la facture est pour vous, et l'hôpital la présente avant votre sortie.",
    filAriane: "Fil d'Ariane",
    filRubrique: 'Préparer mon voyage',
    carte: { titre: 'Assurance visiteurs au Canada', texte: 'soNomad, assureur montréalais, couvre les visiteurs au Canada, de 25 000 $ à 300 000 $ CA. Devis en français.', bouton: 'Obtenir un prix' },
    coutTitre: 'Combien coûtent vraiment les soins ?',
    coutIntro: "Le Québec soigne bien. Mais il facture les visiteurs, et au prix fort. Une seule journée à l'hôpital coûte plus cher qu'une semaine de vacances. Voici des cas réalistes, calculés avec les tarifs officiels 2026-2027.",
    tableau: {
      legende: 'Ce que les hôpitaux facturent à un visiteur étranger (2026-2027)',
      entetes: ['Soin', "Tarif de l'établissement"],
      lignes: [
        ["Visite à l'urgence", '1 378,92 $'],
        ['Consultation au CLSC', '382,50 $'],
        ["Journée d'hospitalisation", '4 749 $'],
        ['Journée aux soins intensifs', '12 078 $'],
        ["Chirurgie d'un jour", '7 743,63 $'],
        ['Ambulance', '400 $ + 1,75 $ par km'],
      ],
      note: "Ce sont les tarifs d'un réseau régional. Dans un hôpital universitaire, c'est plus : 8 604 $ la journée au CHUM en 2025-2026. Les honoraires des médecins, les radiographies et les analyses sont facturés en plus. Montants en dollars canadiens.",
    },
    cas: [
      { titre: 'Émilie, 35 ans : une cystite en plein séjour',
        intro: "Émilie connaît ses symptômes et son traitement habituel. Il lui faut une ordonnance. Trois portes, trois prix :",
        items: [
          'La pharmacie : au Québec, le pharmacien peut prescrire pour une infection urinaire simple. Elle paie les frais de service de la pharmacie et le médicament.',
          'La clinique privée : environ 130 à 200 $ la consultation, plus le médicament.',
          "L'urgence de l'hôpital : 1 378,92 $ de frais d'hôpital, avant l'honoraire du médecin et l'analyse d'urine.",
        ],
        conclusion: "Même problème, de quelques dizaines de dollars à plus de 1 500 $. Pour un souci simple, demandez d'abord conseil au pharmacien ou appelez Info-Santé au 811." },
      { titre: 'Jacques : une fracture ouverte en motoneige',
        intro: "Jacques chute sur un sentier. Ambulance, opération, quatre jours à l'hôpital.",
        items: ['Ambulance sur 60 km : 505 $', 'Urgence : 1 378,92 $', "Quatre jours d'hospitalisation : 18 996 $", 'En plus : chirurgien, anesthésiste, radiographies, analyses.'],
        conclusion: "Avant même les médecins, la note dépasse 20 000 $. La facture finale franchit sans doute les 25 000 $. Dans un hôpital universitaire, les quatre journées seules dépassent 34 000 $." },
      { titre: 'Bernard, 68 ans : un malaise cardiaque à Québec',
        items: ['Ambulance sur 10 km : 417,50 $', 'Urgence : 1 378,92 $', 'Deux jours aux soins intensifs : 24 156 $', 'Deux jours en chambre : 9 498 $'],
        conclusion: 'Total : plus de 35 000 $, sans les médecins ni les examens.' },
    ],
    noteCas: "Tarifs des établissements publics québécois pour les non-résidents du Canada, en vigueur depuis le 1er avril 2026. Ils sont revus chaque année.",
    blocs: [
      { titre: '« Je rentrerai me faire soigner chez moi »',
        intro: "C'est l'idée la plus répandue. Et la plus risquée.",
        items: [
          "Après une fracture ou un malaise, on ne prend pas un vol régulier du jour au lendemain. L'état doit être stabilisé, souvent avec l'accord d'un médecin.",
          "En attendant, chaque journée d'hôpital est facturée, et l'hôpital demande le paiement avant votre sortie.",
          "Si un transport médicalisé est nécessaire, il se compte en dizaines de milliers de dollars. En décembre 2026, un avion-ambulance entre la République dominicaine et Québec a coûté près de 70 000 $ à une famille. L'Europe est plus loin.",
        ] },
      { titre: '« La Sécurité sociale remboursera. » Oui et non !',
        paragraphes: [
          "Pour les assurés français, l'Assurance maladie peut rembourser des soins urgents et imprévus reçus au Canada. Mais elle rembourse sur la base des tarifs pratiqués en France, pas sur la facture québécoise. Une consultation chez un généraliste a une base de 30 € en France, dont 19 € remboursés : c'est sur ce montant que se fait le calcul, même si Émilie a payé 200 $ à la clinique. Pour une hospitalisation, France-Diplomatie prévient que le remboursement « peut être très inférieur aux frais réellement engagés ».",
          "Et il faut d'abord avancer tout l'argent sur place, puis faire la demande au retour. Le reste est pour vous, ou pour votre mutuelle si votre contrat le prévoit. Les autres régimes publics européens fonctionnent souvent de la même façon : renseignez-vous auprès du vôtre.",
        ] },
    ],
    retenirTitre: 'À retenir',
    retenir: [
      "La plupart des séjours se passent sans souci. Mais au Québec, un accident ou une maladie coûte cher, et vite. Une journée d'hôpital : 4 749 $. Une assurance qui couvre les frais médicaux, l'hospitalisation et le rapatriement, achetée avant le départ, met ce risque de côté. Avant d'acheter, faites ",
      { ancre: 'verifications', libelle: 'les quatre vérifications ci-dessous' },
      '.',
    ],
    verifTitre: 'Quatre vérifications avant d’acheter',
    verifs: [
      { gras: 'Votre carte bancaire.', texte: " Certaines cartes incluent une assistance voyage si le billet est payé avec elle. Lisez le plafond des frais médicaux, la franchise et la durée couverte. Un plafond pensé pour l'Europe peut être court en Amérique du Nord." },
      { gras: 'Le contenu du contrat.', texte: ' Il doit couvrir les frais médicaux, la chirurgie, l’hospitalisation et le rapatriement.' },
      { gras: 'Vos activités.', texte: ' Ski, motoneige, kayak, randonnée en zone isolée : vérifiez qu’elles ne sont pas exclues.' },
      { gras: "La date d'achat.", texte: " Achetez avant le départ. Chez soNomad, une assurance prise une fois au Canada prévoit en général un délai de 72 heures pour la maladie (les accidents sont couverts tout de suite)." },
    ],
    bonASavoir: { gras: 'Bon à savoir.', texte: " Gardez sur vous le numéro d'assistance de votre assureur, sur papier et dans le téléphone." },
    verifie: 'Vérifié le 14 décembre 2026',
    sourcesTitre: 'Sources',
    sources: [
      { libelle: 'CISSS de la Montérégie, tarifs des non-résidents 2026-2027', href: SANTE_MONTEREGIE },
      { libelle: 'CHUM, grille des tarifs 2025-2026', href: CHUM_TARIFS },
      { libelle: 'Gouvernement du Québec, coût du transport ambulancier', href: QC_AMBULANCE },
      { libelle: 'Gouvernement du Québec, services offerts par les pharmaciens', href: QC_PHARMACIENS },
      { libelle: 'Service-public.fr, remboursement des soins à l’étranger', href: SP_SOINS_ETRANGER },
      { libelle: 'Service-public.fr, remboursement d’une consultation médicale', href: SP_CONSULTATION },
      { libelle: 'France-Diplomatie, Canada, santé (mise à jour du 15 septembre 2026)', href: DIPLO_SANTE },
      { libelle: 'France-Diplomatie, prise en charge médicale et rapatriement', href: DIPLO_RAPATRIEMENT },
      { libelle: 'Noovo Info, rapatriement médical à 70 000 $ (11 décembre 2026)', href: NOOVO_RAPATRIEMENT },
    ],
  },
  en: {
    metaTitre: "Travel insurance: don't leave home without it",
    metaDescription: "In Québec, visitors pay full price for health care: one day in hospital costs CAN$4,749. 2026-2027 rates, real cases and four checks before you buy.",
    titre: "Travel insurance: don't leave home without it",
    chapeau: "Québec's public health plan covers residents, not tourists. A ski fall, an appendicitis, an ambulance ride: you pay, and the hospital expects payment before you leave.",
    filAriane: 'Breadcrumb',
    filRubrique: 'Plan my trip',
    carte: { titre: 'Visitors to Canada insurance', texte: 'soNomad, a Montréal insurer, covers visitors to Canada from CAN$25,000 to CAN$300,000.', bouton: 'Get a quote' },
    coutTitre: 'What does health care really cost?',
    coutIntro: "Québec has good hospitals. But visitors pay for them, and the rates are steep. A single day in hospital costs more than a week's holiday. Here are realistic cases, worked out from the official 2026-2027 rates.",
    tableau: {
      legende: 'What hospitals charge visitors from outside Canada (2026-2027)',
      entetes: ['Care', 'Facility rate'],
      lignes: [
        ['Emergency room visit', 'CAN$1,378.92'],
        ['CLSC (local clinic) visit', 'CAN$382.50'],
        ['One day in hospital', 'CAN$4,749'],
        ['One day in intensive care', 'CAN$12,078'],
        ['Day surgery', 'CAN$7,743.63'],
        ['Ambulance', 'CAN$400 + CAN$1.75 per km'],
      ],
      note: "These are a regional network's rates. University hospitals charge more: CAN$8,604 a day at Montréal's CHUM in 2025-2026. Doctors' fees, X-rays and lab tests are billed on top.",
    },
    cas: [
      { titre: 'Émilie, 35: a urinary tract infection mid-trip',
        intro: 'Émilie knows her symptoms and her usual treatment. She needs a prescription. Three doors, three prices:',
        items: [
          "The pharmacy: in Québec, pharmacists can prescribe for a simple urinary tract infection. She pays the pharmacy's service fee and the medication.",
          'A private clinic: about CAN$130 to 200 for the visit, plus the medication.',
          "The hospital ER: CAN$1,378.92 in hospital fees, before the doctor's fee and the urine test.",
        ],
        conclusion: 'Same problem, from a few tens of dollars to over CAN$1,500. For a minor issue, ask a pharmacist first or call Info-Santé on 811.' },
      { titre: 'Jacques: an open fracture on a snowmobile',
        intro: 'Jacques falls on a trail. Ambulance, surgery, four days in hospital.',
        items: ['Ambulance, 60 km: CAN$505', 'Emergency room: CAN$1,378.92', 'Four days in hospital: CAN$18,996', 'On top: surgeon, anaesthetist, X-rays, lab tests.'],
        conclusion: "Before any doctor's fee, the bill tops CAN$20,000. The final total very likely passes CAN$25,000. In a university hospital, the four days alone exceed CAN$34,000." },
      { titre: 'Bernard, 68: a heart scare in Québec City',
        items: ['Ambulance, 10 km: CAN$417.50', 'Emergency room: CAN$1,378.92', 'Two days in intensive care: CAN$24,156', 'Two days on a ward: CAN$9,498'],
        conclusion: 'Total: over CAN$35,000, before doctors and tests.' },
    ],
    noteCas: 'Rates charged by Québec public facilities to non-residents of Canada, in force since April 1, 2026. They are revised every year.',
    blocs: [
      { titre: '"I\'ll just fly home and get treated there"',
        intro: "It's the most common plan. And the riskiest.",
        items: [
          "After a fracture or a heart scare, you can't just board a scheduled flight the next day. Your condition has to be stable, often with a doctor's clearance.",
          'Meanwhile, every day in hospital is billed, and the hospital expects payment before you leave.',
          'If you need a medical transport, it runs to tens of thousands of dollars. In December 2026, an air ambulance from the Dominican Republic to Québec City cost one family nearly CAN$70,000. Europe is further away.',
        ] },
      { titre: '"My national health insurance will pay." Yes and no',
        paragraphes: [
          'French public health insurance can refund urgent, unforeseen care received in Canada. But it refunds on the basis of French rates, not the Québec bill. A GP visit in France has a reference rate of €30, of which €19 is refunded: that\'s what the calculation uses, even if Émilie paid CAN$200 at the clinic. For a hospital stay, the French foreign ministry warns the refund "can be far lower than the costs actually incurred."',
          "You also have to pay everything up front and claim once you're home. The rest is on you, or on your top-up insurance if it covers it. Many other European public plans work the same way: check with yours.",
        ] },
    ],
    retenirTitre: 'The bottom line',
    retenir: [
      'Most trips go smoothly. But in Québec, an accident or illness gets expensive fast. One day in hospital: CAN$4,749. Insurance that covers medical costs, hospital stays and repatriation, bought before you leave, takes that risk off the table. Before you buy, run through ',
      { ancre: 'verifications', libelle: 'the four checks below' },
      '.',
    ],
    verifTitre: 'Four checks before you buy',
    verifs: [
      { gras: 'Your credit card.', texte: ' Some cards include travel assistance when the trip is paid with them. Read the medical limit, the deductible and the length of cover. A limit sized for Europe can fall short in North America.' },
      { gras: 'What the policy covers:', texte: ' medical costs, surgery, hospital stays and repatriation.' },
      { gras: 'Your activities.', texte: " Skiing, snowmobiling, kayaking, remote hiking: make sure they aren't excluded." },
      { gras: 'When you buy.', texte: " Buy before you leave. With soNomad, a policy bought once you're in Canada usually has a 72-hour waiting period for illness (accidents are covered right away)." },
    ],
    bonASavoir: { gras: 'Good to know.', texte: " Keep your insurer's assistance number with you, on paper and on your phone." },
    verifie: 'Checked on December 14, 2026',
    sourcesTitre: 'Sources',
    sources: [
      { libelle: 'CISSS de la Montérégie, non-resident rates 2026-2027 (in French)', href: SANTE_MONTEREGIE },
      { libelle: 'CHUM, 2025-2026 rate grid (in French)', href: CHUM_TARIFS },
      { libelle: 'Gouvernement du Québec, cost of ambulance transport (in French)', href: QC_AMBULANCE },
      { libelle: 'Gouvernement du Québec, services offered by pharmacists (in French)', href: QC_PHARMACIENS },
      { libelle: 'Service-public.fr, reimbursement of care abroad (in French)', href: SP_SOINS_ETRANGER },
      { libelle: 'Service-public.fr, reimbursement of a medical consultation (in French)', href: SP_CONSULTATION },
      { libelle: 'France-Diplomatie, Canada, health (updated September 15, 2026; in French)', href: DIPLO_SANTE },
      { libelle: 'France-Diplomatie, medical care and repatriation (in French)', href: DIPLO_RAPATRIEMENT },
      { libelle: 'Noovo Info, CAN$70,000 medical repatriation (December 11, 2026; in French)', href: NOOVO_RAPATRIEMENT },
    ],
  },
}

export function getAssurance(lang) {
  return lang === 'fr' ? ASSURANCE.fr : ASSURANCE.en
}

// ───────────── Page « Vols et aéroports » ─────────────
const STM_747 = {
  fr: 'https://www.stm.info/titres-tarifs/bus-747-aeroport-centre-ville',
  en: 'https://www.stm.info/en/fares-pricing/747-yul-airport-centre-ville',
}
const ADM_TAXI = {
  fr: 'https://yulsatisfaction.admtl.com/hc/fr-ca/articles/29089144643357-Quel-est-le-tarif-d-une-course-en-taxi',
  en: 'https://yulsatisfaction.admtl.com/hc/en-ca/articles/29089144643357-What-is-the-fare-for-a-taxi-ride',
}
const YQB_TRANSPORT = {
  fr: 'https://www.aeroportdequebec.com/fr/passagers-et-visiteurs/transports/transport-en-commun',
  en: 'https://www.aeroportdequebec.com/en/passengers-and-visitors/transports/public-transportation',
}
const RTC_TARIFS = {
  fr: 'https://www.rtcquebec.ca/tarifs-et-achat/tarifs-et-titres/grille-des-tarifs',
  en: 'https://www.rtcquebec.ca/en/rates-and-purchase/rates-and-passes/fare-schedule',
}

const VOLS = {
  fr: {
    metaTitre: "Vols et arrivée à l'aéroport : Montréal (YUL) et Québec (YQB)",
    metaDescription: "Montréal ou Québec ? Bus, taxi et voiture de location : comment rejoindre le centre-ville depuis l'aéroport Montréal-Trudeau ou Québec-Jean-Lesage.",
    titre: "Vols et arrivée à l'aéroport : Montréal (YUL) et Québec (YQB)",
    chapeau: 'Atterrir à Montréal ou à Québec ? Comment rejoindre le centre-ville sans mauvaise surprise ? Vérifié le 15 décembre 2026.',
    filAriane: "Fil d'Ariane",
    filRubrique: 'Préparer mon voyage',
    choixTitre: 'Montréal ou Québec ?',
    choix: "Montréal-Trudeau (YUL) reçoit la plupart des vols transatlantiques directs. Québec (YQB) a peu de vols directs depuis l'Europe : on y arrive souvent avec une correspondance. Votre circuit commence par Charlevoix, la Gaspésie ou la Côte-Nord ? Comparez les deux : arriver à Québec peut vous faire gagner une journée de route. L'idéal : arriver à Montréal et repartir de Québec (ou l'inverse), sans repasser par le même chemin.",
    expedia: { titre: 'Vol + Hôtel', texte: "Réserver le vol et l'hôtel ensemble coûte souvent moins cher.", bouton: 'Voir les forfaits Vol + Hôtel', boutonMontreal: 'Montréal', boutonQuebec: 'Québec' },
    yul: {
      titre: 'Arriver à Montréal-Trudeau (YUL)',
      items: [
        "Bus 747 (STM) : 11,25 $. Le billet vaut aussi passe de 24 heures sur le bus, le métro, le REM et le train de banlieue (zone A). Le 747 dessert les hôtels du boulevard René-Lévesque et s'arrête à Lionel-Groulx (métro) et à la station Berri-UQAM. Départs toutes les 10 à 20 minutes. Paiement : distributrices près de la porte 28 (comptant, débit, Visa, Mastercard), comptoir STM, application Chrono, ou monnaie exacte en pièces (le chauffeur n'accepte ni billets ni carte).",
        'Taxi : tarif fixe vers le centre-ville, 49,45 $ de 5 h à 23 h, 56,70 $ de 23 h à 5 h. Pourboire en sus.',
        { texte: 'Voiture de location : comptoirs à l’aéroport.', bouton: 'Comparer les prix à Montréal-Trudeau', cle: 'yul' },
      ],
    },
    yqb: {
      titre: 'Arriver à Québec-Jean-Lesage (YQB)',
      items: [
        'Bus RTC 76 : vers les gares d’autobus et de train de Sainte-Foy en moins de 30 minutes.',
        'Bus RTC 80 : vers le centre-ville, via le terminus Les Saules.',
        'Les deux correspondent avec les lignes 800 et 801 vers le Vieux-Québec.',
        "Billet : 3,85 $ (titre électronique) ou 4,00 $ en monnaie exacte. Passe 1 jour : 10,50 $. Distributrice RTC dans l'aérogare, face aux comptoirs d'enregistrement (cartes, Interac, Apple Pay, Google Pay).",
        'Taxi, Uber, Lyft, navettes : disponibles à la sortie. Pas de tarif fixe publié : demandez le prix avant de partir.',
        { texte: 'Voiture de location.', bouton: 'Comparer les prix à Québec-Jean-Lesage', cle: 'yqb' },
      ],
    },
    mentionAuto: "Liens partenaires : J'aime le Québec peut toucher une commission, sans frais pour vous.",
    verifie: 'Vérifié le 15 décembre 2026',
    sourcesTitre: 'Sources',
    sources: [
      { libelle: 'STM : Tarif bus 747 Aéroport YUL Trudeau - Montréal', href: STM_747.fr },
      { libelle: "Aéroports de Montréal : Quel est le tarif d'une course en taxi?", href: ADM_TAXI.fr },
      { libelle: 'Aéroport de Québec : Transport en commun', href: YQB_TRANSPORT.fr },
      { libelle: 'RTC : Grille des tarifs (en vigueur depuis le 1er juillet 2026)', href: RTC_TARIFS.fr },
    ],
  },
  en: {
    metaTitre: 'Flights and arrival: Montréal (YUL) and Québec City (YQB)',
    metaDescription: 'Montréal or Québec City? Bus, taxi and rental car: how to get downtown from Montréal-Trudeau or Québec City Jean-Lesage airport.',
    titre: 'Flights and arrival: Montréal (YUL) and Québec City (YQB)',
    chapeau: 'Land in Montréal or Québec City? How do you get downtown without surprises? Checked on December 15, 2026.',
    filAriane: 'Breadcrumb',
    filRubrique: 'Plan my trip',
    choixTitre: 'Montréal or Québec City?',
    choix: "Montréal-Trudeau (YUL) handles most direct transatlantic flights. Québec City (YQB) has few direct flights from Europe, so you'll often connect. Starting your trip in Charlevoix, Gaspésie or the North Shore? Compare both: landing in Québec City can save you a day of driving. Best of all: fly into Montréal and out of Québec City (or the reverse) so you never drive the same road twice.",
    expedia: { titre: 'Flight + Hotel', texte: 'Booking flight and hotel together often costs less.', bouton: 'See Flight + Hotel packages', boutonMontreal: 'Montréal', boutonQuebec: 'Québec City' },
    yul: {
      titre: 'Arriving at Montréal-Trudeau (YUL)',
      items: [
        'STM bus 747: $11.25, which also works as a 24-hour pass on buses, the métro, the REM and commuter trains (zone A). It serves hotels along René-Lévesque Boulevard and stops at Lionel-Groulx métro and Berri-UQAM station. Departures every 10 to 20 minutes. Pay at the machines near door 28 (cash, debit, Visa, Mastercard), at the STM counter, in the Chrono app, or with exact change in coins (drivers take no bills or cards).',
        'Taxi: flat fare to downtown, $49.45 from 5 a.m. to 11 p.m., $56.70 from 11 p.m. to 5 a.m. Tip not included.',
        { texte: 'Rental car: counters at the airport.', bouton: 'Compare prices at Montréal-Trudeau', cle: 'yul' },
      ],
    },
    yqb: {
      titre: 'Arriving at Québec City Jean-Lesage (YQB)',
      items: [
        'RTC bus 76: to the Sainte-Foy bus and train stations in under 30 minutes.',
        'RTC bus 80: downtown via the Les Saules terminus.',
        'Both connect with routes 800 and 801 to Old Québec.',
        'Fare: $3.85 (electronic) or $4.00 in exact change. Day pass: $10.50. RTC ticket machine in the terminal, across from check-in (cards, Interac, Apple Pay, Google Pay).',
        'Taxi, Uber, Lyft, shuttles: available outside. No published flat fare, so ask the price before you go.',
        { texte: 'Rental car.', bouton: 'Compare prices at Québec City Jean-Lesage', cle: 'yqb' },
      ],
    },
    mentionAuto: "Partner links: J'aime le Québec may earn a commission at no cost to you.",
    verifie: 'Checked on December 15, 2026',
    sourcesTitre: 'Sources',
    sources: [
      { libelle: 'STM: 747 YUL Montréal-Trudeau Airport bus price', href: STM_747.en },
      { libelle: 'Aéroports de Montréal: What is the fare for a taxi ride?', href: ADM_TAXI.en },
      { libelle: 'Québec City Jean Lesage International Airport: Public transportation', href: YQB_TRANSPORT.en },
      { libelle: 'RTC: Fare schedule', href: RTC_TARIFS.en },
    ],
  },
}

export function getVols(lang) {
  return lang === 'fr' ? VOLS.fr : VOLS.en
}

// ───────────── Page « Auto et conduite » ─────────────
// Morceaux : texte, { gras }, { lien: 'formalites'|'planifier', libelle } (interne), { href, libelle } (externe).
const SAAQ_PARTICULARITES = {
  fr: 'https://saaq.gouv.qc.ca/touristes-nouveaux-arrivants/particularites',
  en: 'https://saaq.gouv.qc.ca/en/tourists-newcomers/particularities',
}
const QC_PNEUS = {
  fr: 'https://www.quebec.ca/transports/circulation-securite-routiere/periode-hivernale/pneus-hiver',
  en: 'https://www.quebec.ca/en/transports/traffic-road-safety/winter-road-safety/requirements-for-winter-tires',
}
const QC_VIRAGE = {
  fr: 'https://www.quebec.ca/transports/circulation-securite-routiere/regles-conseils-vehicules/intersections/virage-droite-feu-rouge',
  en: 'https://www.quebec.ca/en/transports/traffic-road-safety/traffic-rules-tips-for-all-vehicles/traffic-rules-intersections/turning-right-red-light',
}
const QC_AUTOBUS = {
  fr: 'https://www.quebec.ca/transports/circulation-securite-routiere/regles-conseils-vehicules/autobus-zone-scolaire/presence-autobus-scolaire',
  en: 'https://www.quebec.ca/en/transports/traffic-road-safety/traffic-rules-tips-for-all-vehicles/school-zone-bus/when-school-buses-are-present',
}
const QC_FAUNE = {
  fr: 'https://www.quebec.ca/transports/circulation-securite-routiere/regles-conseils-vehicules/presence-grande-faune',
  en: 'https://www.quebec.ca/en/transports/traffic-road-safety/traffic-rules-tips-for-all-vehicles/presence-large-wildlife',
}
const QUEBEC_511 = {
  fr: 'https://www.quebec511.info/fr/Default.aspx',
  en: 'https://www.quebec511.info/en',
}
const A25_GRILLE = {
  fr: 'https://a25.com/wp-content/uploads/2026/10/A25-Grille-Tarifaire-detaillee_Juin-2026.pdf',
  en: 'https://a25.com/wp-content/uploads/2026/10/A25-Fee-Schedule-June-2026.pdf',
}
const SAAQ_ECOLES_BUS = {
  fr: 'https://saaq.gouv.qc.ca/blob/saaq/documents/publications/feuillet-obligations-autour-ecoles-bus-scolaires.pdf',
  en: 'https://saaq.gouv.qc.ca/blob/saaq/documents/publications/feuillet-obligations-around-schools-school-buses.pdf',
}
const SAAQ_POINTS = {
  fr: 'https://saaq.gouv.qc.ca/permis-conduire/points-inaptitude',
  en: 'https://saaq.gouv.qc.ca/en/drivers-licences/demerit-points',
}
const SAAQ_JUGEMENT = 'https://saaq.gouv.qc.ca/saaqclic-partenaires/echanger-donnees/transmettre/avis-jugement-infraction-code-securite-routiere'
const STQ_TADOUSSAC = {
  fr: 'https://www.traversiers.com/fr/nos-traverses/traverse-tadoussac-baie-sainte-catherine/horaire',
  en: 'https://www.traversiers.com/en/our-ferries/tadoussac-baie-sainte-catherine-ferry/schedule',
}

const AUTO = {
  fr: {
    metaTitre: 'Louer une auto et conduire au Québec',
    metaDescription: "Location d'auto, pneus d'hiver, virage à droite au feu rouge, autobus scolaires, cerfs et orignaux : les règles de la route au Québec, vérifiées sur les sites officiels.",
    titre: 'Louer une auto et conduire au Québec',
    chapeau: "Hors des villes, l'auto reste la meilleure façon de découvrir le Québec. Les règles ressemblent à celles de la France, avec quelques différences qui peuvent coûter cher. Vérifié le 14 décembre 2026 sur les sites de la SAAQ et du gouvernement du Québec.",
    filAriane: "Fil d'Ariane",
    filRubrique: 'Préparer mon voyage',
    carte: { titre: "Location d'auto : DiscoverCars", texte: 'Comparez les loueurs aux aéroports de Montréal et de Québec, prix en dollars canadiens.', boutonYul: 'Montréal-Trudeau', boutonYqb: 'Québec' },
    carteExpedia: { titre: "Location d'auto : Expedia", texte: 'Autos à Montréal, à Québec et dans plus de 50 villes en région. Vous pouvez changer la ville sur Expedia.', boutonTout: 'Partout au Québec' },
    sections: [
      { titre: 'Louer une auto', blocs: [{ ul: [
        ['Votre permis valide suffit jusqu’à 6 mois consécutifs. Le détail est sur la page ', { lien: 'formalites', libelle: 'Formalités' }, '.'],
        ['Chaque loueur fixe son âge minimum, ses frais pour les jeunes conducteurs et la caution prise sur la carte de crédit. Lisez les conditions avant de réserver.'],
        ["Du 1er décembre au 15 mars, une auto immatriculée au Québec doit avoir quatre pneus d'hiver, auto de location comprise. C'est la loi, pas une option. Une auto immatriculée hors Québec, louée à Ottawa par exemple, n'y est pas tenue : demandez des pneus d'hiver."],
        ["Au comptoir, le loueur vous proposera ses assurances. Avant de les accepter ou de les refuser, demandez par écrit à votre assureur et à la banque de votre carte de crédit ce qu'ils couvrent vraiment au Canada : les dommages à l'auto louée, la responsabilité civile envers les autres, les franchises, les exclusions (type d'auto, durée de location, routes non pavées) et ce qu'il faut faire pour être couvert, par exemple payer la location avec cette carte."],
        ["Les enfants voyagent dans un siège d'auto adapté jusqu'à 145 cm ou 9 ans. Réservez-le avec l'auto ou apportez le vôtre."],
        ["Deux ponts d'autoroute sont payants autour de Montréal : l'autoroute 25, entre Montréal et Laval, et l'autoroute 30, au sud-ouest. Comptez quelques dollars par passage. Sur l'A25, le péage se paie sans s'arrêter, à la plaque d'immatriculation. Demandez au loueur comment il vous refacture les péages, et avec quels frais."],
      ] }] },
      { titre: 'Ce qui change par rapport à la France', blocs: [{ ul: [
        [{ gras: 'Virage à droite au feu rouge :' }, " permis partout au Québec, sauf sur l'île de Montréal et là où un panneau l'interdit. Arrêtez-vous complètement, puis tournez si la voie est libre."],
        [{ gras: 'Feux de circulation :' }, " ils sont de l'autre côté de l'intersection. Arrêtez-vous à la ligne d'arrêt, pas sous le feu."],
        [{ gras: 'Arrêt toutes directions :' }, ' le premier arrêté repart le premier.'],
        [{ gras: 'Feu vert clignotant ou flèche verte :' }, ' vous avez la priorité pour tourner à gauche.'],
        [{ gras: 'Autobus scolaire :' }, " feux rouges clignotants et panneau d'arrêt sorti, vous vous arrêtez à au moins 5 mètres, que vous soyez derrière ou en face. Seul un terre-plein vous en dispense. Ne pas s'arrêter coûte de 200 à 300 $ d'amende, plus les frais, et 9 points d'inaptitude : c'est l'une des infractions les plus sévèrement punies. Avec un permis français ou européen, l'amende reste à payer. Les points, eux, ne sont pas transmis : le Québec n'a d'entente sur les points d'inaptitude qu'avec l'Ontario, le Maine et l'État de New York. Le jugement est quand même transmis à la SAAQ, avec votre numéro de permis et votre adresse, même si vous ne résidez pas au Québec."],
        [{ gras: 'Vitesse en km/h :' }, ' 50 en ville, souvent 30 près des écoles, 90 sur les routes, 100 sur la plupart des autoroutes. Les amendes sont doublées dans les zones de travaux.'],
        [{ gras: 'Téléphone :' }, ' interdit en main, même au feu rouge ou dans un bouchon. Le mains libres est permis.'],
        [{ gras: 'Alcool :' }, ' la limite est de 0,08 (80 mg par 100 ml de sang) à partir de 22 ans. Zéro alcool avant 22 ans.'],
        [{ gras: 'Cyclistes :' }, ' laissez 1 mètre pour les dépasser là où la limite est de 50 km/h ou moins, 1,5 mètre au-delà.'],
        [{ gras: "Véhicule d'urgence arrêté, feux allumés :" }, " ralentissez et changez de voie si vous le pouvez. Sinon, arrêtez-vous. Amende de 200 à 300 $."],
        [{ gras: 'Klaxon :' }, ' seulement en cas de danger. Klaxonner par impatience coûte au moins 100 $.'],
      ] }] },
      { titre: "Conduire en hiver", blocs: [{ ul: [
        ["Pneus d'hiver obligatoires du 1er décembre au 15 mars."],
        ["Déneigez toute l'auto avant de partir : pare-brise, vitres, rétroviseurs, phares et toit."],
        ['Ralentissez sur chaussée glissante, dans la neige ou le brouillard.'],
        ["Avant une longue route, vérifiez l'état des routes sur ", { href: QUEBEC_511.fr, libelle: 'Québec 511' }, ', ou composez le 511.'],
      ] }] },
      { titre: 'Cerfs et orignaux', blocs: [{ p: ["Chaque année, plus de 7 200 accidents impliquent un cerf, un orignal, un ours ou un caribou au Québec, dont environ 90 % avec un cerf (moyenne 2021-2024). Le risque est le plus fort à l'aube et au crépuscule, surtout en juin-juillet et en octobre-novembre. Ralentissez aux panneaux, et plus encore quand des feux jaunes clignotent. Si la collision est inévitable : pas de coup de volant, freinez progressivement."] }] },
      { titre: 'Distances et traversiers', blocs: [{ ul: [
        ['Les distances sont longues : Montréal-Québec, c’est environ trois heures de route. Préparez vos étapes avec le ', { lien: 'planifier', libelle: 'Road trip' }, '.'],
        ['La traversée Tadoussac–Baie-Sainte-Catherine, sur la route de la Côte-Nord, est gratuite, sans réservation, tous les jours de l’année.'],
      ] }] },
    ],
    mention: "Lien partenaire : J'aime le Québec peut toucher une commission, sans frais pour vous.",
    verifie: 'Vérifié le 14 décembre 2026',
    sourcesTitre: 'Sources',
    sources: [
      { libelle: 'SAAQ : Particularités de la conduite au Québec', href: SAAQ_PARTICULARITES.fr },
      { libelle: 'Gouvernement du Québec : Obligations liées aux pneus d’hiver', href: QC_PNEUS.fr },
      { libelle: 'Gouvernement du Québec : Virage à droite au feu rouge', href: QC_VIRAGE.fr },
      { libelle: 'Gouvernement du Québec : Règles de circulation en présence d’un autobus scolaire', href: QC_AUTOBUS.fr },
      { libelle: 'Gouvernement du Québec : Circuler en présence de la grande faune', href: QC_FAUNE.fr },
      { libelle: 'Québec 511', href: QUEBEC_511.fr },
      { libelle: 'A25 : Grille tarifaire détaillée, en vigueur le 1er juin 2026', href: A25_GRILLE.fr },
      { libelle: 'SAAQ : Vos obligations autour des écoles et des autobus scolaires (amende et points)', href: SAAQ_ECOLES_BUS.fr },
      { libelle: "SAAQ : Points d'inaptitude", href: SAAQ_POINTS.fr },
      { libelle: 'SAAQ : Avis de jugement pour une infraction au Code de la sécurité routière', href: SAAQ_JUGEMENT },
      { libelle: 'Société des traversiers du Québec : Traverse Tadoussac–Baie-Sainte-Catherine', href: STQ_TADOUSSAC.fr },
    ],
  },
  en: {
    metaTitre: 'Renting a car and driving in Québec',
    metaDescription: 'Car rental, winter tires, right turn on red, school buses, deer and moose: the rules of the road in Québec, checked on official sites.',
    titre: 'Renting a car and driving in Québec',
    chapeau: "Outside the cities, a car is still the best way to see Québec. The rules look a lot like Europe's, with a few differences that can cost you. Checked on December 14, 2026, on the SAAQ and Government of Québec websites.",
    filAriane: 'Breadcrumb',
    filRubrique: 'Plan my trip',
    carte: { titre: 'Car rental: DiscoverCars', texte: 'Compare rental companies at Montréal and Québec City airports, prices in Canadian dollars.', boutonYul: 'Montréal-Trudeau', boutonYqb: 'Québec City' },
    carteExpedia: { titre: 'Car rental: Expedia', texte: 'Cars in Montréal, Québec City and over 50 towns in the regions. You can change the town on Expedia.', boutonTout: 'Anywhere in Québec' },
    sections: [
      { titre: 'Renting a car', blocs: [{ ul: [
        ['Your valid licence is enough for up to 6 consecutive months. Details on the ', { lien: 'formalites', libelle: 'Entry requirements' }, ' page.'],
        ['Each rental company sets its own minimum age, young-driver fees and the deposit held on your credit card. Read the terms before you book.'],
        ["From December 1 to March 15, any car registered in Québec must have four winter tires, rental cars included. It's the law, not an extra. A car registered outside Québec, rented in Ottawa for example, isn't covered: ask for winter tires."],
        ["At the counter, the rental company will offer its own insurance. Before you accept or decline it, ask your insurer and your credit card's bank, in writing, what they really cover in Canada: damage to the rental car, liability toward others, deductibles, exclusions (type of car, rental length, unpaved roads) and what you must do to be covered, such as paying for the rental with that card."],
        ['Children ride in a suitable car seat until they are 145 cm tall or 9 years old. Book one with the car or bring your own.'],
        ['Two highway bridges near Montréal charge tolls: Highway 25, between Montréal and Laval, and Highway 30, to the southwest. Expect a few dollars per crossing. On the A25 you pay without stopping, by licence plate. Ask your rental company how it bills tolls, and what fees it adds.'],
      ] }] },
      { titre: "What's different from Europe", blocs: [{ ul: [
        [{ gras: 'Right turn on red:' }, " allowed everywhere in Québec except on the island of Montréal and where a sign forbids it. Come to a full stop, then turn when it's clear."],
        [{ gras: 'Traffic lights:' }, ' they hang on the far side of the intersection. Stop at the stop line, not under the light.'],
        [{ gras: 'All-way stops:' }, ' whoever stopped first goes first.'],
        [{ gras: 'Flashing green light or green arrow:' }, ' you have the right of way to turn left.'],
        [{ gras: 'School buses:' }, " when the red lights flash and the stop arm is out, stop at least 5 metres away, whether you're behind the bus or facing it. Only a median exempts you. Failing to stop means a $200 to $300 fine, plus costs, and 9 demerit points: it is one of the most severely punished offences. With a French or other European licence, you still have to pay the fine. The points aren't passed on, though: Québec only has demerit-point agreements with Ontario, Maine and New York State. The court judgment is still sent to the SAAQ, with your licence number and address, even if you don't live in Québec."],
        [{ gras: 'Speed in km/h:' }, ' 50 in town, often 30 near schools, 90 on roads, 100 on most highways. Fines double in work zones.'],
        [{ gras: 'Phone:' }, ' no handheld use, even at a red light or in a traffic jam. Hands-free is allowed.'],
        [{ gras: 'Alcohol:' }, ' the limit is 0.08 (80 mg per 100 ml of blood) from age 22. Zero alcohol under 22.'],
        [{ gras: 'Cyclists:' }, ' leave 1 metre when passing where the limit is 50 km/h or less, 1.5 metres above that.'],
        [{ gras: 'Stopped emergency vehicle with lights on:' }, " slow down and change lanes if you can. If you can't, stop. Fine: $200 to $300."],
        [{ gras: 'Horn:' }, ' only for real danger. Honking out of impatience costs at least $100.'],
      ] }] },
      { titre: 'Winter driving', blocs: [{ ul: [
        ['Winter tires required from December 1 to March 15.'],
        ['Clear the whole car before you leave: windshield, windows, mirrors, lights and roof.'],
        ['Slow down on slippery roads, in snow or fog.'],
        ['Before a long drive, check road conditions on ', { href: QUEBEC_511.en, libelle: 'Québec 511' }, ', or dial 511.'],
      ] }] },
      { titre: 'Deer and moose', blocs: [{ p: ['Each year, Québec sees more than 7,200 accidents involving a deer, moose, bear or caribou, about 90% of them with deer (2021-2024 average). The risk peaks at dawn and dusk, especially in June-July and October-November. Slow down at the warning signs, and even more when yellow lights are flashing. If a collision can\'t be avoided: don\'t swerve, brake gradually.'] }] },
      { titre: 'Distances and ferries', blocs: [{ ul: [
        ['Distances are long: Montréal to Québec City is about three hours\' drive. Plan your stops with the ', { lien: 'planifier', libelle: 'Road trip planner' }, '.'],
        ['The Tadoussac–Baie-Sainte-Catherine ferry, on the road to the North Shore, is free, needs no booking and runs every day of the year.'],
      ] }] },
    ],
    mention: "Partner link: J'aime le Québec may earn a commission at no cost to you.",
    verifie: 'Checked on December 14, 2026',
    sourcesTitre: 'Sources',
    sources: [
      { libelle: 'SAAQ: Particularities of Driving in Québec', href: SAAQ_PARTICULARITES.en },
      { libelle: 'Gouvernement du Québec: Requirements for winter tires', href: QC_PNEUS.en },
      { libelle: 'Gouvernement du Québec: Turning right at a red light', href: QC_VIRAGE.en },
      { libelle: 'Gouvernement du Québec: Traffic rules when school buses are present', href: QC_AUTOBUS.en },
      { libelle: 'Gouvernement du Québec: Driving in the presence of large wildlife', href: QC_FAUNE.en },
      { libelle: 'Québec 511', href: QUEBEC_511.en },
      { libelle: 'A25: Fee Schedule, effective June 1, 2026', href: A25_GRILLE.en },
      { libelle: 'SAAQ: Your obligations around schools and school buses (fine and points)', href: SAAQ_ECOLES_BUS.en },
      { libelle: 'SAAQ: Demerit Points', href: SAAQ_POINTS.en },
      { libelle: 'SAAQ: Notice of judgment for an offence under the Highway Safety Code (in French)', href: SAAQ_JUGEMENT },
      { libelle: 'Société des traversiers du Québec: Tadoussac - Baie-Sainte-Catherine Ferry Service', href: STQ_TADOUSSAC.en },
    ],
  },
}

export function getAuto(lang) {
  return lang === 'fr' ? AUTO.fr : AUTO.en
}
