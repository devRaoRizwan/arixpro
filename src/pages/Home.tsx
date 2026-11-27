import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Server,
  Database,
  Zap,
  Cloud,
  Layout,
} from 'lucide-react'
import InlineIcon, { TechMark } from '../components/InlineIcon'
import { useSeo } from '../hooks/useSeo'
import { services } from '../data/services'
import { artifactProjects } from '../data/projects'
import { faqs } from '../data/faq'
import SectionHeading from '../components/SectionHeading'
import ClosingCta from '../components/ClosingCta'
import Reveal from '../components/Reveal'
import ProjectArtifact from '../components/ProjectArtifact'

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

export default function Home() {
  useSeo({
    title: 'ArixPro | Backend-first software studio in Lahore',
    description:
      'ArixPro is a custom software studio that builds Python backends, APIs and SaaS platforms for startups and growing businesses. We quote a fixed price before any code exists. At handover, the code, the cloud accounts and the IP are yours.',
    canonical: 'https://arixpro.com/',
  })

  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => (prev === idx ? null : idx))
  }

  const homeFaqs = [
    ...faqs.slice(0, 3),
    {
      question: 'Do I have to get on a call?',
      answer:
        "No. The brief, the feasibility notes, the scope and the fixed quote can all run over email. If you'd like a call at any point, we'll arrange one — it's your choice, never a requirement.",
    },
    ...faqs.slice(3, 4),
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="hero" aria-labelledby="hero-heading">
        <div className="container">
          <div className="hero__sign-wrap" aria-hidden="true">
            <video
              autoPlay
              muted
              loop
              playsInline
              poster="/brand/arixpro-sign.png"
              className="hero__sign-video"
            >
              <source src="/brand/arixpro-sign-animation-hero.webm" type="video/webm" />
              <img
                src="/brand/arixpro-sign-animation-hero.gif"
                alt=""
                className="hero__sign-fallback"
              />
            </video>
            <img
              src="/brand/arixpro-sign.png"
              alt=""
              className="hero__sign-static"
            />
          </div>

          <p className="hero__label">
            Software Studio
          </p>

          <h1 id="hero-heading">
            Backends that don't{' '}
            <span style={{ color: 'var(--violet)' }}>break</span> when you
            grow.
          </h1>

          <div className="hero__route-line" aria-hidden="true">
            <svg viewBox="0 0 600 24" fill="none" preserveAspectRatio="none">
              <circle cx="4" cy="4" r="3.5" fill="#5B2EE5" />
              <path
                className="hero__route-path"
                d="M 4 4 H 280 L 300 20 H 596"
                stroke="#5B2EE5"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="596" cy="20" r="3.5" fill="#5B2EE5" />
            </svg>
          </div>

          <p className="hero__sub">
            ArixPro is a software studio that builds Python backends, APIs and
            SaaS platforms for startups and growing businesses. We quote a fixed price
            before any code exists. At handover, the code, the cloud accounts and the IP
            are yours.
          </p>
          <div className="hero__actions">
            <Link to="/contact" className="btn btn-primary">
              Start a project <ArrowRight size={16} className="btn-arrow" />
            </Link>
            <Link to="/work" className="btn btn-outline-light">
              See our work
            </Link>
          </div>
        </div>
      </section>

      {/* Proof Strip */}
      <div className="proof-strip">
        <div className="container">
          <div className="proof-strip__inner">
            <div className="proof-item">
              <div className="proof-item__stat">100k+ daily requests</div>
              <div className="proof-item__label">
                High-throughput Python &amp; Django APIs in production
              </div>
            </div>
            <div className="proof-item">
              <div className="proof-item__stat">3 active products</div>
              <div className="proof-item__label">
                Designed, built and maintained end-to-end by this studio
              </div>
            </div>
            <div className="proof-item">
              <div className="proof-item__stat">100% code ownership</div>
              <div className="proof-item__label">
                Repository, cloud accounts and IP transferred on launch day
              </div>
            </div>
            <div className="proof-item">
              <div className="proof-item__stat">Fixed quotes</div>
              <div className="proof-item__label">
                You talk to the engineers doing the work, the quote is fixed before we start, and the code is yours at handover.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services */}
      <section className="section section--dots" id="services" aria-labelledby="services-heading">
        <div className="container">
          <Reveal>
            <SectionHeading
              label="Capabilities"
              title="What we build"
              note="Automated scrapers, data pipelines, APIs and backends. Server-side work is the whole practice."
            />
            <div className="capability-sheet">
              {services.map((service) => (
                <article className="capability-row" key={service.slug}>
                  <h3 className="capability-row__name">
                    <CapabilityIcon slug={service.slug} />
                    {service.name}
                  </h3>
                  <div className="capability-row__detail">
                    <p>{service.outcome}</p>
                    <Link to={`/contact?service=${service.slug}`} className="capability-row__link">
                      Scope this project
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            <div style={{ marginTop: '40px', textAlign: 'center' }}>
              <Link to="/services" className="btn btn-outline">
                Explore all engineering capabilities <ArrowRight size={16} className="btn-arrow" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Selected Work */}
      <section className="section" id="work" aria-labelledby="work-heading">
        <div className="container">
          <Reveal>
            <SectionHeading
              label="Selected Work"
              title="Products we built"
              note="Our own products, designed and built end-to-end by this studio: public, live, and inspectable. No confidential-client theatre."
            />
            <div className="project-artifact-list">
              {artifactProjects.map((project, index) => (
                <ProjectArtifact
                  key={project.slug}
                  project={project}
                  reverse={index === 1}
                  linkText="Case study →"
                  linkClassName="project-artifact__link mono"
                  titleTag="h3"
                  showListingCount={project.slug === 'jobharvester'}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="home-sign-divider" aria-hidden="true">
        <img src="/brand/arixpro-sign.png" alt="" />
      </section>

      {/* How We Work */}
      <section className="section section--dots" id="process" aria-labelledby="process-heading">
        <div className="container">
          <Reveal>
            <SectionHeading
              label="How We Work"
              title="Fixed quote. Weekly proof."
              note="You review working software through a private staging link in the first week."
            />
            <div className="process-grid">
              <div className="process-step">
                <div className="process-step__badge mono" aria-hidden="true">01</div>
                <div className="process-step__label">Step 01 · Days 1 to 3</div>
                <h3><InlineIcon category="ui" name="file-text" size={20} /> Scope &amp; fixed quote</h3>
                <p>
                  We map your user flows and data model, then quote a fixed price
                  and date. You approve before any code exists. All of it runs over
                  email, unless you'd rather talk.
                </p>
              </div>
              <div className="process-step">
                <div className="process-step__badge mono" aria-hidden="true">02</div>
                <div className="process-step__label">Step 02 · Week 1</div>
                <h3><InlineIcon category="ui" name="eye" size={20} /> Staging link, live</h3>
                <p>
                  A private staging URL with the real database and auth: click
                  through actual software in week 1, not mockups.
                </p>
              </div>
              <div className="process-step">
                <div className="process-step__badge mono" aria-hidden="true">03</div>
                <div className="process-step__label">Step 03 · Weekly</div>
                <h3><InlineIcon category="ui" name="hammer" size={20} /> Builds you can test</h3>
                <p>
                  Staging updates on every milestone, with a short written note on
                  what changed and what comes next.
                </p>
              </div>
              <div className="process-step">
                <div className="process-step__badge mono" aria-hidden="true">04</div>
                <div className="process-step__label">Step 04 · Launch</div>
                <h3><InlineIcon category="ui" name="key-round" size={20} /> Handover, all yours</h3>
                <p>
                  Production deploy, then full transfer: repository, cloud
                  accounts, and docs. 30 days of post-launch fixes included.
                </p>
              </div>
            </div>

            {/* Stack block */}
            <div className="stack-block">
              <div className="stack-block__label">Our Tech Stack</div>

              <div className="stack-grid">
                <div className="stack-row">
                  <div className="stack-row__category">
                    <Server size={15} className="stack-category-icon" aria-hidden="true" />
                    <span>Backend</span>
                  </div>
                  <div className="stack-row__items">
                    <TechMark label="Python" />
                    <TechMark label="Django" />
                    <TechMark label="FastAPI" />
                    <TechMark label="Flask" />
                  </div>
                </div>

                <div className="stack-row">
                  <div className="stack-row__category">
                    <Database size={15} className="stack-category-icon" aria-hidden="true" />
                    <span>Data</span>
                  </div>
                  <div className="stack-row__items">
                    <TechMark label="PostgreSQL" />
                    <TechMark label="Redis" />
                    <TechMark label="MongoDB" />
                  </div>
                </div>

                <div className="stack-row">
                  <div className="stack-row__category">
                    <Zap size={15} className="stack-category-icon" aria-hidden="true" />
                    <span>Async</span>
                  </div>
                  <div className="stack-row__items">
                    <TechMark label="Celery" />
                    <TechMark label="RabbitMQ" />
                  </div>
                </div>

                <div className="stack-row">
                  <div className="stack-row__category">
                    <Cloud size={15} className="stack-category-icon" aria-hidden="true" />
                    <span>Infra</span>
                  </div>
                  <div className="stack-row__items">
                    <TechMark label="Docker" />
                    <TechMark label="AWS" />
                    <TechMark label="GitHub Actions" />
                  </div>
                </div>

                <div className="stack-row">
                  <div className="stack-row__category">
                    <Layout size={15} className="stack-category-icon" aria-hidden="true" />
                    <span>Frontend</span>
                  </div>
                  <div className="stack-row__items">
                    <TechMark label="React" />
                    <TechMark label="TypeScript" />
                  </div>
                </div>
              </div>

              <p className="stack-note">
                If we cannot defend it in a technical interview, it does not go on
                this page.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" id="faq" aria-labelledby="faq-heading">
        <div className="container">
          <Reveal>
            <SectionHeading
              label="FAQ"
              title="Questions clients usually ask"
            />
            <div className="faq-list">
              {homeFaqs.map((faq, idx) => (
                <div className="faq-item" key={idx}>
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={openFaq === idx}
                    aria-controls={`faq-answer-${idx}`}
                  >
                    <span>{faq.question}</span>
                    <span
                      className="faq-indicator mono"
                      aria-hidden="true"
                    >
                      {openFaq === idx ? '−' : '+'}
                    </span>
                  </button>
                  <div
                    id={`faq-answer-${idx}`}
                    className={`faq-answer ${openFaq === idx ? 'open' : ''}`}
                  >
                    <div className="faq-answer-inner">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Closing CTA */}
      <ClosingCta />
    </>
  )
}
