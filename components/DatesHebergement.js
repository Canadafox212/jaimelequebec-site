'use client'
import { useEffect, useState } from 'react'
import { aujourdhui, lendemain, validerDates, analyserDates, lireDatesBrut, enregistrerDates } from '@/lib/hebergementsDates'

// Petit formulaire de dates (arrivée, départ, adultes) : les liens Booking et Expedia de la page les reprennent.
export default function DatesHebergement({ lang }) {
  const isFr = lang === 'fr'
  const [arrivee, setArrivee] = useState('')
  const [depart, setDepart] = useState('')
  const [adultes, setAdultes] = useState(2)
  const [erreur, setErreur] = useState('')
  const [min, setMin] = useState('')

  // Au chargement : dates déjà choisies pendant la visite
  useEffect(() => {
    setMin(aujourdhui())
    const d = analyserDates(lireDatesBrut())
    if (d) { setArrivee(d.arrivee); setDepart(d.depart); setAdultes(d.adultes) }
  }, [])

  function appliquer(a, d, n) {
    if (!a || !d) { setErreur(''); enregistrerDates(null); return }
    if (a < aujourdhui()) { setErreur(isFr ? "La date d'arrivée est déjà passée." : 'The arrival date is in the past.'); enregistrerDates(null); return }
    if (d <= a) { setErreur(isFr ? "La date de départ doit être après l'arrivée." : 'The departure must be after the arrival.'); enregistrerDates(null); return }
    const ok = validerDates({ arrivee: a, depart: d, adultes: n })
    if (!ok) { setErreur(isFr ? 'Dates invalides.' : 'Invalid dates.'); enregistrerDates(null); return }
    setErreur(''); enregistrerDates(ok)
  }
  const onArrivee = (v) => {
    setArrivee(v)
    // Départ avant ou égal à la nouvelle arrivée : on le vide pour que le visiteur le rechoisisse
    const dep = depart && v && depart <= v ? '' : depart
    if (dep !== depart) setDepart(dep)
    appliquer(v, dep, adultes)
  }
  const onDepart = (v) => { setDepart(v); appliquer(arrivee, v, adultes) }
  const onAdultes = (v) => { const n = Math.min(12, Math.max(1, Number(v) || 1)); setAdultes(n); appliquer(arrivee, depart, n) }
  const effacer = () => { setArrivee(''); setDepart(''); setAdultes(2); setErreur(''); enregistrerDates(null) }

  const champ = 'rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-800 focus:border-quebec-blue focus:outline-none'
  const lib = 'block text-xs font-medium text-gray-600 mb-1'

  return (
    <form onSubmit={(e) => e.preventDefault()} className="mb-8 rounded-2xl border border-gray-200 bg-gray-50 p-4" aria-label={isFr ? 'Dates de séjour' : 'Stay dates'}>
      <div className="flex flex-wrap items-end gap-4">
        <div>
          <label htmlFor="heb-arrivee" className={lib}>{isFr ? 'Arrivée' : 'Check-in'}</label>
          <input id="heb-arrivee" type="date" className={champ} value={arrivee} min={min || undefined} onChange={(e) => onArrivee(e.target.value)} />
        </div>
        <div>
          <label htmlFor="heb-depart" className={lib}>{isFr ? 'Départ' : 'Check-out'}</label>
          <input id="heb-depart" type="date" className={champ} value={depart} min={arrivee ? lendemain(arrivee) : (min || undefined)} onChange={(e) => onDepart(e.target.value)} />
        </div>
        <div>
          <label htmlFor="heb-adultes" className={lib}>{isFr ? 'Adultes' : 'Adults'}</label>
          <input id="heb-adultes" type="number" min={1} max={12} className={`${champ} w-20`} value={adultes} onChange={(e) => onAdultes(e.target.value)} />
        </div>
        {(arrivee || depart) && (
          <button type="button" onClick={effacer} className="text-xs text-gray-500 hover:underline pb-2">
            {isFr ? 'Effacer les dates' : 'Clear dates'}
          </button>
        )}
      </div>
      {erreur && <p role="alert" className="mt-2 text-xs text-red-700">{erreur}</p>}
      <p className="mt-2 text-xs text-gray-500">
        {isFr
          ? 'Les dates sont reprises dans les liens Booking.com et Expedia. Elles restent dans votre navigateur seulement.'
          : 'Your dates are passed on to the Booking.com and Expedia links. They stay in your browser only.'}
      </p>
    </form>
  )
}
