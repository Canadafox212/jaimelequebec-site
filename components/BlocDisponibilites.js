'use client'
import { useEffect, useRef, useState } from 'react'
import LienDates from '@/components/LienDates'
import { aujourdhui, lendemain, validerDates, analyserDates, lireDatesBrut, enregistrerDates } from '@/lib/hebergementsDates'

// Petit bloc « Disponibilités à <ville> » : dates, puis boutons Booking.com et Expedia.
// Les dates sont gardées dans le navigateur (localStorage) et reprises par les autres blocs
// et par les boutons « Voir les disponibilités » des hôtels vérifiés. Sans dates, les boutons marchent quand même.
export default function BlocDisponibilites({ ville, lang, hrefBooking, hrefExpedia }) {
  const isFr = lang === 'fr'
  const [arrivee, setArrivee] = useState('')
  const [depart, setDepart] = useState('')
  const [adultes, setAdultes] = useState(2)
  const [erreur, setErreur] = useState('')
  const [min, setMin] = useState('')
  const soi = useRef(false)   // vrai pendant qu'on enregistre depuis ce bloc (ne pas se relire soi-même)

  // Au chargement : dates déjà choisies (dans ce bloc ou un autre) ; les changements des autres blocs sont suivis
  useEffect(() => {
    setMin(aujourdhui())
    const lire = () => {
      if (soi.current) return
      const d = analyserDates(lireDatesBrut())
      if (d) { setArrivee(d.arrivee); setDepart(d.depart); setAdultes(d.adultes); setErreur('') }
      else if (!lireDatesBrut()) { setArrivee(''); setDepart(''); setAdultes(2); setErreur('') }
    }
    lire()
    window.addEventListener('jlq-dates-hebergement', lire)
    return () => window.removeEventListener('jlq-dates-hebergement', lire)
  }, [])

  const enreg = (d) => { soi.current = true; enregistrerDates(d); soi.current = false }

  // Dates invalides ou incomplètes : rien n'est enregistré, les boutons restent sans dates.
  function appliquer(a, d, n) {
    if (!a || !d) { setErreur(''); enreg(null); return }
    if (a < aujourdhui()) { setErreur(isFr ? "La date d'arrivée est déjà passée." : 'The arrival date is in the past.'); enreg(null); return }
    if (d <= a) { setErreur(isFr ? "La date de départ doit être après l'arrivée." : 'The departure must be after the arrival.'); enreg(null); return }
    const ok = validerDates({ arrivee: a, depart: d, adultes: n })
    if (!ok) { setErreur(isFr ? 'Dates invalides.' : 'Invalid dates.'); enreg(null); return }
    setErreur(''); enreg(ok)
  }
  const onArrivee = (v) => {
    setArrivee(v)
    // Départ vide ou pas après l'arrivée : on le règle au lendemain de l'arrivée (le visiteur peut le changer)
    const dep = v && (!depart || depart <= v) ? lendemain(v) : depart
    if (dep !== depart) setDepart(dep)
    appliquer(v, dep, adultes)
  }
  const onDepart = (v) => { setDepart(v); appliquer(arrivee, v, adultes) }
  const onAdultes = (v) => { const n = Math.min(12, Math.max(1, Number(v) || 1)); setAdultes(n); appliquer(arrivee, depart, n) }
  const effacer = () => { setArrivee(''); setDepart(''); setAdultes(2); setErreur(''); enreg(null) }

  const id = `disp-${ville.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
  const champ = 'rounded-md border border-gray-300 bg-white px-2 py-1 text-xs text-gray-800 focus:border-quebec-blue focus:outline-none'
  const lib = 'block text-[11px] text-gray-500 mb-0.5'
  const bouton = 'inline-flex items-center justify-center text-xs font-bold px-3 py-1.5 rounded-full transition-colors'

  return (
    <form onSubmit={(e) => e.preventDefault()} className="mb-5 rounded-xl bg-gray-50 px-3 py-2.5" aria-label={isFr ? `Disponibilités à ${ville}` : `Availability in ${ville}`}>
      <p className="text-xs font-semibold text-gray-600 mb-2">{isFr ? `Disponibilités à ${ville}` : `Availability in ${ville}`}</p>
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <label htmlFor={`${id}-a`} className={lib}>{isFr ? 'Arrivée' : 'Check-in'}</label>
          <input id={`${id}-a`} type="date" className={champ} value={arrivee} min={min || undefined} onChange={(e) => onArrivee(e.target.value)} />
        </div>
        <div>
          <label htmlFor={`${id}-d`} className={lib}>{isFr ? 'Départ' : 'Check-out'}</label>
          <input id={`${id}-d`} type="date" className={champ} value={depart} min={arrivee ? lendemain(arrivee) : (min || undefined)} onChange={(e) => onDepart(e.target.value)} />
        </div>
        <div>
          <label htmlFor={`${id}-n`} className={lib}>{isFr ? 'Adultes' : 'Adults'}</label>
          <input id={`${id}-n`} type="number" min={1} max={12} className={`${champ} w-16`} value={adultes} onChange={(e) => onAdultes(e.target.value)} />
        </div>
        {(arrivee || depart) && (
          <button type="button" onClick={effacer} className="text-[11px] text-gray-500 hover:underline pb-1.5">
            {isFr ? 'Effacer' : 'Clear'}
          </button>
        )}
        <div className="flex flex-wrap gap-2">
          <LienDates famille="booking" href={hrefBooking} target="_blank" rel="sponsored nofollow noopener"
            className={`${bouton} bg-[#003580] hover:bg-[#002a66] text-white`}>
            {isFr ? 'Voir sur Booking.com' : 'View on Booking.com'}
          </LienDates>
          <LienDates famille="expedia" href={hrefExpedia} target="_blank" rel="sponsored nofollow noopener"
            className={`${bouton} border border-gray-400 text-gray-700 hover:bg-gray-100`}>
            {isFr ? 'Voir sur Expedia' : 'View on Expedia'}
          </LienDates>
        </div>
      </div>
      {erreur
        ? <p role="alert" className="mt-2 text-xs text-red-700">{erreur}</p>
        : (arrivee && !depart && (
            <p role="alert" className="mt-2 text-xs text-red-700">{isFr ? 'Choisissez aussi votre date de départ' : 'Please also choose your check-out date'}</p>
          )) || (!arrivee && depart && (
            <p role="alert" className="mt-2 text-xs text-red-700">{isFr ? "Choisissez aussi votre date d'arrivée" : 'Please also choose your check-in date'}</p>
          ))}
    </form>
  )
}
