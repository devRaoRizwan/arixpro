# ArixPro

ArixPro is a custom software studio in Lahore, Pakistan. The site presents its engineering capabilities, three studio products, delivery process, and an email-first project enquiry form.

## Stack

- React 19 and TypeScript
- React Router 7
- Vite 8 with static prerendering through `vite-prerender-plugin`
- Hand-authored CSS in `src/index.css` (Space Grotesk, Inter, and JetBrains Mono)
- Lucide React for interface icons, plus the inline SVG pack in `icons/`
- Vercel Analytics

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/services` | Services and capabilities |
| `/work` | Selected products |
| `/work/jobharvester` | JobHarvester product detail |
| `/work/bomwatcher` | BOMWatcher product detail |
| `/work/sitescopia` | SiteScopia product detail |
| `/process` | Delivery process |
| `/about` | About ArixPro |
| `/contact` | Project brief |
| Unknown paths | 404 page |

These nine public routes and the 404 page are prerendered at build time.

## Project enquiry form

The Contact page submits the ordered project brief to Formspree using the `VITE_FORMSPREE_ID` environment variable. Configure that Formspree form to deliver notifications to `contact@arixpro.com`. The form only shows its success state after Formspree returns a successful response. If the ID is not configured, the page opens a prefilled email instead; a failed submission keeps the entered values and offers the direct email address.

The JobHarvester live listing count uses a same-origin `/api/jobharvester/jobs` route, proxied to the public API through the deployment rewrite configuration. The UI keeps its fallback count if the request fails.

## Commands

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

`npm run build` type-checks the project and creates the prerendered site in `dist/`.

## Folder layout

- `icons/tech/`, `icons/ui/`: supplied inline technology and interface SVGs
- `public/brand/`: ArixPro sign artwork and animation
- `public/images/projects/`: product cover images and marks
- `public/`: favicon set, social image, manifest, sitemap, robots, and hosting files
- `src/components/`: shared interface components
- `src/data/`: typed site, service, product, and FAQ content
- `src/hooks/`: shared React hooks, including page metadata
- `src/pages/`: route-level pages
- `src/prerender.tsx`: page rendering and metadata capture for static output
- `scripts/build.mjs`: production build post-processing
