import { artifactProjects } from '../data/projects';
import { site } from '../data/site';
import { useSeo } from '../hooks/useSeo';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProjectArtifactImage } from '../components/ProjectArtifact';
import { TechMark } from '../components/InlineIcon';
import { arixProProducts } from '../data/arixproProducts';
import { getPublicDemoUrl } from '../data/demoUrls';

export default function Work() {
  useSeo({
    title: 'Our Work | Live Products | ArixPro',
    description: 'Explore ArixPro products and anonymized client work, from job aggregation and website audits to fleet tracking, online ordering, property search, learning and invoicing.',
    canonical: `${site.url}/work`,
  });

  return (
    <div>
      <section className="section section-work" aria-labelledby="work-heading">
        <div className="container">
          <div className="section-heading" style={{ marginBottom: '56px' }}>
            <p className="editorial-eyebrow">Selected work</p>
            <h1 id="work-heading">Products and client work</h1>
            <p className="section-note">
              A selection of products built by ArixPro, alongside client work we keep anonymous under confidentiality agreements.
            </p>
          </div>

          <div className="work-group-heading">
            <div>
              <p className="editorial-eyebrow">Built by ArixPro</p>
              <h2>ArixPro products</h2>
            </div>
          </div>

          <div className="work-project-grid">
            {artifactProjects.map((project, index) => (
              <article className="work-project-card" key={project.slug}>
                <Link
                  to={`/work/${project.slug}`}
                  className="work-project-card-overlay-link"
                  aria-label={`View ${project.name} project details`}
                />
                <Link to={`/work/${project.slug}`} className="work-project-image" aria-label={`View ${project.name} project`}>
                  <ProjectArtifactImage project={project} variant="index" loading={index === 0 ? 'eager' : 'lazy'} />
                </Link>
                <div className="work-project-body">
                  <div className="work-project-title-row">
                    <img src={project.logo} alt="" width="40" height="40" loading="lazy" />
                    <div>
                      <p className="work-project-type">ArixPro product</p>
                      <h3><Link to={`/work/${project.slug}`}>{project.name}</Link></h3>
                    </div>
                  </div>
                  <p className="work-project-tagline">{project.tagline}</p>
                  <div className="work-project-stack" aria-label={`${project.name} technologies`}>
                    {project.stack.slice(0, 3).map((technology) => (
                      <span className="stack-chip" key={technology}><TechMark label={technology} size={16} /></span>
                    ))}
                  </div>
                  <Link to={`/work/${project.slug}`} className="work-project-link">
                    Explore project <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="work-group-heading">
            <div>
              <p className="editorial-eyebrow">Client work</p>
              <h2>Client projects</h2>
            </div>
          </div>

          <div className="work-project-grid">
            {arixProProducts.map((product) => {
              const demoUrl = getPublicDemoUrl(product.slug)
              return (
              <article className="work-project-card" key={product.slug}>
                <Link
                  to={`/work/${product.slug}`}
                  className="work-project-card-overlay-link"
                  aria-label={`View ${product.name} project details`}
                />
                <div className="work-project-image">
                  <div className="browser-frame">
                    <div className="browser-frame-chrome" aria-hidden="true">
                      <span className="browser-frame-dots"><span /><span /><span /></span>
                      <span className="browser-frame-url">{product.name}</span>
                      <span className="browser-frame-chrome-spacer" />
                    </div>
                    <picture className="work-product-banner-picture">
                      <source media="(max-width: 760px)" srcSet={`/work/${product.slug}-dark-800.webp`} type="image/webp" />
                      <img
                        src={`/work/${product.slug}-dark.webp`}
                        alt={`${product.name} banner: ${product.oneLiner}`}
                        width="1400"
                        height="612"
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  </div>
                </div>
                <div className="work-project-body">
                  <div className="work-product-title-row">
                    <p className="work-project-type">Client work</p>
                    <h3>{product.name}</h3>
                  </div>
                  <p className="work-project-tagline">{product.oneLiner}</p>
                  <div className="work-project-stack" role="list" aria-label={`${product.name} target production technologies`}>
                    {product.cardTechnologies.map((technology) => (
                      <span className="stack-chip" role="listitem" key={technology}><TechMark label={technology} size={16} /></span>
                    ))}
                  </div>
                  <Link to={`/work/${product.slug}`} className="work-project-link">View product <ArrowRight size={16} aria-hidden="true" /></Link>
                  {demoUrl && (
                    <a className="work-product-demo-link" href={demoUrl} target="_blank" rel="noopener noreferrer">
                      Live demo <ArrowRight size={16} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
