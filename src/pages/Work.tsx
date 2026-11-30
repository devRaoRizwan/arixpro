import ProjectArtifact from '../components/ProjectArtifact';
import { artifactProjects } from '../data/projects';
import { site } from '../data/site';
import { useSeo } from '../hooks/useSeo';
import { ShieldCheck } from 'lucide-react';

export default function Work() {
  useSeo({
    title: 'Our Work — Live Products | ArixPro',
    description: "Live products built by ArixPro: JobHarvester, automated job aggregation for Pakistan's tech market; BOMWatcher, supplier price and stock monitoring; SiteScopia, website health checks.",
    canonical: `${site.url}/work`,
  });

  return (
    <div>
      <section className="section section-work" aria-labelledby="work-heading">
        <div className="container">
          <div className="section-heading" style={{ marginBottom: '56px' }}>
            <p className="section-label">Selected Work</p>
            <h1 id="work-heading">ArixPro products &amp; client work</h1>
            <p className="section-note">
              Explore products built by ArixPro. Some client engagements are covered by confidentiality agreements, so identifying details stay private.
            </p>
          </div>

          <div className="work-group-heading">
            <div>
              <p className="section-label">Built by ArixPro</p>
              <h2>ArixPro products</h2>
            </div>
            <p>Product details and implementation notes</p>
          </div>

          <div className="work-product-list">
            {artifactProjects.map((project, index) => (
              <ProjectArtifact
                key={project.slug}
                project={project}
                index={index}
                imageLoading="lazy"
              />
            ))}
          </div>

          <section className="confidential-work" aria-labelledby="confidential-work-heading">
            <div className="confidential-work-mark" aria-hidden="true"><ShieldCheck size={24} /></div>
            <div className="confidential-work-copy">
              <p className="section-label">Client engagements</p>
              <h2 id="confidential-work-heading">Some work stays private.</h2>
              <p>Where confidentiality agreements apply, we leave out client names, logos, and identifying project details. We can discuss relevant experience privately when appropriate.</p>
            </div>
            <span className="confidential-work-badge">NDA protected</span>
          </section>
        </div>
      </section>
    </div>
  );
}
