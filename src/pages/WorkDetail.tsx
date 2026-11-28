import { useParams, Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { projects, Project } from '../data/projects';
import { site } from '../data/site';
import { useSeo } from '../hooks/useSeo';
import NotFound from './NotFound';
import LiveListingCount from '../components/LiveListingCount';
import { ProductScreenshot, ProductTile, ProjectArtifactImage } from '../components/ProjectArtifact';
import InlineIcon, { TechMark } from '../components/InlineIcon';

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
      <InlineIcon category="tech" name="github" size={20} className="inline-icon--copy" />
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
      title: "JobHarvester — Automated Job Aggregation for Pakistan's Tech Market | ArixPro",
      description: 'JobHarvester pulls tech jobs from across Pakistan\'s market into one live, searchable feed — automatically, every day. Built and run by ArixPro. Try the live demo.',
    },
    bomwatcher: {
      title: 'BOMWatcher — Supplier Price & Stock Change Monitoring | ArixPro',
      description: 'BOMWatcher watches supplier pages and flags price and stock changes, so you never quote a customer from stale prices. A live product by ArixPro.',
    },
    sitescopia: {
      title: 'SiteScopia — Website Health Checks with Proof & Fixes | ArixPro',
      description: 'SiteScopia checks any public website across search, accessibility, security, speed and domain — every finding with proof and a fix, in priority order. By ArixPro.',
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
    <div>
      <article className="section">
        <div className="container">
          {/* Back link */}
          <div style={{ marginBottom: '28px' }}>
            <Link to="/work" className="detail-back">
              ← Back to Work
            </Link>
          </div>

          {/* Title and tagline */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <ProductTile name={project.name} />
            <div>
              <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', lineHeight: 1.15 }}>
                {project.name}
              </h1>
              <p style={{ color: 'var(--muted)', fontSize: '1.0625rem', marginTop: '4px' }}>
                {project.tagline}
              </p>
            </div>
          </div>

          {project.links.length > 0 && (
            <nav className="work-live-links" aria-label={`${project.name} live links`}>
              {project.links.map((link) => (
                <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              ))}
            </nav>
          )}

          <ProjectArtifactImage
            project={project}
            variant="detail"
            className="work-detail-hero-frame"
            loading="eager"
          />

          {/* Key Specifications Bar */}
          <div className="work-detail-specs">
            {project.specs.map((spec) => (
              <div key={spec.label} className="work-detail-spec-card">
                <span className="mono work-detail-spec-label">{spec.label}</span>
                <span className="work-detail-spec-value">
                  {spec.liveListingCount ? (
                    <LiveListingCount />
                  ) : (
                    <ProjectCopy text={spec.value ?? ''} projectSlug={project.slug} />
                  )}
                </span>
              </div>
            ))}
          </div>

          {/* The Problem (Crisp points, no paragraphs) */}
          <section className="work-detail-section" aria-labelledby="problem-heading">
            <h2 id="problem-heading" className="section-label">
              The Problem
            </h2>
            <div className="work-detail-points-card">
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
          <ProductScreenshot project={project} number={1} />

          {/* Key Engineering Decisions (Crisp 2-column cards) */}
          <section className="work-detail-section" aria-labelledby="decisions-heading">
            <h2 id="decisions-heading" className="section-label">
              Key Engineering Decisions
            </h2>
            <div className="work-detail-decisions-grid">
              {project.builtPoints.map((item, idx) => (
                <div key={idx} className="work-detail-decision-card">
                  <h3 className="work-detail-decision-title">{item.title}</h3>
                  <p className="work-detail-decision-detail">
                    <ProjectCopy text={item.detail} projectSlug={project.slug} />
                  </p>
                </div>
              ))}
            </div>
          </section>
          <ProductScreenshot project={project} number={2} />

          {/* System Pipeline (Crisp 3-stage cards, NO ascii flowcharts) */}
          <section className="work-detail-section" aria-labelledby="pipeline-heading">
            <h2 id="pipeline-heading" className="section-label">
              System Pipeline
            </h2>
            <div className="work-detail-pipeline-grid">
              {project.pipelineStages.map((stage) => (
                <div key={stage.step} className="work-detail-pipeline-card">
                  <span className="mono work-detail-pipeline-step">STAGE {stage.step}</span>
                  <h3 className="work-detail-pipeline-title">{stage.title}</h3>
                  <p className="work-detail-pipeline-detail">
                    <ProjectCopy text={stage.detail} projectSlug={project.slug} />
                  </p>
                </div>
              ))}
            </div>
          </section>
          <ProductScreenshot project={project} number={3} />

          {project.slug === 'jobharvester' && (
            <section className="work-detail-section" aria-labelledby="live-response-heading">
              <h2 id="live-response-heading" className="section-label">
                Live response
              </h2>
              <figure className="live-response">
                <pre>
                  <code>{`GET /api/v1/jobs/ → 200
{
  "count": 1711,
  "results": [
    {
      "title": "Senior Software Engineer - AI/ML & Data Scientist",
      "company": {
        "name": "Devsinc",
        "data_source": "crawler",
        "last_seen": "2026-11-27T07:17:07Z"
      },
      …
    }
  ]
}`}</code>
                </pre>
                <figcaption>
                  A real response from the production API, captured 27 Nov 2026.
                </figcaption>
              </figure>
            </section>
          )}

          {/* Tech Stack */}
          <section className="work-detail-section" aria-labelledby="tech-heading">
            <h2 id="tech-heading" className="section-label">
              Technologies Used
            </h2>
            <div className="work-card-minimal-stack" style={{ marginTop: '16px' }}>
              {project.stack.map((item) => (
                <TechMark
                  key={item}
                  label={item}
                  size={20}
                  iconName={project.slug === 'bomwatcher' && item === 'GitHub Actions' ? 'github' : undefined}
                />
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
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projectIndex !== -1 ? projects[projectIndex] : null;

  if (!project) {
    return <NotFound />;
  }

  return <WorkDetailView project={project} projectIndex={projectIndex} />;
}
