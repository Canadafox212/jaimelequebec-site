import { timingSafeEqual } from 'crypto'
import { getRedis, cleAvisPublies, cleAvisEnAttente, CLE_INDEX_ATTENTE, echapper } from '@/lib/avisModeration'

// Page de décision ouverte depuis le courriel « Nouvel avis à vérifier ».
// GET affiche l'avis et deux boutons ; seul le POST (un clic de Philippe) publie ou refuse.
// Ainsi, un logiciel de messagerie qui ouvre les liens pour les vérifier ne publie rien.

export const dynamic = 'force-dynamic'

const NOM_TYPE = { site: 'Fiche du lieu', region: 'Région', activite: 'Activité' }

function page(titre, corps, status = 200) {
  const html = `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title>${echapper(titre)} — J'aime le Québec</title>
<style>
  body{margin:0;background:#f1f5f9;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#1e293b}
  main{max-width:560px;margin:40px auto;padding:0 16px}
  .carte{background:#fff;border-radius:18px;box-shadow:0 1px 3px rgba(0,0,0,.08);padding:28px}
  h1{font-size:22px;color:#001a4d;margin:0 0 6px}
  .sous{color:#64748b;font-size:14px;margin:0 0 20px}
  .ligne{display:flex;gap:12px;padding:8px 0;border-top:1px solid #f1f5f9;font-size:15px}
  .ligne b{min-width:90px;color:#475569}
  .texte{white-space:pre-wrap;line-height:1.5}
  .etoiles{color:#d97706;letter-spacing:2px}
  .boutons{display:flex;gap:12px;margin-top:24px;flex-wrap:wrap}
  button{border:0;border-radius:12px;padding:13px 24px;font-size:15px;font-weight:700;cursor:pointer}
  .oui{background:#001a4d;color:#fff}.oui:hover{background:#1e3a8a}
  .non{background:#fee2e2;color:#991b1b}.non:hover{background:#fecaca}
  a{color:#1d4ed8}
</style></head><body><main><div class="carte">${corps}</div></main></body></html>`
  return new Response(html, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } })
}

function jetonValide(attendu, recu) {
  if (typeof attendu !== 'string' || typeof recu !== 'string' || attendu.length !== recu.length) return false
  return timingSafeEqual(Buffer.from(attendu), Buffer.from(recu))
}

async function lire(id, jeton) {
  if (!process.env.KV_REST_API_URL) return { erreur: 'config' }
  if (typeof id !== 'string' || !/^[0-9a-f-]{36}$/.test(id)) return { erreur: 'introuvable' }
  const redis = getRedis()
  const entree = await redis.get(cleAvisEnAttente(id))
  if (!entree?.avis) return { erreur: 'introuvable' }
  if (!jetonValide(entree.jeton, jeton)) return { erreur: 'introuvable' }
  return { redis, avis: entree.avis }
}

function lienPage(avis) {
  if (avis.page) return `https://jaimelequebec.com${avis.page}`
  if (avis.type === 'site') return `https://jaimelequebec.com/fr/sites/${encodeURIComponent(avis.cible)}`
  if (avis.type === 'region') return `https://jaimelequebec.com/fr/sites?region=${encodeURIComponent(avis.cible)}`
  return 'https://jaimelequebec.com/fr/activites'
}

const INTROUVABLE = page('Avis introuvable',
  `<h1>Cet avis n'est plus en attente</h1><p class="sous">Il a déjà été publié ou refusé, ou le lien est incomplet. Rien d'autre à faire.</p>`, 404)

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  const jeton = searchParams.get('jeton')
  const { erreur, avis } = await lire(id, jeton)
  if (erreur) return INTROUVABLE

  const etoiles = '★'.repeat(avis.note) + '☆'.repeat(5 - avis.note)
  return page('Avis à vérifier', `
    <h1>Avis à vérifier</h1>
    <p class="sous">Reçu le ${echapper(avis.date)}. Il n'est pas encore visible sur le site.</p>
    <div class="ligne"><b>Où</b><span>${echapper(NOM_TYPE[avis.type] ?? avis.type)} « ${echapper(avis.cible)} » · <a href="${echapper(lienPage(avis))}" target="_blank" rel="noopener">voir la page</a></span></div>
    <div class="ligne"><b>Prénom</b><span>${echapper(avis.prenom)}</span></div>
    <div class="ligne"><b>Ville</b><span>${echapper(avis.ville)}</span></div>
    <div class="ligne"><b>Note</b><span class="etoiles">${etoiles}</span></div>
    <div class="ligne"><b>Avis</b><span class="texte">${echapper(avis.texte)}</span></div>
    <form method="post" class="boutons">
      <input type="hidden" name="id" value="${echapper(id)}">
      <input type="hidden" name="jeton" value="${echapper(jeton)}">
      <button class="oui" name="action" value="publier">Publier</button>
      <button class="non" name="action" value="refuser">Refuser</button>
    </form>`)
}

export async function POST(request) {
  const form = await request.formData().catch(() => null)
  const id = form?.get('id')
  const jeton = form?.get('jeton')
  const action = form?.get('action')
  const { erreur, redis, avis } = await lire(id, jeton)
  if (erreur) return INTROUVABLE

  if (action === 'publier') {
    const cle = cleAvisPublies(avis.type, avis.cible)
    const existants = await redis.get(cle)
    const liste = Array.isArray(existants) ? existants : []
    if (!liste.some(a => a.id === avis.id)) liste.unshift(avis)
    await redis.set(cle, liste)
    await redis.del(cleAvisEnAttente(avis.id))
    await redis.srem(CLE_INDEX_ATTENTE, avis.id)
    return page('Avis publié', `
      <h1>✅ Avis publié</h1>
      <p class="sous">L'avis de ${echapper(avis.prenom)} est maintenant visible sur le site.</p>
      <p><a href="${echapper(lienPage(avis))}" target="_blank" rel="noopener">Voir la page</a></p>`)
  }

  if (action === 'refuser') {
    await redis.del(cleAvisEnAttente(avis.id))
    await redis.srem(CLE_INDEX_ATTENTE, avis.id)
    return page('Avis refusé', `
      <h1>Avis refusé</h1>
      <p class="sous">L'avis de ${echapper(avis.prenom)} a été effacé. Il ne sera jamais publié.</p>`)
  }

  return INTROUVABLE
}
