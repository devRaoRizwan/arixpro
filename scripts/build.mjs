// scripts/build.mjs
// Runs the Vite production build and exits cleanly.
// Wrapping in a script ensures process.exit(0) so the build never hangs.
import { build } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

await build();

const p404Dir = path.resolve('dist/404/index.html');
const p404Root = path.resolve('dist/404.html');
if (fs.existsSync(p404Dir)) {
  const html = fs.readFileSync(p404Dir, 'utf8');
  const robotsTag = /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i;
  if (!robotsTag.test(html)) {
    throw new Error('The prerendered 404 page is missing its robots meta tag.');
  }
  const noIndexHtml = html.replace(robotsTag, '<meta name="robots" content="noindex, nofollow" >');
  fs.writeFileSync(p404Dir, noIndexHtml);
  fs.writeFileSync(p404Root, noIndexHtml);
}

const sitemapPath = path.resolve('dist/sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
  throw new Error('The production sitemap is missing from dist/.');
}
const sitemap = fs.readFileSync(sitemapPath, 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (sitemapUrls.length === 0 || new Set(sitemapUrls).size !== sitemapUrls.length) {
  throw new Error('The sitemap must contain unique, canonical page URLs.');
}
for (const url of sitemapUrls) {
  const parsedUrl = new URL(url);
  if (parsedUrl.origin !== 'https://arixpro.com' || parsedUrl.search || parsedUrl.hash || parsedUrl.pathname === '/404') {
    throw new Error(`The sitemap contains a non-canonical or non-indexable URL: ${url}`);
  }
  const pagePath = parsedUrl.pathname === '/'
    ? path.resolve('dist/index.html')
    : path.resolve(`dist${parsedUrl.pathname}/index.html`);
  if (!fs.existsSync(pagePath)) {
    throw new Error(`The sitemap URL has no prerendered page: ${url}`);
  }
}

process.exit(0);
