import './globals.css'
import 'flag-icons/css/flag-icons.min.css'
import { SITE_URL } from '@/lib/site'

export const metadata = {
  title: { default: "J'aime le Québec", template: "%s — J'aime le Québec" },
  description: "Votre guide touristique du Québec — 200 sites incontournables, parcs nationaux, villes historiques et nature sauvage.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    siteName: "J'aime le Québec",
    type: 'website',
    images: [{ url: '/images/logo.png', width: 320, height: 96, alt: "J'aime le Québec" }],
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true },
}

// Les balises <html> et <body> sont posées par components/RootDocument, avec la langue de la page
// (app/[lang]/layout.js, app/admin/layout.js, app/not-found.js).
export default function RootLayout({ children }) {
  return children
}
