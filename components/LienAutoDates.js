'use client'
import { useSyncExternalStore } from 'react'
import { lireDatesBrut, abonnerDates, aujourdhui, datesAuto, avecDatesAuto } from '@/lib/hebergementsDates'

// Lien « Location d'auto » vers Expedia : ajoute les dates de prise en charge et de remise.
// Rendu serveur : lien sans dates (Expedia propose alors ses propres dates).
const lire = () => `${lireDatesBrut()}|${aujourdhui()}`
export default function LienAutoDates({ href, children, ...rest }) {
  const snap = useSyncExternalStore(abonnerDates, lire, () => '')
  const lien = snap ? avecDatesAuto(href, datesAuto(snap.split('|')[0])) : href
  return <a href={lien} {...rest}>{children}</a>
}
