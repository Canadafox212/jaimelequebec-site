import { getElementsCadreFusionnes } from '@/lib/cadreDynamique'

// Éléments du cadre « À découvrir » (code + feuille Google). Relu au plus toutes les 10 minutes.
export const revalidate = 600
export const dynamic = 'force-static'

export async function GET() {
  try {
    return Response.json(await getElementsCadreFusionnes())
  } catch {
    return Response.json({ feuille: false, elements: {} })
  }
}
