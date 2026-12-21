import { portfolioProjects } from '../data/projects';
import { site } from '../data/site';
import { useSeo } from '../hooks/useSeo';
import { Link } from 'react-router-dom';
import { PortfolioProjectCard } from '../components/ProjectArtifact';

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
            <h1 id="work-heading">Portfolio</h1>
            <p className="section-note">
              A selection of software products and systems built by ArixPro.
            </p>
          </div>

          <div className="work-project-grid">
            {portfolioProjects.map((project, index) => (
              <PortfolioProjectCard project={project} index={index} key={project.slug} />
            ))}
          </div>
        </div>
      </section>
      <section className="portfolio-closing" aria-labelledby="portfolio-closing-heading">
        <div className="container">
          <h2 id="portfolio-closing-heading">Have a project in mind?</h2>
          <p>Tell us what you want to build. We will reply with the next steps.</p>
          <Link to="/contact" className="btn btn-primary">Start a project</Link>
        </div>
      </section>
    </div>
  );
}
