import { useParams, Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { projects, Project } from '../data/projects';
import { site } from '../data/site';
import { useSeo } from '../hooks/useSeo';
import NotFound from './NotFound';
import { ProductScreenshot, ProjectArtifactImage } from '../components/ProjectArtifact';
import InlineIcon, { TechMark } from '../components/InlineIcon';
import ArixProProductDetail from './ArixProProductDetail';
import { arixProProducts } from '../data/arixproProducts';

function ProjectCopy({ text, projectSlug }: { text: string; projectSlug: string }) {
  const phrase = 'GitHub Actions';
  const phraseIndex = projectSlug === 'bomwatcher' ? text.indexOf(phrase) : -1;

  if (phraseIndex === -1) {
    return text;
  }

  return (
    <>
      {text.slice(0, phraseIndex).trimEnd()}
      {' '}
      <InlineIcon category="tech" name="github" size={20} className="inline-icon-copy" />
      {' '}
      {text.slice(phraseIndex)}
    </>
  );
}

interface WorkDetailViewProps {
  project: Project;
  projectIndex: number;
}

function WorkDetailView({ project, projectIndex }: WorkDetailViewProps) {
  const projectSeo = {
    jobharvester: {
      title: "JobHarvester | Automated Job Aggregation for Pakistan's Tech Market | ArixPro",
      description: "JobHarvester pulls tech jobs from across Pakistan's market into one live, searchable feed automatically, every day. Try the live demo.",
    },
    bomwatcher: {
      title: 'BOMWatcher | AI Software Bill of Materials for GitHub | ArixPro',
      description: 'BOMWatcher inventories AI models, SDKs and dependencies in a CycloneDX SBOM through GitHub Actions, without sending source code off GitHub.',
    },
    sitescopia: {
      title: 'SiteScopia | Website Health Checks with Proof & Fixes | ArixPro',
      description: 'SiteScopia checks any public website across search, accessibility, security, speed and domain. Every finding includes proof and a fix, in priority order. By ArixPro.',
    },
  }[project.slug] ?? {
    title: `${project.name} | ArixPro`,
    description: project.brief,
  }

  useSeo({
    title: projectSeo.title,
    description: projectSeo.description,
    canonical: `${site.url}/work/${project.slug}`,
    ogImage: `${site.url}/og-image.png`,
  });

  const nextIndex = (projectIndex + 1) % projects.length;
  const nextProject = projects[nextIndex];

  return (
    <div className="verified-product-detail">
      <article className="section">
        <div className="container">
          <div style={{ marginBottom: '28px' }}>
            <Link to="/work" className="detail-back">
              ← Back to Work
            </Link>
          </div>

          <div className="verified-detail-hero">
            <div className="verified-detail-copy">
              <span className="editorial-eyebrow verified-detail-kicker">ArixPro product</span>
              <div className="verified-detail-title-row">
                <div>
                  <h1 className="product-page-title">{project.name}</h1>
                  <p>{project.tagline}</p>
                </div>
              </div>
              <p className="verified-detail-brief">{project.brief}</p>
              {project.links.length > 0 && (
                <nav className="verified-detail-links" aria-label={`${project.name} live links`}>
                  {project.links.map((link) => (
                    <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                      {link.label} <ArrowRight size={16} aria-hidden="true" />
                    </a>
                  ))}
                </nav>
              )}
            </div>
            <ProjectArtifactImage
              project={project}
              variant="detail"
              className="verified-detail-image"
              loading="eager"
            />
          </div>

          <div className="verified-detail-specs">
            {project.specs.map((spec) => (
              <div key={spec.label} className="verified-detail-spec">
                <span className="mono">{spec.label}</span>
                <span><ProjectCopy text={spec.value} projectSlug={project.slug} /></span>
              </div>
            ))}
          </div>

          <section className="verified-tech-panel" aria-labelledby="tech-heading">
            <div>
              <span className="editorial-eyebrow verified-detail-kicker">Built with</span>
              <h2 id="tech-heading">Technology stack</h2>
            </div>
            <div className="verified-tech-list">
              {project.stack.map((item) => (
                <span className="verified-tech-chip" key={item}>
                  <TechMark
                    label={item}
                    size={18}
                    iconName={project.slug === 'bomwatcher' && item === 'GitHub Actions' ? 'github' : undefined}
                  />
                </span>
              ))}
            </div>
          </section>

          <section className="work-detail-gallery" aria-labelledby="gallery-heading">
            <h2 id="gallery-heading">Product screenshots</h2>
            <div className="work-detail-gallery-list">
              <ProductScreenshot project={project} number={1} />
              <ProductScreenshot project={project} number={2} />
              <ProductScreenshot project={project} number={3} />
            </div>
          </section>

          {/* The Problem (Crisp points, no paragraphs) */}
          <section className="work-detail-section" aria-labelledby="problem-heading">
            <h2 id="problem-heading" className="section-label">
              The Problem
            </h2>
            <div className="work-detail-points-card interactive-card">
              <ul className="work-detail-bullet-list">
                {project.problemPoints.map((pt, idx) => (
                  <li key={idx}>
                    <span className="work-detail-bullet-dot" aria-hidden="true" />
                    <span><ProjectCopy text={pt} projectSlug={project.slug} /></span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
          {/* Key Engineering Decisions (Crisp 2-column cards) */}
          <section className="work-detail-section" aria-labelledby="decisions-heading">
            <h2 id="decisions-heading" className="section-label">
              Key Engineering Decisions
            </h2>
            <div className="work-detail-decisions-grid">
              {project.builtPoints.map((item, idx) => (
                <div key={idx} className="work-detail-decision-card interactive-card">
                  <h3 className="work-detail-decision-title">{item.title}</h3>
                  <p className="work-detail-decision-detail">
                    <ProjectCopy text={item.detail} projectSlug={project.slug} />
                  </p>
                </div>
              ))}
            </div>
          </section>
          {/* System Pipeline (Crisp 3-stage cards, NO ascii flowcharts) */}
          <section className="work-detail-section" aria-labelledby="pipeline-heading">
            <h2 id="pipeline-heading" className="section-label">
              System Pipeline
            </h2>
            <div className="work-detail-pipeline-grid">
              {project.pipelineStages.map((stage) => (
                <div key={stage.step} className="work-detail-pipeline-card interactive-card">
                  <span className="mono work-detail-pipeline-step">STAGE {stage.step}</span>
                  <h3 className="work-detail-pipeline-title">{stage.title}</h3>
                  <p className="work-detail-pipeline-detail">
                    <ProjectCopy text={stage.detail} projectSlug={project.slug} />
                  </p>
                </div>
              ))}
            </div>
          </section>
          {/* Next product link */}
          <div
            className="detail-nav"
            style={{ marginTop: '56px', paddingTop: '28px', borderTop: '1px solid var(--line)' }}
          >
            <Link
              to={`/work/${nextProject.slug}`}
              className="btn btn-outline"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.875rem',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              Next project: {nextProject.name} <ArrowRight size={15} className="btn-arrow" />
            </Link>
          </div>
        </div>
      </article>


    </div>
  );
}

export default function WorkDetail() {
  const { slug } = useParams<{ slug: string }>();
  const arixProProduct = arixProProducts.find((product) => product.slug === slug);
  if (arixProProduct) {
    return <ArixProProductDetail product={arixProProduct} />;
  }

  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projectIndex !== -1 ? projects[projectIndex] : null;

  if (!project) {
    return <NotFound />;
  }

  return <WorkDetailView project={project} projectIndex={projectIndex} />;
}
