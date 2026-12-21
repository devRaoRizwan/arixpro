import {
  ArrowRight,
  BadgeCheck,
  Bell,
  BookOpen,
  Bot,
  Bug,
  CalendarDays,
  Check,
  ChevronRight,
  Database,
  FileText,
  Globe,
  LayoutDashboard,
  MapPin,
  Network,
  PackageCheck,
  Receipt,
  Search,
  ShieldCheck,
  Sparkles,
  Smartphone,
  ShoppingBag,
  ShoppingCart,
  SlidersHorizontal,
  Tags,
  Terminal,
  Workflow,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import type { PortfolioProject, Project } from '../data/projects';

const capabilityIcons: Record<PortfolioProject['capabilities'][number], LucideIcon> = {
  'Web platform': Globe,
  Automation: Bot,
  'Mobile app': Smartphone,
  'Data pipeline': Workflow,
  'Developer tool': Terminal,
  'Website analysis': Search,
  'AI platform': Sparkles,
  'E-commerce': ShoppingBag,
};

function readableCopy(value: string): string {
  return value.replace(/_/g, ' ');
}

function uniqueCopy(values: string[]): string[] {
  return [...new Set(values.map((value) => readableCopy(value).trim()).filter(Boolean))];
}

const technologyIconPaths: Record<string, string> = {
  aws: new URL('../../icons/tech/amazonwebservices.svg', import.meta.url).href,
  celery: new URL('../../icons/tech/celery.svg', import.meta.url).href,
  django: new URL('../../icons/tech/django.svg', import.meta.url).href,
  'django rest framework': new URL('../../icons/tech/django.svg', import.meta.url).href,
  docker: new URL('../../icons/tech/docker.svg', import.meta.url).href,
  fastapi: new URL('../../icons/tech/fastapi.svg', import.meta.url).href,
  flask: new URL('../../icons/tech/flask.svg', import.meta.url).href,
  'github actions': new URL('../../icons/tech/github-actions.svg', import.meta.url).href,
  mongodb: new URL('../../icons/tech/mongodb.svg', import.meta.url).href,
  postgresql: new URL('../../icons/tech/postgresql.svg', import.meta.url).href,
  python: new URL('../../icons/tech/python.svg', import.meta.url).href,
  rabbitmq: new URL('../../icons/tech/rabbitmq.svg', import.meta.url).href,
  'react native': new URL('../../icons/tech/react-native.svg', import.meta.url).href,
  react: new URL('../../icons/tech/react.svg', import.meta.url).href,
  redis: new URL('../../icons/tech/redis.svg', import.meta.url).href,
  selenium: new URL('../../icons/tech/selenium.svg', import.meta.url).href,
  stripe: new URL('../../icons/tech/stripe.svg', import.meta.url).href,
  'tailwind css': new URL('../../icons/tech/tailwind-css.svg', import.meta.url).href,
  typescript: new URL('../../icons/tech/typescript.svg', import.meta.url).href,
  vite: new URL('../../icons/tech/vite.svg', import.meta.url).href,
  whatsapp: new URL('../../icons/tech/whatsapp.svg', import.meta.url).href,
};

function technologyIconFor(technology: string): string | undefined {
  const key = technology.toLowerCase().replace(/\s+\d+(?:\.\d+)*$/, '');
  return technologyIconPaths[key];
}

function featureIconFor(title: string, detail: string): LucideIcon {
  const text = `${title} ${detail}`.toLowerCase();
  if (/appointment|slot|calendar/.test(text)) return CalendarDays;
  if (/reminder|queue/.test(text)) return Bell;
  if (/production/.test(text)) return PackageCheck;
  if (/delivery|position|tracking|track/.test(text)) return MapPin;
  if (/table|order|bill|menu/.test(text)) return ShoppingCart;
  if (/checkout|shop|cart/.test(text)) return ShoppingBag;
  if (/collect|clean|match|listing|dedup|source/.test(text)) return Database;
  if (/certificate|verify/.test(text)) return BadgeCheck;
  if (/learning|lesson|quiz|onboarding|guide/.test(text)) return BookOpen;
  if (/invoice|send|quote|price/.test(text)) return FileText;
  if (/payment|due|balance/.test(text)) return Wallet;
  if (/receipt/.test(text)) return Receipt;
  if (/architecture|graph|module|dependency/.test(text)) return Network;
  if (/smell|bug/.test(text)) return Bug;
  if (/bot/.test(text)) return Bot;
  if (/protect|security|hmac|ssrf|verify|signature/.test(text)) return ShieldCheck;
  if (/catalog/.test(text)) return Tags;
  if (/config|custom|design/.test(text)) return SlidersHorizontal;
  if (/diagnostic|detect|audit|search|evidence|report|analysis/.test(text)) return Search;
  if (/webhook|workflow|crawler|ingest|pipeline|execute|scan|api/.test(text)) return Workflow;
  if (/dashboard|board/.test(text)) return LayoutDashboard;
  return Sparkles;
}

export function ProjectSlideshow({
  name,
  slides,
}: {
  name: string;
  slides: [string, string, string];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    slides.forEach((slide) => {
      const image = new Image();
      image.src = slide;
    });
  }, [slides]);

  useEffect(() => {
    if (hovered || focused || reducedMotion) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 3500);

    return () => window.clearInterval(interval);
  }, [slides, hovered, focused, reducedMotion]);

  return (
    <div
      className="project-slideshow editorial-slideshow editorial-project-screenshots"
      role="region"
      aria-label={`${name} screenshots`}
      tabIndex={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setFocused(false);
        }
      }}
      onTouchStart={() => setHovered(true)}
      onTouchEnd={() => setHovered(false)}
      onTouchCancel={() => setHovered(false)}
    >
      <div className="project-slideshow-frame">
        {slides.map((slide, index) => (
          <img
            key={slide}
            src={slide}
            alt={`${name} screen ${index + 1}`}
            width={1600}
            height={900}
            loading={index === 0 ? 'eager' : 'eager'}
            fetchPriority={index === 0 ? 'high' : 'auto'}
            decoding="async"
            className={index === activeIndex ? 'project-slideshow-slide is-active' : 'project-slideshow-slide'}
            aria-hidden={index !== activeIndex}
          />
        ))}
      </div>
    </div>
  );
}

export interface ProjectDetailFeature {
  title: string;
  detail: string;
  points: string[];
}

export interface ProjectDetailStep {
  title: string;
  detail: string;
}

export interface ProjectDetailHighlight {
  icon: string;
  label: string;
  value: string;
}

export function ProjectDetailTemplate({
  name,
  slug,
  description,
  capabilities,
  accent,
  slides,
  descriptionParagraphs,
  problemParagraphs,
  problemPoints,
  solutionParagraphs,
  features,
  steps,
  stack,
  nextProject,
}: {
  name: string;
  slug: string;
  description: string;
  capabilities: PortfolioProject['capabilities'];
  accent: string;
  slides: [string, string, string];
  highlights?: [ProjectDetailHighlight, ProjectDetailHighlight];
  descriptionParagraphs: string[];
  problemParagraphs: string[];
  problemPoints: string[];
  solutionParagraphs: string[];
  features: ProjectDetailFeature[];
  steps: ProjectDetailStep[];
  stack: string[];
  nextProject: PortfolioProject;
}) {
  const overview = uniqueCopy(descriptionParagraphs)
    .filter((paragraph) => paragraph !== readableCopy(description).trim())
    .slice(0, 2);
  const problemCopy = uniqueCopy([...problemParagraphs, ...problemPoints])
    .filter((paragraph) => !overview.includes(paragraph));
  const solutionCopy = uniqueCopy(solutionParagraphs)
    .filter((paragraph) => !overview.includes(paragraph) && !problemCopy.includes(paragraph));

  return (
    <main className="editorial-project-detail" style={{ '--project-accent': accent } as CSSProperties}>
      <article className="editorial-project-content">
        <div className="container editorial-project-container">
          <div className="editorial-project-hero">
            <div className="editorial-project-hero-grid">
              <section className="editorial-project-panel editorial-project-intro-block">
                <div>
                  <p className="editorial-project-capabilities">
                    {readableCopy(capabilities.join(' · ')).toUpperCase()}
                  </p>
                  <h1>{name}</h1>
                  <p className="editorial-project-subtitle">{readableCopy(description)}</p>
                  <div className="editorial-project-overview">
                    {overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                </div>

                <section className="editorial-project-stack">
                  <h2>Tech stack</h2>
                  <ul className={stack.length > 4
                    ? 'editorial-project-tech-list is-multi-column'
                    : 'editorial-project-tech-list'}
                  >
                    {stack.map((technology) => {
                      const icon = technologyIconFor(technology);
                      return (
                        <li key={technology}>
                          {icon
                            ? <img src={icon} width={18} height={18} alt="" aria-hidden="true" />
                            : <Terminal size={18} aria-hidden="true" />}
                          <span>{readableCopy(technology)}</span>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              </section>

              <section
                className="editorial-project-panel editorial-project-slideshow-block"
                aria-label={`${name} screenshots`}
              >
                <ProjectSlideshow key={slug} name={name} slides={slides} />
              </section>
            </div>
          </div>

          <div className="editorial-project-sections">
            <div className="editorial-project-pair">
              <section className="editorial-project-panel editorial-project-section">
                <h2><Search size={18} aria-hidden="true" />The problem</h2>
                {problemCopy.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>

              <section className="editorial-project-panel editorial-project-section">
                <h2><Workflow size={18} aria-hidden="true" />What we built</h2>
                {solutionCopy.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            </div>

            <section className="editorial-project-panel editorial-project-section editorial-project-features">
              <h2><Sparkles size={18} aria-hidden="true" />What it does</h2>
              <div className="editorial-project-feature-list">
                {features.slice(0, 3).map((feature) => {
                  const FeatureIcon = featureIconFor(feature.title, feature.detail);
                  return (
                    <div key={feature.title}>
                      <FeatureIcon size={22} aria-hidden="true" />
                      <strong>{readableCopy(feature.title)}</strong>
                      <p>{readableCopy(feature.detail)}</p>
                      {feature.points.length > 0 && (
                        <div className="editorial-project-feature-points">
                          {uniqueCopy(feature.points).map((point) => (
                            <p key={point}>
                              <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                              {point}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="editorial-project-panel editorial-project-section editorial-project-steps-section">
              <h2><Terminal size={18} aria-hidden="true" />How it works</h2>
              <div className="editorial-project-steps">
                {steps.map((step, index) => (
                  <div key={step.title}>
                    <span className="editorial-project-step-number">{String(index + 1).padStart(2, '0')}</span>
                    <strong>{readableCopy(step.title)}</strong>
                    <p>{readableCopy(step.detail)}</p>
                  </div>
                ))}
              </div>
            </section>

            <Link
              to={`/work/${nextProject.slug}`}
              className="editorial-project-panel editorial-project-next-row"
              aria-label={`Next project: ${nextProject.name}`}
            >
              <span className="editorial-project-next-copy">
                <span className="editorial-project-next-label">Next project</span>
                <strong>{nextProject.name}</strong>
              </span>
              <span className="editorial-project-next-arrow" aria-hidden="true">
                <ChevronRight size={22} strokeWidth={2} />
              </span>
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}

export function PortfolioProjectCard({
  project,
  index,
}: {
  project: PortfolioProject;
  index: number;
}) {
  return (
    <Link
      to={`/work/${project.slug}`}
      className="work-project-card portfolio-project-card"
      aria-label={`Open ${project.name} project details`}
    >
      <div className="portfolio-project-banner">
        <img
          src={project.banner}
          alt={`${project.name} interface preview`}
          width={1400}
          height={612}
          loading={index === 0 ? 'eager' : 'lazy'}
          decoding="async"
        />
        <span className="portfolio-project-open-pill" aria-hidden="true">
          Open project ↗
        </span>
      </div>
      <div className="work-project-body portfolio-project-body">
        <div className="portfolio-project-title-row">
          <h3>{project.name}</h3>
        </div>
        <p className="work-project-tagline portfolio-project-description">{project.description}</p>
        <div className="portfolio-project-divider" aria-hidden="true" />
        <div className="portfolio-project-footer">
          <div className="portfolio-project-category">
            <span className="portfolio-project-footer-label">What we built</span>
            <div className="portfolio-project-capabilities">
              {project.capabilities.map((capability) => {
                const CapabilityIcon = capabilityIcons[capability];
                return (
                  <span className="portfolio-project-footer-item" key={capability}>
                    <CapabilityIcon size={16} strokeWidth={1.8} aria-hidden="true" />
                    <span>{capability}</span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

const productHeroAlt: Record<string, string> = {
  jobharvester: 'JobHarvester job search interface showing a searchable feed of Pakistan technology jobs',
  bomwatcher: 'BOMWatcher dashboard showing tracked software components and supplier price and stock changes',
  sitescopia: 'SiteScopia website health report showing prioritized search, accessibility, security, speed and domain findings',
};

const screenshotAlt: Record<string, readonly [string, string, string]> = {
  jobharvester: [
    'JobHarvester job page: Senior SQA Automation Engineer at Code Ninja',
    'JobHarvester company directory showing technology employers tracked across Pakistan',
    'JobHarvester homepage: fresh opportunities with live job counts',
  ],
  bomwatcher: [
    'BOMWatcher sample bill of materials report showing software component inventory',
    'BOMWatcher dashboard showing repositories scanned, libraries and AI models in use',
    'BOMWatcher repository view showing libraries, AI models and services in one repository',
  ],
  sitescopia: [
    'SiteScopia homepage showing the URL field used to start a website health check',
    'SiteScopia check list showing website checks across seven categories',
    'SiteScopia example report showing a website health score and category breakdown',
  ],
};

function BrowserChrome({ project }: { project: Project }) {
  return (
    <div className="browser-frame-chrome" aria-hidden="true">
      <span className="browser-frame-dots">
        <span />
        <span />
        <span />
      </span>
      <span className="browser-frame-url">{project.name}</span>
      <span className="browser-frame-chrome-spacer" />
    </div>
  );
}

export function ProjectArtifactImage({
  project,
  variant = 'index',
  loading = 'lazy',
  className = '',
}: {
  project: Project;
  variant?: 'index' | 'detail';
  loading?: 'eager' | 'lazy';
  className?: string;
}) {
  const alt = productHeroAlt[project.slug] ?? `${project.name} product`;
  const source = `/work/${project.slug}${variant === 'detail' ? '-light' : ''}`;

  return (
    <div className={`browser-frame project-artifact-frame ${className}`}>
      <BrowserChrome project={project} />
      <img
        src={`${source}.webp`}
        srcSet={`${source}-800.webp 800w, ${source}.webp 1400w`}
        sizes={variant === 'index'
          ? '(max-width: 768px) 100vw, 640px'
          : '(max-width: 768px) 100vw, 1152px'}
        alt={alt}
        className="project-artifact-frame-image"
        width={1400}
        height={612}
        loading={loading}
      />
    </div>
  );
}

export function ProductScreenshot({
  project,
  number,
}: {
  project: Project;
  number: 1 | 2 | 3;
}) {
  const caption = screenshotAlt[project.slug]?.[number - 1];
  if (!caption) return null;

  const source = `/work/${project.slug}-${number}`;

  return (
    <figure className="browser-gallery-card interactive-card">
      <div className="browser-frame">
        <BrowserChrome project={project} />
        <img
          src={`${source}.webp`}
          srcSet={`${source}-800.webp 800w, ${source}.webp 1600w`}
          sizes="(max-width: 768px) 100vw, 1152px"
          alt={caption}
          width={1600}
          height={777}
          loading="lazy"
        />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function ProductTile({ name }: { name: string }) {
  return (
    <span className="product-tile" aria-hidden="true">
      {name.charAt(0)}
    </span>
  );
}

export default function ProjectArtifact({
  project,
  index = 0,
  imageLoading = 'lazy',
}: {
  project: Project;
  index?: number;
  imageLoading?: 'eager' | 'lazy';
}) {
  const firstScreenshotAlt = screenshotAlt[project.slug]?.[0] ?? `${project.name} product interface`;

  return (
    <article className={`work-product-row interactive-card${index % 2 === 1 ? ' work-product-row-reversed' : ''}`}>
      <Link
        to={`/work/${project.slug}`}
        className="work-product-image-link"
        aria-label={`View ${project.name} product page`}
      >
        <div className="browser-frame">
          <BrowserChrome project={project} />
          <img
            src={`/work/${project.slug}-1.webp`}
            srcSet={`/work/${project.slug}-1-800.webp 800w, /work/${project.slug}-1.webp 1600w`}
            sizes="(max-width: 760px) 100vw, 58vw"
            alt={firstScreenshotAlt}
            width={1600}
            height={777}
            loading={imageLoading}
          />
        </div>
      </Link>
      <div className="work-product-copy">
        <span className="live-badge"><span className="live-status-dot" />Live</span>
        <h2><Link to={`/work/${project.slug}`}>{project.name}</Link></h2>
        <p>{project.tagline}</p>
        {project.slug === 'jobharvester' && (
          <div className="metric-chip">1,700+ live listings</div>
        )}
        <Link to={`/work/${project.slug}`} className="work-product-link">
          View product <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
