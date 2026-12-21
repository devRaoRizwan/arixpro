import { renderToString } from 'react-dom/server'
import App from './App'
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  getCapturedSeo,
  resetCapturedSeo,
} from './hooks/useSeo'

export async function prerender({ url }: { url: string }) {
  resetCapturedSeo()
  const html = renderToString(<App url={url} />)

  const seo = getCapturedSeo()
  const title = seo?.title || 'ArixPro | Custom Software Built in Lahore'
  const description =
    seo?.description ||
    'ArixPro is a Lahore software studio building web platforms, mobile apps, APIs and data systems for businesses worldwide. Scope first, then one fixed quote.'
  const canonical = seo?.canonical || `https://arixpro.com${url === '/' ? '' : url}`
  const image = seo?.ogImage || DEFAULT_OG_IMAGE
  const imageAlt = seo?.ogImageAlt || DEFAULT_OG_IMAGE_ALT
  const robots = seo?.robots || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  const pageStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: title,
    description,
    isPartOf: { '@id': 'https://arixpro.com/#website' },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: image,
      contentUrl: image,
      caption: imageAlt,
      width: 1200,
      height: 630,
    },
  }
  const elements = new Set<Record<string, unknown>>([
    { type: 'meta', props: { name: 'description', content: description } },
    { type: 'meta', props: { name: 'robots', content: robots } },
    { type: 'meta', props: { property: 'og:title', content: title } },
    { type: 'meta', props: { property: 'og:description', content: description } },
    { type: 'meta', props: { property: 'og:url', content: canonical } },
    { type: 'meta', props: { property: 'og:image', content: image } },
    { type: 'meta', props: { property: 'og:image:type', content: 'image/png' } },
    { type: 'meta', props: { property: 'og:image:width', content: '1200' } },
    { type: 'meta', props: { property: 'og:image:height', content: '630' } },
    { type: 'meta', props: { property: 'og:image:alt', content: imageAlt } },
    { type: 'meta', props: { name: 'twitter:url', content: canonical } },
    { type: 'meta', props: { name: 'twitter:title', content: title } },
    { type: 'meta', props: { name: 'twitter:description', content: description } },
    { type: 'meta', props: { name: 'twitter:card', content: 'summary_large_image' } },
    { type: 'meta', props: { name: 'twitter:image', content: image } },
    { type: 'meta', props: { name: 'twitter:image:alt', content: imageAlt } },
    { type: 'link', props: { rel: 'canonical', href: canonical } },
    {
      type: 'script',
      props: {
        type: 'application/ld+json',
        children: JSON.stringify(pageStructuredData),
      },
    },
  ])

  return {
    html,
    head: {
      lang: 'en',
      title,
      elements,
    },
  }
}
