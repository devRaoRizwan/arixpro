import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import LiveListingCount from './LiveListingCount';
import { TechMark } from './InlineIcon';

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

const productStackIcons: Record<
  string,
  Record<string, { name: string; category: 'tech' | 'ui' }>
> = {
  jobharvester: {
    Selenium: { name: 'selenium', category: 'tech' },
  },
  bomwatcher: {
    Syft: { name: 'package-search', category: 'ui' },
    'CycloneDX 1.6': { name: 'file-json', category: 'ui' },
  },
  sitescopia: {
    httpx: { name: 'arrow-left-right', category: 'ui' },
    asyncio: { name: 'refresh-cw', category: 'ui' },
    BeautifulSoup4: { name: 'file-code', category: 'ui' },
    RDAP: { name: 'globe', category: 'ui' },
  },
};

interface ProjectArtifactImageProps {
  project: Project;
  variant?: 'index' | 'detail';
  loading?: 'eager' | 'lazy';
  className?: string;
}

export function ProjectArtifactImage({
  project,
  variant = 'index',
  loading = 'lazy',
  className = '',
}: ProjectArtifactImageProps) {
  const alt = productHeroAlt[project.slug] ?? `${project.name} product`;
  const source = `/work/${project.slug}${variant === 'detail' ? '-light' : ''}`;

  return (
    <div className={`project-artifact-frame ${className}`}>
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
  const alt = screenshotAlt[project.slug]?.[number - 1];
  if (!alt) return null;

  const source = `/work/${project.slug}-${number}`;

  return (
    <figure className="work-detail-screenshot-frame">
      <img
        src={`${source}.webp`}
        srcSet={`${source}-800.webp 800w, ${source}.webp 1600w`}
        sizes="(max-width: 768px) 100vw, 1152px"
        alt={alt}
        width={1600}
        height={777}
        loading="lazy"
      />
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

interface ProjectArtifactProps {
  project: Project;
  linkText: string;
  linkClassName: string;
  titleTag?: 'h2' | 'h3';
  showArrow?: boolean;
  showListingCount?: boolean;
  imageLoading?: 'eager' | 'lazy';
}

export default function ProjectArtifact({
  project,
  linkText,
  linkClassName,
  titleTag = 'h2',
  showArrow = false,
  showListingCount = false,
  imageLoading = 'lazy',
}: ProjectArtifactProps) {
  const TitleTag = titleTag;

  return (
    <Link
      to={`/work/${project.slug}`}
      className="project-artifact"
      aria-label={`${project.name}: ${linkText}`}
    >
      <ProjectArtifactImage project={project} loading={imageLoading} />
      <div className="project-artifact-copy">
        <div className="project-artifact-identity">
          <TitleTag className="project-artifact-title">
            {project.name}
          </TitleTag>
        </div>
        <p className="project-artifact-description">{project.brief}</p>
        {showListingCount && <LiveListingCount />}
        <div className="project-artifact-stack" aria-label={`${project.name} technology stack`}>
          {project.stack.map((item) => {
            const icon = productStackIcons[project.slug]?.[item];
            return (
              <TechMark
                key={item}
                label={item}
                size={18}
                iconName={icon?.name}
                category={icon?.category}
              />
            );
          })}
        </div>
        <div className="project-artifact-link-wrap">
          <span className={linkClassName}>
            {linkText}
            {showArrow && <ArrowRight size={15} className="btn-arrow" />}
          </span>
        </div>
      </div>
    </Link>
  );
}
