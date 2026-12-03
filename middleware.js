import { NextResponse } from 'next/server'
import etabSlugs from './data/etab-slugs.json'

const LOCALES = ['fr', 'en', 'es', 'de', 'pt', 'ru', 'zh', 'hi', 'it']
const DEFAULT_LOCALE = 'fr'

export function middleware(request) {
  const { pathname, searchParams } = request.nextUrl

  // 301 : ancien format /[lang]/etab?nom=… → /[lang]/etab/[slug] (table pré-calculée, test immédiat)
  if (pathname.length <= 8 && pathname.endsWith('/etab')) {
    const nom = searchParams.get('nom')
    const slug = nom && etabSlugs[nom]
    if (slug) return NextResponse.redirect(new URL(`${pathname}/${slug}`, request.url), 301)
  }

  const hasLocale = LOCALES.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  )

  if (!hasLocale) {
    return NextResponse.redirect(
      new URL(`/${DEFAULT_LOCALE}${pathname}`, request.url)
    )
  }
}

export const config = {
  matcher: ['/((?!_next|api|favicon\\.ico|favicon\\.png|icons|images|maps|admin|qr|go|sw\\.js|manifest.*\\.json|apple-touch-icon|sitemap\\.xml|robots\\.txt).*)'],
}
