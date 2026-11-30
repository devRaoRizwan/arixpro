import { Link } from 'react-router-dom'
import { useSeo } from '../hooks/useSeo'
import { services } from '../data/services'
import InlineIcon, { TechMark } from '../components/InlineIcon'
import StructuredData from '../components/StructuredData'
import { ArrowRight, FileCheck2, Mail, Workflow } from 'lucide-react'

const serviceIcons: Record<(typeof services)[number]['icon'], string> = {
  Bot: 'bot',
  Workflow: 'workflow',
  Server: 'server',
  Layers: 'layers',
  Globe: 'globe',
  Zap: 'gauge',
}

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
          ...services.filter((service) => ['web-platforms-full-stack', 'mobile-apps', 'frontends', 'chatbots'].includes(service.slug)).map((service) => ({
            '@type': 'Service',
            name: service.name,
            description: service.outcome,
            provider: { '@id': 'https://arixpro.com/#organization' },
            areaServed: 'Worldwide',
          })),
        ],
      }} />
      <section className="services-hero" aria-labelledby="services-page-title">
        <div className="container">
          <div className="section-heading">
            <p className="section-label">Engineering Capabilities</p>
            <h1 id="services-page-title">What we engineer &amp; deliver</h1>
            <p className="section-note">
              From backends and data pipelines to full-stack platforms, mobile apps, frontends and chatbots, each service lists its scope and deliverables.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-capabilities services-list" aria-labelledby="services-list-heading">
        <div className="container">
          <h2 id="services-list-heading" className="visually-hidden">Software services</h2>
          <div className="service-card-grid">
            {services.map((service) => {
              return (
                <article id={service.slug} className="service-card interactive-card" key={service.slug}>
                  {service.slug === 'chatbots' ? (
                    <InlineIcon category="tech" name="chatbot" size={28} className="service-card-icon" />
                  ) : service.slug === 'mobile-apps' ? (
                    <span className="service-card-mobile-icons"><InlineIcon category="tech" name="android" size={20} /><InlineIcon category="tech" name="ios" size={20} /></span>
                  ) : (
                    <InlineIcon category="ui" name={serviceIcons[service.icon]} size={28} className="service-card-icon" />
                  )}
                  <h2>{service.name}</h2>
                  <p className="service-card-scope">{service.displayDescription ?? service.outcome}</p>
                  <p className="service-card-section-label">What’s included</p>
                  <ul className="service-card-deliverables">
                    {service.deliverables.map((item) => (
                      <li key={item}>
                        <InlineIcon category="ui" name="check" size={18} className="deliverable-check" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="service-card-section-label service-card-tech-label">Technology</p>
                  <div className="service-stack" role="list" aria-label={`${service.name} technology stack`}>
                    {service.stack.map((technology) => <span className="stack-chip" role="listitem" key={technology}><TechMark label={technology} size={18} /></span>)}
                  </div>
                  <div className="service-card-footer">
                    <Link to={`/contact?service=${service.slug}`} className="service-card-link">
                      Discuss this service
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="service-scope-note" aria-label="Scoping">
        <div className="container service-scope-note-inner">
          <p>Every engagement starts with a scope and <strong>one fixed quote.</strong></p>
          <Link to="/process">See how the process works <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="section services-offers" aria-labelledby="services-offers-heading">
        <div className="container">
          <div className="section-heading">
            <p className="section-label">Offers</p>
            <h2 id="services-offers-heading">Scoping options</h2>
          </div>
          <div className="offer-card-grid">
            {[
              { name: 'Describe the work', timeline: 'Start with an email brief', deliverables: ['Workflow, users and the problem to solve'], icon: Mail },
              { name: 'Map the system', timeline: 'A 3-day scope', deliverables: ['User flows', 'Data model', 'Required integrations'], icon: Workflow },
              { name: 'Review the quote', timeline: 'Before development begins', deliverables: ['Written scope', 'Delivery date', 'One fixed quote'], icon: FileCheck2 },
            ].map((offer) => (
              <article className="offer-card" key={offer.name}>
                <div className="offer-card-step">
                  <span className="offer-icon" aria-hidden="true"><offer.icon size={20} strokeWidth={1.8} /></span>
                  <span className="offer-timeline">{offer.timeline}</span>
                </div>
                <h3>{offer.name}</h3>
                <ul>{offer.deliverables.map((item) => (
                  <li key={item}><InlineIcon category="ui" name="check" size={16} /><span>{item}</span></li>
                ))}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

    </>
  )
}
