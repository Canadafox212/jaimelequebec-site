import { Inter, Playfair_Display } from 'next/font/google'
import PWARegister from '@/components/PWARegister'
import AffiliateTracker from '@/components/AffiliateTracker'
import { Analytics } from '@vercel/analytics/next'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

// Balises <html> et <body> communes. La langue est passée par la mise en page appelante :
// pas de headers() ni de cookies() ici, les pages doivent rester pré-générées.
export default function RootDocument({ lang, children }) {
  return (
    <html lang={lang} className={`${inter.variable} ${playfair.variable}`}>
      <head>
        {/* Empêche Chrome d'auto-traduire — le site gère lui-même FR/EN */}
        <meta name="google" content="notranslate" />
        {/* PWA — meta-tags installation */}
        <meta name="theme-color" content="#003087" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="J'aime le Québec" />
        <meta name="mobile-web-app-capable" content="yes" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        {/* Capture beforeinstallprompt before React hydrates */}
        <script dangerouslySetInnerHTML={{ __html:
          'window.__bip=null;window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.__bip=e;});'
        }} />
        <script dangerouslySetInnerHTML={{ __html:
          `(function(){var s=document.createElement('script');s.async=1;s.src='https://emrldtp.cc/NTUxMDAz.js?t=551003';document.head.appendChild(s);})();`
        }} />
      </head>
      <body className="bg-slate-50 min-h-screen flex flex-col font-sans">
        {children}
        <PWARegister />
        <AffiliateTracker />
        <Analytics />
      </body>
    </html>
  )
}
