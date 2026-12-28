'use client'
import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import LienAutoDates from '@/components/LienAutoDates'

// Bouton « Location d'auto » de l'annuaire /sites : la page est statique et le filtre ?region= est lu
// dans le navigateur. Région choisie : même lien que la page de la région (Expedia hors Montréal et Québec,
// dates ajoutées par LienAutoDates). Sans région, ou région sans lien : lien par défaut (DiscoverCars Montréal).
// parRegion : { [numéro de région]: { href, expedia } }, calculé côté serveur (lib/affiliates.js, locationAutoRegion).
function Lien({ defaut, parRegion, region, ...rest }) {
  const choix = (region && parRegion?.[region]) || defaut
  const Balise = choix.expedia ? LienAutoDates : 'a'
  return <Balise href={choix.href} {...rest} />
}

function AvecRegion(props) {
  const sp = useSearchParams()
  return <Lien {...props} region={sp.get('region')} />
}

export default function LienAutoParRegion(props) {
  return (
    <Suspense fallback={<Lien {...props} region={null} />}>
      <AvecRegion {...props} />
    </Suspense>
  )
}
