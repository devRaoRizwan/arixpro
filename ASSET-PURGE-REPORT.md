# Asset Purge and Dunder Audit

Checkpoint: `5e0806b` (`checkpoint before cleanup`).

At checkpoint: 225 repository files (excluding `node_modules` and `.git`); production output was 7,340 KiB on disk. Final: 227 files (the two requested reports account for the difference); production output is 7,134.8 KiB.

## Asset inventory and disposition

Scanned all 57 files under `public/`; `src/assets/` contains no files. The source scan covered `src/`, `index.html`, the manifest, CSS, data, and JSON-LD. The built-output scan covered prerendered HTML and the emitted JS/CSS. A file was removed only if both scans had zero references.

**Result:** no eligible image, favicon, or media files. Total saved: **0 bytes (0 KB)**. The known-dead names `logo-app-icon.svg` and `*-ui.png` are absent from the inventory. No empty asset folders were created or removed.

| Asset(s) | Source reference proof | Built-output proof | Disposition |
|---|---|---|---|
| `public/_redirects` | No filename reference found | No filename reference found | Kept; deployment redirect configuration, not image/media |
| `public/android-chrome-192x192.png`, `public/android-chrome-512x512.png`, `public/maskable-512x512.png` | `public/site.webmanifest` icon entries | `dist/site.webmanifest` | Kept; protected install icon kit |
| `public/apple-touch-icon.png`, `public/favicon-16x16.png`, `public/favicon-32x32.png`, `public/favicon.ico`, `public/favicon.svg` | `index.html` icon links; `favicon.svg` also appears in JSON-LD | All prerendered route heads; `favicon.svg` also in the JSON-LD | Kept; protected favicon set |
| `public/googlea0a09183492da223.html` | No filename reference beyond its own verification content; verification token is in `index.html` | `dist/googlea0a09183492da223.html` | Kept; direct-path search verification file |
| `public/og-image.png` | `index.html`, `src/hooks/useSeo.ts`, `src/pages/WorkDetail.tsx`, `src/prerender.tsx`, JSON-LD | All prerendered route heads and emitted prerender code | Kept; protected social image |
| `public/robots.txt` | No filename reference found | Copied as `dist/robots.txt` | Kept; protected crawler directive |
| `public/sitemap.xml` | Referenced by `public/robots.txt` | Present in build output through the robots target | Kept; protected sitemap |
| `public/site.webmanifest` | Linked from `index.html` | All prerendered route heads; copied to `dist/site.webmanifest` | Kept; protected manifest |
| `public/brand/arixpro-sign.png` | `src/components/Logo.tsx`, `src/pages/Home.tsx` | Prerendered pages and emitted app bundle | Kept; in-use brand artwork |
| `public/brand/arixpro-sign-animation-hero.webm`, `public/brand/arixpro-sign-animation-hero.gif` | `src/pages/Home.tsx` video source and fallback | Home prerender and emitted app bundle | Kept; in-use hero animation and fallback |
| `public/images/projects/bomwatcher.webp`, `public/images/projects/jobharvester.webp`, `public/images/projects/sitescopia.webp` | `coverImage` values in `src/data/projects.ts` | Emitted app bundle; product image paths also occur in prerendered Home and Work pages | Kept; the three files byte-match their corresponding `public/work/*.webp` images, but the data fields are still references |
| `public/images/projects/bomwatcher-logo.svg`, `public/images/projects/jobharvester-logo.webp`, `public/images/projects/sitescopia-logo.svg` | `logo` values in `src/data/projects.ts` | Emitted app bundle | Kept; suspicious because current rendering does not read `project.logo`, but source and build references are non-zero |
| `public/work/bomwatcher.webp`, `public/work/bomwatcher-800.webp` | `ProjectArtifactImage` builds `/work/${project.slug}` and its `-800` srcset | `dist/index.html`, `dist/work/index.html` | Kept; index hero and responsive variant |
| `public/work/bomwatcher-light.webp`, `public/work/bomwatcher-light-800.webp` | `ProjectArtifactImage` builds the detail `-light` path and its `-800` srcset | `dist/work/bomwatcher/index.html` | Kept; product detail hero and responsive variant |
| `public/work/bomwatcher-1.webp`, `public/work/bomwatcher-1-800.webp`, `public/work/bomwatcher-2.webp`, `public/work/bomwatcher-2-800.webp`, `public/work/bomwatcher-3.webp`, `public/work/bomwatcher-3-800.webp` | `ProductScreenshot` builds numbered paths and `-800` srcsets | `dist/work/bomwatcher/index.html` | Kept; product detail screenshots and responsive variants |
| `public/work/jobharvester.webp`, `public/work/jobharvester-800.webp` | `ProjectArtifactImage` builds `/work/${project.slug}` and its `-800` srcset | `dist/index.html`, `dist/work/index.html` | Kept; index hero and responsive variant |
| `public/work/jobharvester-light.webp`, `public/work/jobharvester-light-800.webp` | `ProjectArtifactImage` builds the detail `-light` path and its `-800` srcset | `dist/work/jobharvester/index.html` | Kept; product detail hero and responsive variant |
| `public/work/jobharvester-1.webp`, `public/work/jobharvester-1-800.webp`, `public/work/jobharvester-2.webp`, `public/work/jobharvester-2-800.webp`, `public/work/jobharvester-3.webp`, `public/work/jobharvester-3-800.webp` | `ProductScreenshot` builds numbered paths and `-800` srcsets | `dist/work/jobharvester/index.html` | Kept; product detail screenshots and responsive variants |
| `public/work/sitescopia.webp`, `public/work/sitescopia-800.webp` | `ProjectArtifactImage` builds `/work/${project.slug}` and its `-800` srcset | `dist/index.html`, `dist/work/index.html` | Kept; index hero and responsive variant |
| `public/work/sitescopia-light.webp`, `public/work/sitescopia-light-800.webp` | `ProjectArtifactImage` builds the detail `-light` path and its `-800` srcset | `dist/work/sitescopia/index.html` | Kept; product detail hero and responsive variant |
| `public/work/sitescopia-1.webp`, `public/work/sitescopia-1-800.webp`, `public/work/sitescopia-2.webp`, `public/work/sitescopia-2-800.webp`, `public/work/sitescopia-3.webp`, `public/work/sitescopia-3-800.webp` | `ProductScreenshot` builds numbered paths and `-800` srcsets | `dist/work/sitescopia/index.html` | Kept; product detail screenshots and responsive variants |
| `public/work/jobbr.webp`, `public/work/jobbr-800.webp`, `public/work/jobbr-light.webp`, `public/work/jobbr-light-800.webp` | No source reference found | No built-page reference found | Kept; explicitly protected pending the Jobbr owner decision |

`ProjectArtifactImage` and `ProductScreenshot` use slug/number templates, so exact WebP basenames do not appear in source text; the rendered HTML contains each resolved `src` and `srcset` path. The Jobbr images are intentionally not rendered.

### Kept, but suspicious

- The three `public/images/projects/*` product images have the same SHA-256 values as the corresponding `public/work/{product}.webp` files. They are also named by `coverImage` fields in `src/data/projects.ts`; those fields are not read by the current rendering components. Kept because the source and emitted bundle still reference them.
- The three `public/images/projects/*-logo.*` files are named by `logo` fields in `src/data/projects.ts`, although the current product UI uses text tiles. Kept because the fields remain source/build references.
- `public/googlea0a09183492da223.html` is not linked from the app; it remains a direct-path search verification endpoint.
- `public/_redirects` has no app reference, but is a deployment convention/configuration file rather than image/media.

## Built-output crawl

- `npm run build` prerendered `/`, `/services`, `/work`, `/work/jobharvester`, `/work/bomwatcher`, `/work/sitescopia`, `/process`, `/about`, `/contact`, and `/404`.
- Checked **421** local `src`, `srcset`, `href`, and CSS `url()` targets from built HTML/CSS: **0 missing**.
- The manifest, icons, and all four protected Jobbr images remain present.
- Services prerender contains 24 inline `check.svg` icons, one per deliverable.

## Dunder class rename

Every class token below was changed in CSS and every source usage. The collision check against the checkpoint CSS found **0** pre-existing destination classes.

```text
capability-row__deliverables -> capability-row-deliverables
capability-row__detail -> capability-row-detail
capability-row__label -> capability-row-label
capability-row__link -> capability-row-link
capability-row__name -> capability-row-name
capability-row__stack -> capability-row-stack
footer__bottom -> footer-bottom
footer__brand -> footer-brand
footer__copy -> footer-copy
footer__inner -> footer-inner
footer__nav -> footer-nav
footer__nav-list -> footer-nav-list
footer__top -> footer-top
hero__actions -> hero-actions
hero__label -> hero-label
hero__route-line -> hero-route-line
hero__route-path -> hero-route-path
hero__sign-fallback -> hero-sign-fallback
hero__sign-static -> hero-sign-static
hero__sign-video -> hero-sign-video
hero__sign-wrap -> hero-sign-wrap
hero__sub -> hero-sub
logo__sign-img -> logo-sign-img
logo__wordmark -> logo-wordmark
navbar__cta -> navbar-cta
navbar__inner -> navbar-inner
navbar__nav -> navbar-nav
phase__desc -> phase-desc
phase__meta -> phase-meta
phase__receives -> phase-receives
phase__receives-label -> phase-receives-label
phase__step-header -> phase-step-header
phase__title -> phase-title
process-step__badge -> process-step-badge
process-step__label -> process-step-label
project-artifact-frame__image -> project-artifact-frame-image
project-artifact__copy -> project-artifact-copy
project-artifact__description -> project-artifact-description
project-artifact__identity -> project-artifact-identity
project-artifact__link -> project-artifact-link
project-artifact__link-wrap -> project-artifact-link-wrap
project-artifact__stack -> project-artifact-stack
project-artifact__title -> project-artifact-title
proof-item__label -> proof-item-label
proof-item__stat -> proof-item-stat
proof-strip__inner -> proof-strip-inner
stack-block__label -> stack-block-label
stack-row__category -> stack-row-category
stack-row__items -> stack-row-items
work-card-minimal__stack -> work-card-minimal-stack
work-detail__bullet-dot -> work-detail-bullet-dot
work-detail__bullet-list -> work-detail-bullet-list
work-detail__decision-card -> work-detail-decision-card
work-detail__decision-detail -> work-detail-decision-detail
work-detail__decision-title -> work-detail-decision-title
work-detail__decisions-grid -> work-detail-decisions-grid
work-detail__hero-frame -> work-detail-hero-frame
work-detail__pipeline-card -> work-detail-pipeline-card
work-detail__pipeline-detail -> work-detail-pipeline-detail
work-detail__pipeline-grid -> work-detail-pipeline-grid
work-detail__pipeline-step -> work-detail-pipeline-step
work-detail__pipeline-title -> work-detail-pipeline-title
work-detail__points-card -> work-detail-points-card
work-detail__screenshot-frame -> work-detail-screenshot-frame
work-detail__section -> work-detail-section
work-detail__spec-card -> work-detail-spec-card
work-detail__spec-label -> work-detail-spec-label
work-detail__spec-value -> work-detail-spec-value
work-detail__specs -> work-detail-specs
```

No filenames contained `__`. Searches of stylesheets and class attributes return zero dunder tokens. The remaining source-code occurrences (`__dirname` in Vite config and `__html` for React's inline SVG property) are not class names, filenames, or visible text.

Before/after 1440px full-page screenshots were captured for Home, Services, Work, About, and Contact. The CSS selector collision check and production build passed; the class rename changes names only, not styling rules.

The Home hero rotator was also checked at 1440px, 768px, and 390px: slot width and H1 height stayed constant as words changed. Reduced-motion mode kept only “break” visible, and the prerendered H1 contains the static sentence with “break”. Updated Home full-page screenshots were captured at 1440px and 390px.
