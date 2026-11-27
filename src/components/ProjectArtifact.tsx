import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import LiveListingCount from './LiveListingCount';

const screenshotPaths: Record<string, string> = {
  jobharvester: '/work/jobharvester-ui.png',
  bomwatcher: '/work/bomwatcher-ui.png',
  sitescopia: '/work/sitescopia-ui.png',
};

const screenshotAlt: Record<string, string> = {
  jobharvester: 'JobHarvester — live job listings interface',
  bomwatcher: 'BOMWatcher — AI bill of materials report',
  sitescopia: 'SiteScopia — website scan report',
};

interface ProjectArtifactImageProps {
  project: Project;
  loading?: 'eager' | 'lazy';
  className?: string;
}

export function ProjectArtifactImage({
  project,
  loading = 'lazy',
  className = '',
}: ProjectArtifactImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [available, setAvailable] = useState(false);
  const src = screenshotPaths[project.slug];
  const alt = screenshotAlt[project.slug] ?? `${project.name} screenshot`;

  useEffect(() => {
    if (!src) return;

    const controller = new AbortController();
    void fetch(src, { method: 'HEAD', signal: controller.signal })
      .then((response) => {
        if (response.ok && response.headers.get('content-type')?.startsWith('image/png')) {
          setAvailable(true);
        }
      })
      .catch(() => {
        // Keep the text frame when an owner screenshot is unavailable.
      });

    return () => controller.abort();
  }, [src]);

  return (
    <div className={`project-artifact-frame ${className}`}>
      {!loaded && (
        <div className="project-artifact-frame__fallback" role="img" aria-label={alt}>
          <strong>{project.name}</strong>
          <span>{project.stack.join(' · ')}</span>
        </div>
      )}
      {available && src && (
        <img
          src={src}
          alt={alt}
          className={`project-artifact-frame__image${loaded ? ' is-loaded' : ''}`}
          width={1440}
          height={900}
          loading={loading}
          onLoad={() => setLoaded(true)}
          onError={() => {
            setAvailable(false);
            setLoaded(false);
          }}
        />
      )}
    </div>
  );
}

interface ProjectArtifactProps {
  project: Project;
  reverse?: boolean;
  linkText: string;
  linkClassName: string;
  titleTag?: 'h2' | 'h3';
  showArrow?: boolean;
  showListingCount?: boolean;
}

export default function ProjectArtifact({
  project,
  reverse = false,
  linkText,
  linkClassName,
  titleTag = 'h2',
  showArrow = false,
  showListingCount = false,
}: ProjectArtifactProps) {
  const TitleTag = titleTag;

  return (
    <article className={`project-artifact${reverse ? ' project-artifact--reverse' : ''}`}>
      <ProjectArtifactImage project={project} />
      <div className="project-artifact__copy">
        <div className="project-artifact__identity">
          {project.logo && (
            <img
              src={project.logo}
              alt=""
              className="project-artifact__logo"
              width={38}
              height={38}
              loading="lazy"
            />
          )}
          <TitleTag className="project-artifact__title">
            <Link to={`/work/${project.slug}`}>{project.name}</Link>
          </TitleTag>
        </div>
        <p className="project-artifact__description">{project.brief}</p>
        {showListingCount && <LiveListingCount />}
        <p className="project-artifact__stack">{project.stack.join(' · ')}</p>
        <Link to={`/work/${project.slug}`} className={linkClassName}>
          {linkText}
          {showArrow && <ArrowRight size={15} className="btn-arrow" />}
        </Link>
      </div>
    </article>
  );
}
