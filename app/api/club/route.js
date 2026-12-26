import { LANGS } from '@/lib/i18n'

// Inscription au Club : Brevo envoie un courriel de confirmation (double confirmation).
// Les journaux ne contiennent jamais la clé ni l'adresse du visiteur.
const ADRESSE_VALIDE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const erreur = (code, status) => Response.json({ ok: false, erreur: code }, { status })

export async function POST(request) {
  let donnees
  try {
    donnees = await request.json()
  } catch {
    return erreur('donnees', 400)
  }
  const { email, lang, accord, partenaires, _hp, _ts } = donnees ?? {}

  // Robot : champ piège rempli ou envoi en moins de 3 s. Fausse réussite, rien n'est envoyé.
  if (_hp || (_ts !== undefined && _ts < 3000)) return Response.json({ ok: true })

  if (typeof email !== 'string' || email.length > 254 || !ADRESSE_VALIDE.test(email.trim()) || accord !== true) {
    return erreur('donnees', 400)
  }

  const suffixe = lang === 'fr' ? 'FR' : 'EN'
  const noms = ['BREVO_API_KEY', `BREVO_CLUB_LIST_${suffixe}`, `BREVO_CLUB_DOI_${suffixe}`]
  const manquante = noms.find((nom) => !process.env[nom])
  if (manquante) {
    console.error('club: config_manquante', manquante)
    return erreur('config', 500)
  }
  const [cle, liste, modele] = noms.map((nom) => process.env[nom])
  const langueAdresse = LANGS.includes(lang) ? lang : 'en'

  try {
    const reponse = await fetch('https://api.brevo.com/v3/contacts/doubleOptinConfirmation', {
      method: 'POST',
      headers: { 'api-key': cle, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        email: email.trim(),
        includeListIds: [Number(liste)],
        templateId: Number(modele),
        redirectionUrl: `https://jaimelequebec.com/${langueAdresse}/club/merci`,
        attributes: { OFFRES_PARTENAIRES: partenaires === true },
      }),
    })
    if (reponse.status === 201 || reponse.status === 204) return Response.json({ ok: true })

    const detail = await reponse.json().catch(() => ({}))
    if (detail.code === 'duplicate_parameter') return Response.json({ ok: true, deja: true })

    // Le message de Brevo peut reprendre l'adresse : on la masque avant de l'écrire.
    const message = String(detail.message ?? '').replace(/[^\s@"']+@[^\s@"']+/g, '[adresse]')
    console.error('club: brevo', reponse.status, detail.code, message)
  } catch (e) {
    console.error('club: brevo', 'appel impossible', e?.name)
  }
  return erreur('brevo', 502)
}
