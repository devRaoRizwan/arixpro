import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useSeo } from '../hooks/useSeo'
import { services } from '../data/services'
import InlineIcon, { TechMark } from '../components/InlineIcon'
import StructuredData from '../components/StructuredData'

function serviceIcon(slug: string): string | undefined {
  const icons: Record<string, string> = {
    'web-scraping-crawling': 'bot',
    'python-pipelines': 'workflow',
    'custom-backend-apis': 'server',
    'full-stack-apps': 'layers',
    'websites-online': 'globe',
    'system-rescue-optimization': 'gauge',
  }
  return icons[slug]
}

function CapabilityIcon({ slug }: { slug: string }) {
  const icon = serviceIcon(slug)
  return icon ? <InlineIcon category="ui" name={icon} size={20} /> : null
}

export default function Services() {
  useSeo({
    title: 'Software Services — Web, Mobile, Backend and SEO | ArixPro Software Studio',
    description: 'Custom software services from ArixPro Software Studio: full-stack web platforms, mobile apps, backends and APIs, data pipelines, frontends, chatbots and SEO. Fixed quote after a 3-day scope.',
    canonical: 'https://arixpro.com/services',
  })

  return (
    <>
      <StructuredData data={{
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Service', name: 'SaaS Backend & MVP',
            description: 'Web applications combine a backend with a browser interface. React and TypeScript can power dashboards, internal tools and SaaS platforms.',
            provider: { '@id': 'https://arixpro.com/#organization' }, areaServed: 'Worldwide',
          },
          {
            '@type': 'Service', name: 'APIs & Integrations',
            description: 'Backends and REST APIs in Django REST Framework or FastAPI. Permissions, pagination and OpenAPI docs are in from the first endpoint.',
            provider: { '@id': 'https://arixpro.com/#organization' }, areaServed: 'Worldwide',
          },
          {
            '@type': 'Service', name: 'Rescue & Scale Audit',
            description: 'Code reviews and query analysis identify slow or fragile parts of an existing system. A review can deliver an audit, an automated test suite and an architecture roadmap.',
            provider: { '@id': 'https://arixpro.com/#organization' }, areaServed: 'Worldwide',
          },
          ...services.slice(6).map((service) => ({
            '@type': 'Service',
            name: service.name,
            description: service.outcome,
            provider: { '@id': 'https://arixpro.com/#organization' },
            areaServed: 'Worldwide',
          })),
        ],
      }} />
      {/* Services offerings */}
      <section className="section section--capabilities" aria-labelledby="services-page-title">
        <div className="container">
          <div className="section-heading">
            <p className="section-label">Engineering Capabilities</p>
            <h1 id="services-page-title">What we engineer &amp; deliver</h1>
            <p
              className="section-note"
              style={{
                marginTop: '20px',
                fontSize: '1.125rem',
                color: 'var(--body-text)',
                maxWidth: '68ch',
              }}
            >
              We build crawlers, data pipelines, APIs and web applications for teams with software to automate or extend.
              Each service lists its scope and deliverables.
            </p>
          </div>

          <div className="capability-sheet capability-sheet--detailed">
            {services.map((service) => (
              <article className="capability-row capability-row--detailed" key={service.slug}>
                <div className="capability-row-overview">
                  <h2 className="capability-row-name">
                    <CapabilityIcon slug={service.slug} />
                    {service.name}
                  </h2>
                  <p className="capability-row-summary">{service.shortDesc}</p>
                  {service.stack.length > 0 && (
                    <div className="capability-row-stack" aria-label="Technology stack">
                      {service.stack.map((item) => (
                        <TechMark key={item} label={item} size={20} />
                      ))}
                    </div>
                  )}
                </div>
                <div className="capability-row-detail">
                  <p>{service.outcome}</p>
                  <p className="capability-row-label">What we deliver</p>
                  <ul className="capability-row-deliverables">
                    {service.deliverables.map((item) => (
                      <li key={item}>
                        <InlineIcon
                          category="ui"
                          name="check"
                          size={18}
                          className="deliverable-check"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {service.slug.startsWith('web-platforms-') ||
                  ['mobile-apps', 'frontends', 'chatbots'].includes(service.slug) ? (
                    <p className="capability-row-closing">Fixed quote after a 3-day scope.</p>
                  ) : null}
                  <Link
                    to={`/contact?service=${service.slug}`}
                    className="btn btn-outline capability-row-link"
                  >
                    Scope this project
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Service scoping guide */}
      <section className="section section--consultation" aria-labelledby="consult-heading">
        <div className="container">
          <div className="service-scoping">
            <div className="service-scoping-intro">
              <p className="section-label">How we scope the work</p>
              <h2 id="consult-heading">From capability to a fixed scope</h2>
              <p>
                Before development starts, we turn your requirements into a
                defined plan and a price you can approve.
              </p>
            </div>
            <ol className="service-scoping-steps">
              <li>
                <span className="service-scoping-number mono">01</span>
                <h3>Describe the work</h3>
                <p>Tell us about the workflow, users and problem to solve.</p>
              </li>
              <li>
                <span className="service-scoping-number mono">02</span>
                <h3>Map the system</h3>
                <p>We define user flows, the data model and required integrations.</p>
              </li>
              <li>
                <span className="service-scoping-number mono">03</span>
                <h3>Review the quote</h3>
                <p>Approve the fixed price and delivery date before code begins.</p>
              </li>
            </ol>
            <Link to="/process" className="btn btn-outline service-scoping-link">
              See how the process works <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

    </>
  )
}
