import { renderToString } from 'react-dom/server'
import App from './App'
import { getCapturedSeo, resetCapturedSeo } from './hooks/useSeo'

export async function prerender({ url }: { url: string }) {
  resetCapturedSeo()
  const html = renderToString(<App url={url} />)

  const seo = getCapturedSeo()
  const title = seo?.title || 'ArixPro | Custom Software Built in Lahore'
  const description =
    seo?.description ||
    'ArixPro is a Lahore software studio building web platforms, mobile apps, APIs and data systems for businesses worldwide. Scope first, then one fixed quote.'
  const canonical = seo?.canonical || `https://arixpro.com${url === '/' ? '' : url}`
  const elements = new Set<Record<string, unknown>>([
    { type: 'meta', props: { name: 'description', content: description } },
    { type: 'meta', props: { property: 'og:title', content: title } },
    { type: 'meta', props: { property: 'og:description', content: description } },
    { type: 'meta', props: { property: 'og:url', content: canonical } },
    { type: 'meta', props: { name: 'twitter:url', content: canonical } },
    { type: 'meta', props: { name: 'twitter:title', content: title } },
    { type: 'meta', props: { name: 'twitter:description', content: description } },
    { type: 'link', props: { rel: 'canonical', href: canonical } },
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
