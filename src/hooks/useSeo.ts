import { useEffect } from 'react';

export interface SeoProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogImageAlt?: string;
  robots?: string;
}

export const DEFAULT_OG_IMAGE = 'https://arixpro.com/og-image.png';
export const DEFAULT_OG_IMAGE_ALT = 'ArixPro custom software development studio in Lahore, Pakistan';

let capturedSeo: SeoProps | null = null;

export function getCapturedSeo(): SeoProps | null {
  return capturedSeo;
}

export function resetCapturedSeo(): void {
  capturedSeo = null;
}

export function useSeo({ title, description, canonical, ogImage, ogImageAlt, robots }: SeoProps) {
  // Capture synchronously during render so prerenderer can read it
  // oxlint-disable-next-line react/globals
  capturedSeo = { title, description, canonical, ogImage, ogImageAlt, robots };

  useEffect(() => {
    document.title = title;

    const setMeta = (name: string, content: string, attr = 'name') => {
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const image = ogImage || DEFAULT_OG_IMAGE;
    const imageAlt = ogImageAlt || DEFAULT_OG_IMAGE_ALT;

    setMeta('description', description);
    setMeta('robots', robots || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    setMeta('og:title', title, 'property');
    setMeta('og:description', description, 'property');
    setMeta('og:type', 'website', 'property');
    setMeta('og:site_name', 'ArixPro', 'property');
    setMeta('og:locale', 'en_US', 'property');
    setMeta('og:image', image, 'property');
    setMeta('og:image:type', 'image/png', 'property');
    setMeta('og:image:width', '1200', 'property');
    setMeta('og:image:height', '630', 'property');
    setMeta('og:image:alt', imageAlt, 'property');
    setMeta('twitter:card', 'summary_large_image');
    if (canonical) setMeta('twitter:url', canonical);
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);
    setMeta('twitter:image', image);
    setMeta('twitter:image:alt', imageAlt);

    if (canonical) {
      setMeta('og:url', canonical, 'property');
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', canonical);
    }
  }, [title, description, canonical, ogImage, ogImageAlt, robots]);
}
