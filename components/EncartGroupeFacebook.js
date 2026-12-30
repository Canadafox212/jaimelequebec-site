import { FB_GROUP, TEXTES_ARTICLE, TEXTES_CLUB } from '@/lib/groupeFacebook'

// Logo Facebook (réutilisé dans l'en-tête et le pied de page)
export function IconeFacebook({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/>
    </svg>
  )
}

// Encart sobre qui invite à rejoindre le groupe Facebook.
// variante « article » : fin d'article. variante « club » : page de confirmation du Club.
// Les clics sont mesurés dans Vercel Analytics (clic_interne, label groupe-facebook-…).
export default function EncartGroupeFacebook({ lang, variante = 'article' }) {
  const textes = variante === 'club' ? TEXTES_CLUB : TEXTES_ARTICLE
  const t = textes[lang] || textes.en
  return (
    <div className="not-prose rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center gap-5 text-left">
      <div className="w-12 h-12 rounded-full bg-[#1877F2] text-white flex items-center justify-center shrink-0">
        <IconeFacebook className="w-6 h-6" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-display text-lg font-bold text-quebec-navy leading-snug">{t.titre}</p>
        <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">{t.texte}</p>
      </div>
      <a
        href={FB_GROUP}
        target="_blank"
        rel="noopener noreferrer"
        data-clic-interne={`groupe-facebook-${variante}`}
        className="shrink-0 self-start sm:self-center rounded-full bg-[#1877F2] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#166FE5] hover:shadow-md"
      >
        {t.bouton}
      </a>
    </div>
  )
}
