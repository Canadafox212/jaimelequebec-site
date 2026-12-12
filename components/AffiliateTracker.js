'use client'
import { useEffect } from 'react'
import { track } from '@vercel/analytics'

// Envoie l'événement clic_affilie pour tout lien rel="sponsored" cliqué.
// partner = hôte du lien ; label = data-emplacement, sinon sid CJ, sinon campaign Viator.
export default function AffiliateTracker() {
  useEffect(() => {
    function onClick(e) {
      const a = e.target.closest?.('a[rel~="sponsored"]')
      if (!a) return
      try {
        const u = new URL(a.href)
        const inner = u.searchParams.get('url')
        const host = inner ? new URL(inner).hostname : u.hostname
        track('clic_affilie', { partner: host.replace(/^www\./, ''), label: a.dataset.emplacement || u.searchParams.get('sid') || u.searchParams.get('campaign') || '' })
      } catch {}
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
  return null
}
