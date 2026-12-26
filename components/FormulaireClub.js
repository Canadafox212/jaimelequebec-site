'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const TEXTES = {
  fr: {
    titre: "Rejoins le Club J'aime le Québec, c'est gratuit",
    texte: 'Ta check-list du voyage en 2 pages à cocher, des codes exclusifs et une infolettre environ une fois par mois.',
    courriel: 'Ton adresse courriel',
    accord: "J'accepte de recevoir la check-list, l'infolettre (environ une fois par mois) et les codes exclusifs de J'aime le Québec. Je peux me désabonner à tout moment.",
    partenaires: "J'accepte aussi de recevoir les offres de vos partenaires (hébergement, location d'auto, activités).",
    bouton: 'Je rejoins le Club',
    succes: "C'est presque fait : ouvre le courriel de confirmation que nous venons d'envoyer et clique sur le bouton. Pense à regarder dans les indésirables.",
    erreur: "L'inscription n'a pas fonctionné. Réessaie dans un moment.",
    brevo: "Ton adresse est gardée par notre outil d'envoi Brevo.",
    confidentialite: 'Confidentialité',
  },
  en: {
    titre: "Join the J'aime le Québec Club, it's free",
    texte: 'Your 2-page travel checklist, exclusive codes and a newsletter about once a month.',
    courriel: 'Your email address',
    accord: "I agree to receive the checklist, the newsletter (about once a month) and exclusive codes from J'aime le Québec. I can unsubscribe at any time.",
    partenaires: 'I also agree to receive offers from your partners (lodging, car rental, activities).',
    bouton: 'Join the Club',
    succes: 'Almost done: open the confirmation email we just sent and click the button. Check your spam folder too.',
    erreur: "Sign-up didn't work. Please try again in a moment.",
    brevo: 'Your address is kept by our email provider Brevo.',
    confidentialite: 'Privacy',
  },
}

export default function FormulaireClub({ lang, compacte = false }) {
  const t = lang === 'fr' ? TEXTES.fr : TEXTES.en
  const [email, setEmail] = useState('')
  const [accord, setAccord] = useState(false)
  const [partenaires, setPartenaires] = useState(false)
  const [piege, setPiege] = useState('')
  const [etat, setEtat] = useState('saisie') // saisie | envoi | succes | erreur
  const affichage = useRef(0)

  useEffect(() => { affichage.current = Date.now() }, [])

  async function envoyer(e) {
    e.preventDefault()
    setEtat('envoi')
    try {
      const reponse = await fetch('/api/club', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, lang, accord, partenaires, _hp: piege, _ts: Date.now() - affichage.current }),
      })
      const corps = await reponse.json()
      setEtat(corps.ok ? 'succes' : 'erreur')
    } catch {
      setEtat('erreur')
    }
  }

  return (
    <section className={`rounded-2xl border border-slate-200 border-t-4 border-t-quebec-blue bg-white shadow-sm ${compacte ? 'px-5 py-5' : 'px-6 py-7'}`}>
      <h2 className={`font-display font-bold text-quebec-navy ${compacte ? 'text-lg' : 'text-2xl'}`}>{t.titre}</h2>
      <p className="mt-1 text-sm text-slate-600">{t.texte}</p>

      {etat === 'succes' ? (
        <p role="status" className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900">
          {t.succes}
        </p>
      ) : (
        <form onSubmit={envoyer} className="mt-4 flex flex-col gap-3">
          <label className="block">
            <span className="sr-only">{t.courriel}</span>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.courriel}
              className="w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2.5 text-sm text-gray-800 outline-none transition-colors focus:border-quebec-blue focus:ring-1 focus:ring-quebec-blue/30"
            />
          </label>

          {/* Champ piège pour les robots : hors écran */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <input type="text" name="_hp" tabIndex={-1} autoComplete="off" value={piege} onChange={(e) => setPiege(e.target.value)} />
          </div>

          <label className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700">
            <input type="checkbox" checked={accord} onChange={(e) => setAccord(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-quebec-blue" />
            <span>{t.accord}</span>
          </label>
          <label className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700">
            <input type="checkbox" checked={partenaires} onChange={(e) => setPartenaires(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-quebec-blue" />
            <span>{t.partenaires}</span>
          </label>

          <button
            type="submit"
            disabled={!accord || etat === 'envoi'}
            className="self-start rounded-lg bg-quebec-blue px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {t.bouton}
          </button>

          {etat === 'erreur' && <p role="alert" className="text-sm text-red-700">{t.erreur}</p>}

          <p className="text-xs text-slate-500">
            {t.brevo}{' '}
            <Link href={`/${lang}/mentions-legales`} className="text-quebec-blue underline-offset-2 hover:underline">{t.confidentialite}</Link>
          </p>
        </form>
      )}
    </section>
  )
}
