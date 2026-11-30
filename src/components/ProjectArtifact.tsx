import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import LiveListingCount from './LiveListingCount';

const productDomains: Record<string, string> = {
  jobharvester: 'job-harvester-demo.vercel.app',
  bomwatcher: 'bomwatcher.vercel.app',
  sitescopia: 'sitescopia.online',
};

const productHeroAlt: Record<string, string> = {
  jobharvester: 'JobHarvester job search interface showing a searchable feed of Pakistan technology jobs',
  bomwatcher: 'BOMWatcher dashboard showing tracked software components and supplier price and stock changes',
  sitescopia: 'SiteScopia website health report showing prioritized search, accessibility, security, speed and domain findings',
};

const screenshotAlt: Record<string, readonly [string, string, string]> = {
  jobharvester: [
    'JobHarvester job page — Senior SQA Automation Engineer at Code Ninja',
    'JobHarvester company directory showing technology employers tracked across Pakistan',
    'JobHarvester homepage — fresh opportunities with live job counts',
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
      <span className="browser-frame-url">{productDomains[project.slug]}</span>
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
          <div className="metric-chip"><LiveListingCount /></div>
        )}
        <Link to={`/work/${project.slug}`} className="work-product-link">
          View product <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
