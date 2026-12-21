import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Bot,
  CircleCheck,
  ClipboardCheck,
  Globe,
  KeyRound,
  LayoutDashboard,
  Mail,
  Map,
  MessageCircle,
  PenTool,
  ReceiptText,
  Rocket,
  SearchCheck,
  Server,
  ShieldCheck,
  Smartphone,
  Workflow,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { TechMark } from '../components/InlineIcon'
import Reveal from '../components/Reveal'
import StructuredData from '../components/StructuredData'
import { services } from '../data/services'
import { site } from '../data/site'
import { useSeo } from '../hooks/useSeo'

const serviceIcons: Record<(typeof services)[number]['icon'], LucideIcon> = {
  Globe,
  LayoutDashboard,
  Smartphone,
  Server,
  Bot,
  Workflow,
  Wrench,
  MessageCircle,
}

const serviceTechStacks: Record<string, { iconName: string; label: string }[]> = {
  'service-websites': [
    { iconName: 'wordpress', label: 'WordPress' },
    { iconName: 'react', label: 'React' },
    { iconName: 'tailwind-css', label: 'Tailwind CSS' },
    { iconName: 'cloudflare', label: 'Cloudflare' },
  ],
  'service-platforms': [
    { iconName: 'react', label: 'React' },
    { iconName: 'typescript', label: 'TypeScript' },
    { iconName: 'fastapi', label: 'FastAPI' },
    { iconName: 'postgresql', label: 'PostgreSQL' },
  ],
  'service-mobile': [
    { iconName: 'flutter', label: 'Flutter' },
    { iconName: 'dart', label: 'Dart' },
    { iconName: 'android', label: 'Android' },
    { iconName: 'ios', label: 'iOS' },
  ],
  'service-backend': [
    { iconName: 'python', label: 'Python' },
    { iconName: 'fastapi', label: 'FastAPI' },
    { iconName: 'django', label: 'Django' },
    { iconName: 'postgresql', label: 'PostgreSQL' },
  ],
  'service-automation': [
    { iconName: 'python', label: 'Python' },
    { iconName: 'selenium', label: 'Selenium' },
    { iconName: 'celery', label: 'Celery' },
    { iconName: 'redis', label: 'Redis' },
  ],
  'service-pipelines': [
    { iconName: 'celery', label: 'Celery' },
    { iconName: 'rabbitmq', label: 'RabbitMQ' },
    { iconName: 'redis', label: 'Redis' },
    { iconName: 'docker', label: 'Docker' },
  ],
  'service-rescue': [
    { iconName: 'docker', label: 'Docker' },
    { iconName: 'githubactions', label: 'GitHub Actions' },
    { iconName: 'postgresql', label: 'PostgreSQL' },
    { iconName: 'redis', label: 'Redis' },
  ],
  'service-chatbots': [
    { iconName: 'python', label: 'Python' },
    { iconName: 'langchain', label: 'LangChain' },
    { iconName: 'fastapi', label: 'FastAPI' },
    { iconName: 'whatsapp', label: 'WhatsApp' },
  ],
}

const proofPoints = [
  { icon: Mail, title: 'Email-first', detail: 'Reply within one business day.' },
  { icon: Rocket, title: 'Week-1 staging', detail: 'See progress early.' },
  { icon: KeyRound, title: '100% code ownership', detail: 'Your repo, your IP.' },
  { icon: ShieldCheck, title: '30-day warranty', detail: 'Support after launch.' },
]

const startingSteps = [
  {
    icon: Mail,
    title: 'Email brief',
    detail: 'Tell us your goals, users, and deadline. No forced calls.',
  },
  {
    icon: Map,
    title: '3-day scope',
    detail: 'Map the features, risks, and timeline before development.',
  },
  {
    icon: ReceiptText,
    title: 'One fixed quote',
    detail: 'Approve the scope and price before the build begins.',
  },
]

const includedServices = [
  { icon: PenTool, label: 'UI/UX design' },
  { icon: ClipboardCheck, label: 'QA testing' },
  { icon: SearchCheck, label: 'Technical SEO' },
]

export default function Services() {
  useSeo({
    title: 'Custom Software Services | Web, SaaS, Mobile & Automation | ArixPro',
    description: 'ArixPro designs and builds custom websites, web platforms, mobile apps, APIs, automations, data pipelines, and chatbots.',
    canonical: 'https://arixpro.com/services',
  })

  return (
    <div className="services-page">
      <StructuredData data={{
        '@context': 'https://schema.org',
        '@type': 'OfferCatalog',
        name: 'Custom software services from ArixPro',
        url: `${site.url}/services`,
        itemListElement: services.map((service) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: service.name,
            description: service.outcome,
            image: `${site.url}${service.image}`,
            provider: { '@id': `${site.url}/#organization` },
            areaServed: 'Worldwide',
          },
        })),
      }} />

      <section className="services-hero" aria-labelledby="services-page-title">
        <div className="container services-container">
          <div className="services-hero-grid">
            <div className="services-hero-copy">
              <h1 id="services-page-title">Software services, scoped properly.</h1>
              <p className="services-hero-intro">
                Websites, platforms, mobile apps, backends, and automation.
              </p>
              <p className="services-hero-support">
                Email brief first, fixed quote after a 3-day scope.
              </p>
              <div className="services-hero-actions">
                <Link to="/contact" className="services-button services-button-primary">
                  Start a project <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link to="/work" className="services-button services-button-secondary">
                  See our work <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <aside className="services-start-card" aria-label="Clear scope and delivery">
              <h2>Clear scope. Proper delivery.</h2>
              <ul>
                <li>
                  <span className="services-card-icon"><Mail size={19} aria-hidden="true" /></span>
                  <span><strong>Email brief first</strong><small>Tell us the goal in your own words.</small></span>
                </li>
                <li>
                  <span className="services-card-icon"><SearchCheck size={19} aria-hidden="true" /></span>
                  <span><strong>3-day scope</strong><small>Map features, risks, and timeline.</small></span>
                </li>
                <li>
                  <span className="services-card-icon"><ReceiptText size={19} aria-hidden="true" /></span>
                  <span><strong>One fixed quote</strong><small>Agreed before the build.</small></span>
                </li>
                <li>
                  <span className="services-card-icon"><Rocket size={19} aria-hidden="true" /></span>
                  <span><strong>Week-1 staging</strong><small>See working progress early.</small></span>
                </li>
              </ul>
              <div className="services-card-email">
                <div className="services-card-email-copy">
                  <span className="services-card-email-icon"><Mail size={19} aria-hidden="true" /></span>
                  <span>
                    <strong>Not sure where to start?</strong>
                    <small>Send a short brief. We reply with feasibility notes.</small>
                  </span>
                </div>
                <a className="services-card-email-button" href="mailto:contact@arixpro.com">
                  contact@arixpro.com <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="services-proof" aria-label="Project commitments">
        <div className="container services-container">
          <div className="services-proof-strip">
            {proofPoints.map(({ icon: Icon, title, detail }) => (
              <div className="services-proof-item" key={title}>
                <span className="services-proof-icon"><Icon size={20} aria-hidden="true" /></span>
                <span><strong>{title}</strong><small>{detail}</small></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="services-build" aria-labelledby="services-build-heading">
        <div className="container services-container">
          <header className="services-section-heading">
            <h2 id="services-build-heading">What we build</h2>
          </header>

          <div className="services-rows">
            {services.map((service, index) => {
              const Icon = serviceIcons[service.icon]
              const anchorId = service.slug.replace(/^service-/, '')
              return (
                <Reveal delay={Math.min(index * 45, 315)} key={service.slug}>
                  <article
                    id={anchorId}
                    className={`service-row${index % 2 === 1 ? ' service-row-image-left' : ''}`}
                    style={{ '--service-accent': service.accent } as CSSProperties}
                  >
                    <div className="service-row-copy">
                      <div className="service-row-kicker">
                        <span className="service-row-icon" aria-hidden="true"><Icon size={20} strokeWidth={1.8} /></span>
                        <span>{service.label}</span>
                      </div>
                      <h3>{service.name}</h3>
                      <p className="service-row-outcome">{service.outcome}</p>
                      <ul className="service-row-deliverables" aria-label={`${service.name} includes`}>
                        {service.deliverables.map((item) => (
                          <li key={item}><CircleCheck size={19} strokeWidth={1.8} aria-hidden="true" /><span>{item}</span></li>
                        ))}
                      </ul>
                      <div className="service-tech-row">
                        {serviceTechStacks[service.slug].map(({ iconName, label }) => (
                          <TechMark key={iconName} label={label} iconName={iconName} size={22} />
                        ))}
                      </div>
                      <p className="service-best-for"><span>Best for</span> {service.bestFor}</p>
                      <div className="service-row-actions">
                        <Link to={`/contact?service=${service.slug}`} className="services-button services-button-primary">
                          Discuss this service <ArrowRight size={17} aria-hidden="true" />
                        </Link>
                        <Link to={service.relatedPath} className="services-button service-related-button">
                          {service.relatedLabel} <ArrowRight size={16} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                    <div className="service-row-media">
                      <div className="service-image-frame">
                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          width="1280"
                          height="800"
                          loading={index === 0 ? 'eager' : 'lazy'}
                          decoding="async"
                          fetchPriority={index === 0 ? 'high' : 'auto'}
                        />
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>

          <div className="services-included-strip">
            <span>Also included where needed:</span>
            <div className="services-included-items">
              {includedServices.map(({ icon: Icon, label }) => (
                <span key={label}><Icon size={19} strokeWidth={1.8} aria-hidden="true" />{label}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="services-starting" aria-labelledby="services-starting-heading">
        <div className="container services-container">
          <header className="services-section-heading">
            <h2 id="services-starting-heading">How every project starts</h2>
          </header>
          <div className="services-starting-grid">
            {startingSteps.map(({ icon: Icon, title, detail }) => (
              <article className="services-starting-card" key={title}>
                <span className="services-starting-icon"><Icon size={21} strokeWidth={1.8} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-closing" aria-labelledby="services-closing-heading">
        <div className="container services-container services-closing-inner">
          <div>
            <h2 id="services-closing-heading">Have something to build? Send a brief.</h2>
            <p>We will reply with feasibility notes within one business day.</p>
          </div>
          <div className="services-closing-actions">
            <Link to="/contact" className="services-button services-button-light">
              Start a project <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a href={`mailto:${site.email}`}><Mail size={17} aria-hidden="true" />{site.email}</a>
          </div>
        </div>
      </section>
    </div>
  )
}
