import { NextResponse } from 'next/server'
import { readFileSync, writeFileSync, existsSync } from 'fs'
import { join } from 'path'
import { randomUUID, randomBytes } from 'crypto'
import { getRedis, cleAvisPublies, cleAvisEnAttente, CLE_INDEX_ATTENTE, DUREE_ATTENTE_S, echapper } from '@/lib/avisModeration'

// Avis des voyageurs (fiches des lieux, régions, activités).
// En production (Redis), chaque nouvel avis est mis en attente : Philippe reçoit un courriel
// avec un lien vers une page « Publier / Refuser ». Rien n'apparaît sur le site avant son accord.
// En développement local (sans Redis), l'avis est écrit tout de suite dans data/avis.json.
const USE_REDIS = !!process.env.KV_REST_API_URL

const DESTINATAIRE = process.env.AVIS_DESTINATAIRE || 'philippegoupil@jaimelequebec.com'
const EXPEDITEUR   = process.env.AVIS_EXPEDITEUR   || 'contact@jaimelequebec.com'
const MAX_PAR_HEURE = 5

// ── Adaptateur fichier (dev local) ────────────────────────────────────
const FILE_PATH = join(process.cwd(), 'data', 'avis.json')

function fileLoad() {
  try { if (existsSync(FILE_PATH)) return JSON.parse(readFileSync(FILE_PATH, 'utf8')) } catch {}
  return []
}

function fileSave(data) {
  writeFileSync(FILE_PATH, JSON.stringify(data, null, 2), 'utf8')
}

// ── Validation ────────────────────────────────────────────────────────
const CIBLE_VALIDE = {
  site:     /^[a-z0-9-]{1,120}$/,
  activite: /^[a-z0-9-]{1,80}$/,
  region:   /^\d{1,2}$/,
}
const PAGE_VALIDE = /^\/[a-z]{2}(\/[A-Za-z0-9\-._~%/]*)?(\?[A-Za-z0-9\-._~%=&]*)?$/

function validate(body) {
  const { prenom, ville, note, texte, type, cible, _hp } = body ?? {}
  if (_hp)                                                                                   return 'spam'
  if (typeof prenom !== 'string' || prenom.trim().length < 2 || prenom.trim().length > 50)   return 'prenom'
  if (typeof ville  !== 'string' || ville.trim().length  < 2 || ville.trim().length  > 50)   return 'ville'
  if (!Number.isInteger(note) || note < 1 || note > 5)                                       return 'note'
  if (typeof texte  !== 'string' || texte.trim().length  < 10 || texte.trim().length > 500)  return 'texte'
  if (!CIBLE_VALIDE[type] || typeof cible !== 'string' || !CIBLE_VALIDE[type].test(cible))   return 'cible'
  return null
}

// ── Courriel à Philippe ───────────────────────────────────────────────
const NOM_TYPE = { site: 'fiche du lieu', region: 'région', activite: 'activité' }

async function prevenirPhilippe(avis, jeton, origine) {
  const cle = process.env.BREVO_API_KEY

  const lien = `${origine}/api/avis/moderer?id=${avis.id}&jeton=${jeton}`
  const pageVue = avis.page ? `https://jaimelequebec.com${avis.page}` : null
  const etoiles = '★'.repeat(avis.note) + '☆'.repeat(5 - avis.note)
  const html = `
    <div style="font-family:Arial,sans-serif;font-size:15px;color:#1e293b;max-width:560px">
      <h2 style="color:#001a4d;margin:0 0 12px">Nouvel avis à vérifier</h2>
      <p style="margin:0 0 16px">Un visiteur a laissé un avis sur J'aime le Québec. Il n'est pas encore publié.</p>
      <table cellpadding="6" style="border-collapse:collapse;font-size:14px">
        <tr><td><strong>Où</strong></td><td>${echapper(NOM_TYPE[avis.type])} « ${echapper(avis.cible)} »${pageVue ? ` · <a href="${echapper(pageVue)}">voir la page</a>` : ''}</td></tr>
        <tr><td><strong>Prénom</strong></td><td>${echapper(avis.prenom)}</td></tr>
        <tr><td><strong>Ville</strong></td><td>${echapper(avis.ville)}</td></tr>
        <tr><td><strong>Note</strong></td><td style="color:#d97706">${etoiles}</td></tr>
        <tr><td style="vertical-align:top"><strong>Avis</strong></td><td style="white-space:pre-wrap">${echapper(avis.texte)}</td></tr>
      </table>
      <p style="margin:24px 0">
        <a href="${echapper(lien)}" style="background:#001a4d;color:#fff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:10px;display:inline-block">Lire et décider</a>
      </p>
      <p style="font-size:12px;color:#64748b">Le bouton ouvre une page où tu choisis « Publier » ou « Refuser ». Sans réponse de ta part, l'avis est effacé au bout de 60 jours.</p>
    </div>`

  const sujet = `Nouvel avis à vérifier : ${avis.prenom} (${'★'.repeat(avis.note)})`

  // Même service d'envoi que le formulaire de contact (Resend, clé RENVOYER_JMLQ).
  const cleResend = process.env.RENVOYER_JMLQ
  if (cleResend) {
    try {
      const reponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${cleResend}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: EXPEDITEUR, to: DESTINATAIRE, subject: sujet, html }),
      })
      if (reponse.ok) return true
      const detail = await reponse.json().catch(() => ({}))
      console.error('avis: resend', reponse.status, detail.name, String(detail.message ?? '').replace(/[^\s@"']+@[^\s@"']+/g, '[adresse]'))
    } catch (e) {
      console.error('avis: resend', 'appel impossible', e?.name)
    }
  }

  // Repli : Brevo (demande que la clé ait le droit « courriels transactionnels »).
  if (!cle) return false
  try {
    const reponse = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': cle, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        sender: { name: "J'aime le Québec", email: EXPEDITEUR },
        to: [{ email: DESTINATAIRE }],
        subject: sujet,
        htmlContent: html,
      }),
    })
    if (reponse.ok) return true
    const detail = await reponse.json().catch(() => ({}))
    console.error('avis: brevo', reponse.status, detail.code, String(detail.message ?? '').replace(/[^\s@"']+@[^\s@"']+/g, '[adresse]'))
  } catch (e) {
    console.error('avis: brevo', 'appel impossible', e?.name)
  }
  return false
}

// ── GET : avis publiés ────────────────────────────────────────────────
export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const type  = searchParams.get('type')
  const cible = searchParams.get('cible')
  if (!type || !cible) return NextResponse.json([], { status: 400 })

  let result
  if (USE_REDIS) {
    const data = await getRedis().get(cleAvisPublies(type, cible))
    result = Array.isArray(data) ? data : []
  } else {
    result = fileLoad().filter(a => a.type === type && a.cible === cible)
  }

  result.sort((a, b) => new Date(b.date) - new Date(a.date))
  return NextResponse.json(result)
}

// ── POST : nouvel avis ────────────────────────────────────────────────
export async function POST(request) {
  let body
  try { body = await request.json() } catch { return NextResponse.json({ ok: false, error: 'donnees' }, { status: 400 }) }

  const err = validate(body)
  // Robot : fausse réussite, rien n'est gardé.
  if (err === 'spam') return NextResponse.json({ ok: true, attente: true })
  if (err) return NextResponse.json({ ok: false, error: err }, { status: 400 })

  const { prenom, ville, note, texte, type, cible, lang, page } = body
  const avis = {
    id:     randomUUID(),
    prenom: prenom.trim(),
    ville:  ville.trim(),
    note,
    texte:  texte.trim(),
    type,
    cible,
    date:   new Date().toISOString().slice(0, 10),
    lang:   typeof lang === 'string' && /^[a-z]{2}$/.test(lang) ? lang : null,
    page:   typeof page === 'string' && page.length <= 200 && PAGE_VALIDE.test(page) ? page : null,
  }

  if (!USE_REDIS) {
    const all = fileLoad()
    all.push(avis)
    fileSave(all)
    return NextResponse.json({ ok: true, attente: false })
  }

  const redis = getRedis()

  // Au plus 5 avis par heure depuis la même connexion.
  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'inconnue'
  const cleIp = `avis:ip:${ip}`
  const compte = await redis.incr(cleIp)
  if (compte === 1) await redis.expire(cleIp, 3600)
  if (compte > MAX_PAR_HEURE) return NextResponse.json({ ok: false, error: 'trop' }, { status: 429 })

  const jeton = randomBytes(24).toString('hex')
  await redis.set(cleAvisEnAttente(avis.id), { avis, jeton }, { ex: DUREE_ATTENTE_S })
  await redis.sadd(CLE_INDEX_ATTENTE, avis.id)

  const origine = new URL(request.url).origin
  const envoye = await prevenirPhilippe(avis, jeton, origine)
  if (!envoye) console.error('avis: en attente sans courriel', avis.id)

  return NextResponse.json({ ok: true, attente: true })
}
