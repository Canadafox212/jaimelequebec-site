'use client'
import { useSyncExternalStore } from 'react'
import { lireDatesBrut, abonnerDates, analyserDates, avecDates } from '@/lib/hebergementsDates'

// Lien partenaire (Booking ou Expedia) qui ajoute les dates choisies par le visiteur, s'il y en a.
// Sans dates : le lien reste exactement celui reçu (rendu serveur identique).
export default function LienDates({ href, famille = 'booking', children, ...rest }) {
  const brut = useSyncExternalStore(abonnerDates, lireDatesBrut, () => '')
  const dates = analyserDates(brut)
  return <a href={dates ? avecDates(href, famille, dates) : href} {...rest}>{children}</a>
}
