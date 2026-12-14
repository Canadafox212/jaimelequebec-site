'use client'
import { useEffect } from 'react'
import { track } from '@vercel/analytics'

// Envoie l'événement clic_affilie pour tout lien rel="sponsored" cliqué.
// partner = hôte du lien ; label = data-emplacement, sinon sid CJ, sinon campaign Viator.
export default function AffiliateTracker() {
  useEffect(() => {
    function onClick(e) {
      // Lien interne simple (ex. cadre « À découvrir ») : mesure seulement
      const simple = e.target.closest?.('a[data-clic-interne]')
      if (simple) { try { track('clic_interne', { label: simple.dataset.clicInterne, ...(simple.dataset.annonce ? { annonce: simple.dataset.annonce } : {}) }) } catch {} return }
      // Lien interne (non affilié) : mesure + défilement doux vers l'ancre
      const interne = e.target.closest?.('a[data-ancre-interne]')
      if (interne) {
        try { track('clic_interne', { label: interne.dataset.ancreInterne }) } catch {}
        const cible = document.querySelector(interne.getAttribute('href'))
        if (cible) { e.preventDefault(); cible.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
        return
      }
      const a = e.target.closest?.('a[rel~="sponsored"]')
      if (!a) return
      try {
        const u = new URL(a.href)
        const inner = u.searchParams.get('url')
        const host = inner ? new URL(inner).hostname : u.hostname
        track('clic_affilie', { partner: host.replace(/^www\./, ''), label: a.dataset.emplacement || u.searchParams.get('sid') || u.searchParams.get('campaign') || '', ...(a.dataset.annonce ? { annonce: a.dataset.annonce } : {}) })
      } catch {}
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
  return null
}
