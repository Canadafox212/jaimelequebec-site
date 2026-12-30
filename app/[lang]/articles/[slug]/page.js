import Link from 'next/link'
import Image from 'next/image'
import { notFound, redirect } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { getAllArticles, getArticleBySlug, articleInLang, articleExists } from '@/lib/articles'
import { dicts, LANGS, getAlternates } from '@/lib/i18n'
import CadreDynamique from '@/components/CadreDynamique'
import { getElementsCadre } from '@/lib/cadreDynamique'
import EncartAssuranceVoyage from '@/components/EncartAssuranceVoyage'
import EncartPartenairesHiver from '@/components/EncartPartenairesHiver'
import EncartHebergementCarnaval from '@/components/EncartHebergementCarnaval'
import EncartSortiesMotoneige from '@/components/EncartSortiesMotoneige'
import EncadreVoyage from '@/components/EncadreVoyage'
import EncartGroupeFacebook from '@/components/EncartGroupeFacebook'
import { discovercarsUrl, expediaAutosUrl } from '@/lib/affiliates'
import { getAuto } from '@/lib/preparerVoyage'

// Repère placé dans le texte d'un article pour y insérer l'encart soNomad.
const REPERE_ENCART_SONOMAD = '<!-- encart-sonomad -->'
// Repère pour l'encart partenaires d'hiver (article « Le Québec en hiver »).
const REPERE_PARTENAIRES_HIVER = '<!-- partenaires-hiver -->'
// Repère pour l'encadré des deux loueurs d'auto (article « Conduire au Québec en hiver »).
const REPERE_LOCATION_AUTO = '<!-- location-auto -->'
// Repère pour l'encart hébergement du Carnaval (article « Carnaval de Québec : où dormir »).
const REPERE_HEBERGEMENT_CARNAVAL = '<!-- hebergement-carnaval -->'
// Repère pour l'encart sorties en motoneige (article « Motoneige au Québec : préparer sa première randonnée »).
const REPERE_SORTIES_MOTONEIGE = '<!-- sorties-motoneige -->'
// Découpe le texte à chaque repère ; chaque repère est gardé pour savoir quel encart insérer.
const DECOUPE_REPERES = new RegExp('(' + [REPERE_ENCART_SONOMAD, REPERE_PARTENAIRES_HIVER, REPERE_LOCATION_AUTO, REPERE_HEBERGEMENT_CARNAVAL, REPERE_SORTIES_MOTONEIGE].join('|') + ')')

// Titre de l'encadré location d'auto, par langue (les cartes elles-mêmes : FR pour fr, EN ailleurs, comme la page Auto et conduite).
const TITRES_LOCATION_AUTO = {
  fr: 'Louer une auto au Québec',
  en: 'Rent a car in Québec',
  es: 'Alquilar un coche en Quebec',
  de: 'Mietwagen in Québec',
  pt: 'Alugar um carro no Québec',
  ru: 'Аренда автомобиля в Квебеке',
  zh: '在魁北克租车',
  hi: 'क्यूबेक में कार किराए पर लें',
  it: "Noleggiare un'auto in Québec",
}

// Mêmes cartes que la page Auto et conduite, avec des emplacements propres à l'article.
function cartesLocationAuto(lang) {
  const t = getAuto(lang)
  return [
    {
      icone: 'auto', titre: t.carte.titre, texte: t.carte.texte,
      boutons: [
        { bouton: t.carte.boutonYul, href: discovercarsUrl('yul', lang), emplacement: 'article-conduite-hiver-discovercars-yul' },
        { bouton: t.carte.boutonYqb, href: discovercarsUrl('yqb', lang), emplacement: 'article-conduite-hiver-discovercars-yqb' },
      ],
    },
    {
      icone: 'auto', titre: t.carteExpedia.titre, texte: t.carteExpedia.texte,
      boutons: [
        { bouton: t.carteExpedia.boutonTout, href: expediaAutosUrl('Montréal', 'article-conduite-hiver-expedia'), emplacement: 'article-conduite-hiver-expedia', expedia: true },
      ],
    },
  ]
}

export async function generateStaticParams() {
  const articles = getAllArticles()
  return LANGS.flatMap((lang) =>
    articles.filter((a) => articleInLang(a, lang)).map((a) => ({ lang, slug: a.slug }))
  )
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params
  const article = getArticleBySlug(slug, lang)
  if (!article) return {}
  const content = article[lang] || article.en || article.fr
  const alternates = getAlternates(`/articles/${slug}`, lang)
  if (Array.isArray(article.langues)) {
    alternates.languages = Object.fromEntries(
      Object.entries(alternates.languages).filter(([l]) => l === 'x-default' || article.langues.includes(l))
    )
  }
  return {
    title: content.titre,
    description: content.resume,
    openGraph: article.photo ? { images: [{ url: article.photo }] } : undefined,
    alternates,
  }
}

function getYouTubeId(url) {
  if (!url) return null
  const m = url.match(/(?:v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/)
  return m ? m[1] : null
}

export default async function ArticlePage({ params }) {
  const { lang, slug } = await params
  const t = dicts[lang]
  if (!t) notFound()
  const article = getArticleBySlug(slug, lang)
  // Article caché, pas encore publié ou absent dans cette langue : retour à la liste des articles plutôt qu'une page 404.
  if (!article && articleExists(slug)) redirect(`/${lang}/articles`)
  if (!article) notFound()

  const content = article[lang] || article.en || article.fr
  const dateLocale = lang === 'fr' ? 'fr-CA' : lang === 'de' ? 'de-DE' : lang === 'es' ? 'es-ES' : lang === 'pt' ? 'pt-PT' : 'en-CA'
  const youtubeId = getYouTubeId(article.video)
  const bannerSrc = article.photo_bandeau || article.photo

  return (
    <>
      {/* Hero */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        {bannerSrc && (bannerSrc.startsWith('/') || bannerSrc.startsWith('http')) ? (
          <Image src={bannerSrc} alt={content.titre} fill className="object-cover" style={{ objectPosition: article.photo_position || 'top' }} priority sizes="100vw" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-quebec-blue to-quebec-navy" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 max-w-4xl mx-auto">
          {article.region && (
            <p className="text-xs font-bold text-blue-300 uppercase tracking-widest mb-2">{article.region}</p>
          )}
          <h1 className="font-display text-3xl md:text-5xl font-bold text-white leading-tight">{content.titre}</h1>
        </div>
      </div>

      {/* Retour */}
      <div className="max-w-4xl mx-auto px-4 pt-4">
        <Link href={`/${lang}/articles`} className="text-sm text-quebec-blue hover:underline">
          {t.articles.back}
        </Link>
      </div>

      {/* Corps */}
      <div className="max-w-7xl mx-auto px-4 py-8 lg:grid lg:grid-cols-[minmax(0,56rem)_17rem] lg:gap-10 lg:justify-center">
      <article className="min-w-0">
        <div className="flex items-center gap-3 text-sm text-gray-400 mb-8 pb-6 border-b border-gray-100">
          <span>{new Date(article.date).toLocaleDateString(dateLocale, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          {article.auteur && <><span>·</span><span>{article.auteur}</span></>}
        </div>

        <p className="text-xl text-gray-600 italic leading-relaxed border-l-4 border-quebec-red pl-5 mb-8">
          {content.resume}
        </p>

        {/* Vidéo YouTube */}
        {youtubeId && (
          <div className="mb-8 rounded-xl overflow-hidden aspect-video shadow-md">
            <iframe
              src={`https://www.youtube.com/embed/${youtubeId}`}
              title={content.titre}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        )}

        {content.corps.split(DECOUPE_REPERES).map((morceau, i, morceaux) => {
          if (morceau === REPERE_ENCART_SONOMAD || morceau === REPERE_PARTENAIRES_HIVER || morceau === REPERE_LOCATION_AUTO || morceau === REPERE_HEBERGEMENT_CARNAVAL || morceau === REPERE_SORTIES_MOTONEIGE) return null
          const repereAvant = i > 0 ? morceaux[i - 1] : null
          return (
          <div key={i}>
            {repereAvant === REPERE_ENCART_SONOMAD && (
              <div className="not-prose my-10 -mx-4 sm:mx-0 sm:rounded-2xl overflow-hidden">
                <EncartAssuranceVoyage lang={lang} emplacement={`encart-sonomad-article-${slug}`} />
              </div>
            )}
            {repereAvant === REPERE_HEBERGEMENT_CARNAVAL && (
              <div className="not-prose my-10 -mx-4 sm:mx-0 sm:rounded-2xl overflow-hidden">
                <EncartHebergementCarnaval lang={lang} />
              </div>
            )}
            {repereAvant === REPERE_SORTIES_MOTONEIGE && (
              <div className="not-prose my-10 -mx-4 sm:mx-0 sm:rounded-2xl overflow-hidden">
                <EncartSortiesMotoneige lang={lang} />
              </div>
            )}
            {repereAvant === REPERE_PARTENAIRES_HIVER && (
              <div className="not-prose my-10 -mx-4 sm:mx-0 sm:rounded-2xl overflow-hidden">
                <EncartPartenairesHiver />
              </div>
            )}
            {repereAvant === REPERE_LOCATION_AUTO && (
              <div className="not-prose my-10">
                <EncadreVoyage titre={TITRES_LOCATION_AUTO[lang] || TITRES_LOCATION_AUTO.en} cartes={cartesLocationAuto(lang)} lang={lang} />
              </div>
            )}
            <div className="prose prose-lg prose-headings:font-display prose-headings:text-gray-900 prose-a:text-quebec-blue prose-img:rounded-xl prose-img:shadow-md prose-table:text-sm max-w-none">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                img({ src, alt }) {
                  if (!src) return null
                  return (
                    <span className="block my-6">
                      <img src={src} alt={alt || ''} className="rounded-xl shadow-md w-full object-cover" />
                    </span>
                  )
                },
                // Liens vers d'autres sites : nouvel onglet. Les liens internes (/fr/...) ne changent pas.
                a({ href, children }) {
                  const externe = /^https?:\/\//i.test(href || '') && !/^https?:\/\/(www\.)?jaimelequebec\.(com|org)/i.test(href)
                  return externe
                    ? <a href={href} target="_blank" rel="noopener">{children}</a>
                    : <a href={href}>{children}</a>
                },
                // Un élément de liste qui commence par un mot en gras reçoit un peu plus d'air au-dessus et en dessous.
                li({ node, children, ...props }) {
                  const premier = node?.children?.find((c) => !(c.type === 'text' && !c.value.trim()))
                  const commenceEnGras =
                    premier?.type === 'element' &&
                    (premier.tagName === 'strong' ||
                      (premier.tagName === 'p' && premier.children?.[0]?.tagName === 'strong'))
                  return (
                    <li {...props} style={commenceEnGras ? { marginTop: '0.9em', marginBottom: '0.9em' } : undefined}>
                      {children}
                    </li>
                  )
                },
              }}
            >
              {morceau}
            </ReactMarkdown>
            </div>
          </div>
          )
        })}

        {/* Groupe Facebook : inviter le lecteur à poser ses questions */}
        <div className="mt-12">
          <EncartGroupeFacebook lang={lang} variante="article" />
        </div>

        <div className="mt-12 pt-8 border-t border-gray-100 flex items-center justify-between">
          <Link href={`/${lang}/articles`} className="text-sm font-bold text-quebec-blue hover:underline">
            {t.articles.all}
          </Link>
          {article.region && (
            <Link href={`/${lang}/activites`} className="text-sm font-bold text-white bg-quebec-blue hover:bg-blue-800 px-4 py-2 rounded-lg transition-colors">
              {t.articles.explore_region} {article.region} →
            </Link>
          )}
        </div>
      </article>
      <div className="mt-10 lg:mt-0"><div className="lg:sticky lg:top-24"><CadreDynamique page="articles" lang={lang} elements={getElementsCadre(lang)} /></div></div>
      </div>
    </>
  )
}
