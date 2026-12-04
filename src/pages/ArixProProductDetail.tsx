import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { TechMark } from '../components/InlineIcon'
import { getPublicDemoUrl } from '../data/demoUrls'
import type { ArixProProduct } from '../data/arixproProducts'
import { site } from '../data/site'
import { useSeo } from '../hooks/useSeo'

export default function ArixProProductDetail({ product }: { product: ArixProProduct }) {
  const demoUrl = getPublicDemoUrl(product.slug)

  const heroImage = (
    <div className="browser-frame work-detail-hero-frame">
      <div className="browser-frame-chrome" aria-hidden="true">
        <span className="browser-frame-dots"><span /><span /><span /></span>
        <span className="browser-frame-url">{product.name}</span>
        <span className="browser-frame-chrome-spacer" />
      </div>
      <picture className="work-detail-product-picture">
        <source media="(max-width: 760px)" srcSet={`/work/${product.slug}-dark-800.webp`} type="image/webp" />
        <img
          src={`/work/${product.slug}-dark.webp`}
          alt={`${product.name} banner: ${product.oneLiner}`}
          width="1400"
          height="612"
          fetchPriority="high"
        />
      </picture>
    </div>
  )

  const demoLink = demoUrl && (
    <nav className="work-live-links" aria-label={`${product.name} links`}>
      <a className="concept-demo-link" href={demoUrl} target="_blank" rel="noopener noreferrer">Live demo <ArrowRight size={16} aria-hidden="true" /></a>
    </nav>
  )

  useSeo({
    title: product.title,
    description: `ArixPro product demo: ${product.oneLiner} Explore its workflow, features, target stack and demo scope.`,
    canonical: `${site.url}/work/${product.slug}`,
    ogImage: `${site.url}/og-image.png`,
  })

  return (
    <div className="work-product-detail work-product-detail-concept">
      <article className="section">
        <div className="container">
          <div style={{ marginBottom: '28px' }}>
            <Link to="/work" className="detail-back">← Back to Work</Link>
          </div>

          <div className="concept-detail-hero">
            <div className="concept-detail-copy">
              <span className="editorial-eyebrow">ArixPro demo</span>
              <header className="work-product-detail-heading">
                <h1 className="product-page-title">{product.name}</h1>
                <p>{product.oneLiner}</p>
              </header>
              <p className="concept-detail-summary">{product.whatItIs}</p>
              {demoLink}
            </div>
            {heroImage}
          </div>
          <section className="concept-detail-stack" aria-labelledby="concept-detail-stack-heading">
            <div>
              <span className="editorial-eyebrow concept-detail-stack-label">Stack plan</span>
              <h2 id="concept-detail-stack-heading">Target production stack</h2>
            </div>
            <div className="concept-detail-tech-list">
              {product.technologies.map((technology) => (
                <span className="concept-detail-tech-chip" key={technology}>
                  <TechMark label={technology} size={18} />
                </span>
              ))}
            </div>
          </section>

          <section className="work-detail-section" aria-labelledby="product-features-heading">
            <h2 id="product-features-heading" className="section-label">Features</h2>
            <div className="work-detail-decisions-grid" role="list">
              {product.features.map((feature, index) => (
                <article className="work-detail-decision-card" role="listitem" key={feature}>
                  <span className="mono work-detail-pipeline-step">FEATURE {String(index + 1).padStart(2, '0')}</span>
                  <p className="work-detail-decision-detail">{feature}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="work-detail-section" aria-labelledby="product-flow-heading">
            <h2 id="product-flow-heading" className="section-label">How it works</h2>
            <div className="work-detail-pipeline-grid">
              {product.howItWorks.map((step, index) => (
                <article className="work-detail-pipeline-card" key={step.title}>
                  <span className="mono work-detail-pipeline-step">STEP 0{index + 1}</span>
                  <h3 className="work-detail-pipeline-title">{step.title}</h3>
                  <p className="work-detail-pipeline-detail">{step.detail}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="work-detail-section" aria-labelledby="product-decisions-heading">
            <h2 id="product-decisions-heading" className="section-label">Key decisions</h2>
            <div className="work-detail-decisions-grid" role="list">
              {product.keyDecisions.map((decision) => (
                <article className="work-detail-decision-card" role="listitem" key={decision}>
                  <p className="work-detail-decision-detail">{decision}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="work-detail-section" aria-labelledby="product-demo-scope-heading">
            <h2 id="product-demo-scope-heading" className="section-label">Demo scope</h2>
            <div className="work-detail-points-card"><p>{product.demoScope}</p></div>
          </section>
        </div>
      </article>

      <section className="home-cta-section" aria-labelledby="product-cta-heading">
        <div className="container">
          <div className="home-cta-card">
            <div>
              <p className="editorial-eyebrow">Start a project</p>
              <h2 id="product-cta-heading">Fixed quote after a 3-day scope.</h2>
              <p>Share what you need and we’ll map the scope before development begins.</p>
            </div>
            <Link to={`/contact?service=${product.service}`} className="btn btn-primary">
              Discuss this product <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
