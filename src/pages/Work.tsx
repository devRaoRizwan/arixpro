import ProjectArtifact from '../components/ProjectArtifact';
import { artifactProjects } from '../data/projects';
import { site } from '../data/site';
import { useSeo } from '../hooks/useSeo';
import ClosingCta from '../components/ClosingCta';

export default function Work() {
  useSeo({
    title: 'Work | ArixPro',
    description:
      'Production software built by ArixPro: security tooling, data aggregators, and automated audit pipelines.',
    canonical: `${site.url}/work`,
  });

  return (
    <div>
      <section className="section section--work" aria-labelledby="work-heading">
        <div className="container">
          <div className="section-heading" style={{ marginBottom: '56px' }}>
            <p className="section-label">Selected Work</p>
            <h1 id="work-heading">Products we built</h1>
            <p className="section-note">
              These production systems were designed, architected, and built by ArixPro. Open a product to review its architecture and implementation.
            </p>
          </div>

          <div className="project-artifact-list">
            {artifactProjects.map((project, index) => (
              <ProjectArtifact
                key={project.slug}
                project={project}
                linkText="Deep dive architecture"
                linkClassName="project-artifact-link"
                showArrow
                showListingCount={project.slug === 'jobharvester'}
                imageLoading={index === 0 ? 'eager' : 'lazy'}
              />
            ))}
          </div>
        </div>
      </section>

      <ClosingCta />
    </div>
  );
}
