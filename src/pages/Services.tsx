import { Link } from 'react-router-dom'
import { ArrowRight, Bot, Globe, Layers, Server, Workflow, Zap, type LucideIcon } from 'lucide-react'
import { useSeo } from '../hooks/useSeo'
import { services } from '../data/services'
import InlineIcon from '../components/InlineIcon'
import StructuredData from '../components/StructuredData'

const serviceIcons: Record<(typeof services)[number]['icon'], LucideIcon> = {
  Bot,
  Workflow,
  Server,
  Layers,
  Globe,
  Zap,
}

const scopingOffers = [
  {
    name: 'Describe the work',
    timeline: 'Start with an email brief',
    deliverables: ['Workflow, users and the problem to solve'],
  },
  {
    name: 'Map the system',
    timeline: 'A 3-day scope',
    deliverables: ['User flows', 'Data model', 'Required integrations'],
  },
  {
    name: 'Review the quote',
    timeline: 'Before development begins',
    deliverables: ['Written scope', 'Delivery date', 'One fixed quote'],
  },
]

export default function Services() {
  useSeo({
    title: 'Software Services — Web, Mobile, Backend and SEO | ArixPro',
    description: 'Custom software services from ArixPro: full-stack web platforms, mobile apps, backends and APIs, data pipelines, frontends, chatbots and SEO. Fixed quote after a 3-day scope.',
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
      <section className="section section-capabilities" aria-labelledby="services-page-title">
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
              From backends and data pipelines to full-stack platforms, mobile apps, frontends and chatbots, each service lists its scope and deliverables.
            </p>
          </div>

          <div className="service-card-grid">
            {services.map((service, index) => {
              const Icon = serviceIcons[service.icon]
              return (
                <article className={`service-card interactive-card${index % 2 ? ' service-card-white' : ''}`} key={service.slug}>
                  <Icon className="service-card-icon" size={28} strokeWidth={1.8} aria-hidden="true" />
                  <h2>{service.name}</h2>
                  <p className="service-card-scope">{service.outcome}</p>
                  <ul className="service-card-deliverables">
                    {service.deliverables.map((item) => (
                      <li key={item}>
                        <InlineIcon category="ui" name="check" size={18} className="deliverable-check" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="service-card-footer">
                    <Link to={`/contact?service=${service.slug}`} className="service-card-link">
                      Scope this project <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                    <p>Fixed quote after a 3-day scope.</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Service scoping guide */}
      <section className="section section-consultation" aria-labelledby="consult-heading">
        <div className="container">
          <div className="service-offers">
            <div className="service-scoping-intro">
              <p className="section-label">How we scope the work</p>
              <h2 id="consult-heading">From capability to a fixed scope</h2>
              <p>Before development starts, we turn your requirements into a defined plan and a quote you can approve.</p>
            </div>
            <div className="offer-card-grid">
              {scopingOffers.map((offer, index) => (
                <article className={`offer-card interactive-card${index === 1 ? ' offer-card-featured' : ''}`} key={offer.name}>
                  <p className="offer-timeline">{offer.timeline}</p>
                  <h3>{offer.name}</h3>
                  <ul>
                    {offer.deliverables.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <p className="offer-quote">One fixed quote before code begins.</p>
                </article>
              ))}
            </div>
            <Link to="/process" className="btn btn-outline service-scoping-link">
              See how the process works <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

    </>
  )
}
