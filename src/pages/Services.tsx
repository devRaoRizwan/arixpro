import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useSeo } from '../hooks/useSeo'
import { services } from '../data/services'
import ClosingCta from '../components/ClosingCta'
import InlineIcon, { TechMark } from '../components/InlineIcon'

function serviceIcon(slug: string): string | undefined {
  const icons: Record<string, string> = {
    'web-scraping-crawling': 'bot',
    'python-pipelines': 'workflow',
    'custom-backend-apis': 'server',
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
    title: 'Services & Capabilities | ArixPro',
    description:
      'ArixPro builds crawlers, Python data pipelines, REST APIs and web applications. Service details include core stacks and deliverables.',
    canonical: 'https://arixpro.com/services',
  })

  return (
    <>
      {/* Services offerings */}
      <section className="section section--dots" aria-labelledby="services-page-title">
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
              Each service lists its core stack and deliverables.
            </p>
          </div>

          <div className="capability-sheet">
            {services.map((service) => (
              <article className="capability-row capability-row--detailed" key={service.slug}>
                <h2 className="capability-row__name">
                  <CapabilityIcon slug={service.slug} />
                  {service.name}
                </h2>
                <div className="capability-row__detail">
                  <p>{service.outcome}</p>
                  <p className="capability-row__label">What we deliver</p>
                  <ul className="capability-row__deliverables">
                    {service.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="capability-row__stack" aria-label="Technology stack">
                    {service.stack.map((item) => (
                      <TechMark key={item} label={item} size={20} />
                    ))}
                  </div>
                  <Link
                    to={`/contact?service=${service.slug}`}
                    className="capability-row__link"
                  >
                    Scope this project
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Consultation Band */}
      <section className="section section--ink" aria-labelledby="consult-heading">
        <div className="container">
          <div className="services-cta-banner">
            <div style={{ maxWidth: '64ch' }}>
              <p className="section-label" style={{ marginBottom: '12px' }}>
                Direct Engineering Review
              </p>
              <h2
                id="consult-heading"
                style={{ color: 'var(--paper)', marginBottom: '16px' }}
              >
                Have a custom technical challenge?
              </h2>
              <p
                style={{
                  color: 'rgba(250,250,248,0.82)',
                  fontSize: '1.0625rem',
                  lineHeight: 1.6,
                }}
              >
                Bring a scraping cluster, an event-driven worker pipeline or a web platform idea.
                An engineer can review its feasibility, architecture and scope with you.
              </p>
            </div>
            <div>
              <Link
                to="/contact"
                className="btn btn-primary"
                style={{
                  background: 'var(--paper)',
                  color: 'var(--ink)',
                  borderColor: 'var(--paper)',
                }}
              >
                Start a project discussion <ArrowRight size={16} className="btn-arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <ClosingCta />
    </>
  )
}
