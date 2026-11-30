import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import InlineIcon, { TechMark } from '../components/InlineIcon'
import { useSeo } from '../hooks/useSeo'
import { artifactProjects } from '../data/projects'
import { homeFaqs } from '../data/faq'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import ProjectArtifact, { ProjectArtifactImage } from '../components/ProjectArtifact'
import LiveApiTerminal from '../components/LiveApiTerminal'
import LiveListingCount from '../components/LiveListingCount'
import StructuredData from '../components/StructuredData'
import { services } from '../data/services'

const HERO_WORDS = ['break', 'crash', 'drop', 'fail']

const techStackGroups = [
  { technologies: ['Python', 'Django', 'FastAPI', 'Flask'] },
  { technologies: ['PostgreSQL', 'Redis', 'MongoDB'] },
  { technologies: ['Celery', 'RabbitMQ'] },
  { technologies: ['Docker', 'AWS', 'GitHub Actions'] },
  { technologies: ['React', 'React Native', 'TypeScript'] },
  { technologies: ['Flutter', 'iOS', 'Android', 'WordPress'] },
]

function TechStackTicker() {
  return (
    <div
      className="stack-ticker"
      role="region"
      aria-label="Technology stack"
      tabIndex={0}
    >
      <div className="stack-ticker-track">
        {[0, 1].map((copy) => (
          <div
            className="stack-ticker-sequence"
            key={copy}
            aria-hidden={copy === 1 ? true : undefined}
          >
            {techStackGroups.map((group) => (
              <div className="stack-ticker-group" key={group.technologies[0]}>
                {group.technologies.map((technology) => (
                  <span className="stack-chip" key={technology}>
                    <TechMark label={technology} size={18} />
                  </span>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function HeroWordRotator() {
  const [activeWord, setActiveWord] = useState('break')
  const [outgoingWord, setOutgoingWord] = useState<string | null>(null)
  const [incomingVisible, setIncomingVisible] = useState(false)
  const [slotWidth, setSlotWidth] = useState<number | null>(null)
  const measureRef = useRef<HTMLSpanElement>(null)
  const activeWordRef = useRef('break')
  const wordWidthsRef = useRef<Record<string, number>>({})

  useLayoutEffect(() => {
    const measuredWidth = measureRef.current?.getBoundingClientRect().width
    if (measuredWidth !== undefined) {
      wordWidthsRef.current[activeWord] = measuredWidth
      if (!outgoingWord) setSlotWidth(measuredWidth)
    }

    if (!outgoingWord) return

    setIncomingVisible(false)
    const animationFrame = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setIncomingVisible(true))
    })
    const transitionTimeout = window.setTimeout(() => setOutgoingWord(null), 200)
    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.clearTimeout(transitionTimeout)
    }
  }, [activeWord, outgoingWord])

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let interval: number | undefined
    const syncMotionPreference = () => {
      if (interval !== undefined) window.clearInterval(interval)
      interval = undefined
      if (motionPreference.matches) return
      interval = window.setInterval(() => {
        const currentWord = activeWordRef.current
        const nextWord = HERO_WORDS[(HERO_WORDS.indexOf(currentWord) + 1) % HERO_WORDS.length]
        setOutgoingWord(currentWord)
        setSlotWidth(wordWidthsRef.current[currentWord] ?? 0)
        activeWordRef.current = nextWord
        setActiveWord(nextWord)
      }, 3000)
    }
    syncMotionPreference()
    motionPreference.addEventListener('change', syncMotionPreference)
    return () => {
      if (interval !== undefined) window.clearInterval(interval)
      motionPreference.removeEventListener('change', syncMotionPreference)
    }
  }, [])

  return (
    <span
      className="hero-word-slot"
      aria-hidden="true"
      style={slotWidth === null ? undefined : { width: `${slotWidth}px` }}
    >
      <span className="hero-word-measure" ref={measureRef}>{activeWord}</span>
      {outgoingWord && (
        <span className={`hero-word-outgoing${incomingVisible ? ' hero-word-exiting' : ''}`}>
          {outgoingWord}
        </span>
      )}
      <span className={`hero-word-active${outgoingWord && !incomingVisible ? ' hero-word-entering' : ''}`}>
        {activeWord}
      </span>
    </span>
  )
}

export default function Home() {
  useSeo({
    title: 'ArixPro | Custom Software Built in Lahore',
    description: 'ArixPro builds custom software in Lahore for clients worldwide: web platforms, mobile apps, backends, pipelines, chatbots and SEO. Fixed quote after a 3-day scope, full code ownership.',
    canonical: 'https://arixpro.com/',
  })

  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const toggleFaq = (idx: number) => {
    setOpenFaq((prev) => (prev === idx ? null : idx))
  }

  return (
    <>
      <StructuredData data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: homeFaqs.map((faq) => ({
          '@type': 'Question', name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      }} />
      {/* Hero Section */}
      <section className="hero" aria-labelledby="hero-heading">
        <div className="container hero-layout">
          <div className="hero-copy hero-main">
            <p className="hero-label">Software Studio</p>

            <h1 id="hero-heading">
              <span aria-hidden="true">Custom software that does not </span>
              <HeroWordRotator />
              <span aria-hidden="true"> when you grow.</span>
              <span className="visually-hidden">Custom software that does not break when you grow.</span>
            </h1>
            <p className="hero-sub">
              Web platforms, mobile apps, backends, data pipelines, frontends, chatbots and SEO. Scoped over email, one fixed quote, code fully yours.
            </p>
            <div className="hero-actions">
              <Link to="/work" className="btn btn-primary">
                See our work
                <ArrowRight size={16} className="btn-arrow" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <LiveApiTerminal />
        </div>

        <div className="container hero-showcase-container">
          <div className="hero-showcase" role="group" aria-label="ArixPro products">
            {artifactProjects.map((project, index) => (
              <Link
                className={`hero-showcase-card${index === 1 ? ' hero-showcase-card-middle' : index === 0 ? ' hero-showcase-card-left' : ' hero-showcase-card-right'}`}
                to={`/work/${project.slug}`}
                key={project.slug}
                aria-label={`View ${project.name}`}
              >
                <ProjectArtifactImage project={project} variant="detail" loading={index === 0 ? 'eager' : 'lazy'} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="proof-band" aria-label="ArixPro in numbers">
        <div className="container">
          <h2 className="proof-band-heading">ArixPro in numbers</h2>
          <div className="proof-stat-grid">
            <article className="proof-stat-card interactive-card">
              <p className="proof-stat-value">100k+</p>
              <p>requests a day behind the studio’s APIs</p>
            </article>
            <article className="proof-stat-card interactive-card">
              <p className="proof-stat-value"><LiveListingCount countOnly /></p>
              <p>live listings on our own platform today</p>
            </article>
            <article className="proof-stat-card interactive-card">
              <p className="proof-stat-value">30 days</p>
              <p>warranty on every build</p>
            </article>
            <article className="proof-stat-card interactive-card">
              <p className="proof-stat-value">100%</p>
              <p>code ownership, always</p>
            </article>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section section-capabilities" id="services" aria-labelledby="services-heading">
        <div className="container">
          <Reveal>
            <SectionHeading
              label="Capabilities"
              title="What we build"
              note="We build and connect the software businesses need, from data pipelines and APIs to full web products and mobile apps."
            />
            <div className="home-service-grid">
              {services.map((service) => (
                <article className="home-service-card interactive-card" key={service.slug}>
                  {service.slug === 'chatbots' ? <InlineIcon category="tech" name="chatbot" size={24} />
                    : service.slug === 'mobile-apps' ? <span className="service-card-mobile-icons"><InlineIcon category="tech" name="android" size={20} /><InlineIcon category="tech" name="ios" size={20} /></span>
                    : <InlineIcon category="ui" name={{ Bot: 'bot', Workflow: 'workflow', Server: 'server', Layers: 'layers', Globe: 'globe', Zap: 'gauge' }[service.icon]} size={24} />}
                  <h3>{service.name}</h3>
                  <p>{service.displayDescription ?? service.outcome}</p>
                  <div className="service-stack" aria-label={`${service.name} technology stack`}>
                    {service.stack.map((technology) => <span className="stack-chip" key={technology}><TechMark label={technology} size={18} /></span>)}
                  </div>
                  <p className="capability-row-closing">Fixed quote after a 3-day scope.</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Selected Work */}
      <section className="section section-work" id="work" aria-labelledby="work-heading">
        <div className="container">
          <Reveal>
            <SectionHeading
              label="Selected Work"
              title="Products we built"
              note="ArixPro designed and built these products. Each is public, live and inspectable."
            />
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
          </Reveal>
        </div>
      </section>

      {/* How We Work */}
      <section className="section section-dots" id="process" aria-labelledby="process-heading">
        <div className="container">
          <Reveal>
            <SectionHeading
              label="How We Work"
              title="Fixed quote. Weekly proof."
              note="You review working software through a private staging link in the first week."
            />
            <div className="process-grid">
              <div className="process-step interactive-card">
                <div className="process-step-badge mono" aria-hidden="true">01</div>
                <div className="process-step-label">Before development</div>
                <h3><InlineIcon category="ui" name="file-text" size={20} /> Scope &amp; fixed quote</h3>
                <p>
                  We turn requirements into user flows, a data model and a scope.
                </p>
              </div>
              <div className="process-step interactive-card">
                <div className="process-step-badge mono" aria-hidden="true">02</div>
                <div className="process-step-label">First week</div>
                <h3><InlineIcon category="ui" name="eye" size={20} /> Staging link, live</h3>
                <p>
                  We share a staging link to try the working interface and sign-in.
                </p>
              </div>
              <div className="process-step interactive-card">
                <div className="process-step-badge mono" aria-hidden="true">03</div>
                <div className="process-step-label">At each milestone</div>
                <h3><InlineIcon category="ui" name="hammer" size={20} /> Builds you can test</h3>
                <p>
                  We update staging and send a note on what changed.
                </p>
              </div>
              <div className="process-step interactive-card">
                <div className="process-step-badge mono" aria-hidden="true">04</div>
                <div className="process-step-label">Launch</div>
                <h3><InlineIcon category="ui" name="key-round" size={20} /> Handover, all yours</h3>
                <p>
                  At launch, we transfer the repository, cloud accounts and documentation to you.
                </p>
              </div>
            </div>

            {/* Stack block */}
            <div className="stack-block">
              <div className="stack-block-heading">
                <h3>Our Tech Stack</h3>
              </div>
              <TechStackTicker />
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
                <div className="faq-item interactive-card" key={idx}>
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

      <section className="home-cta-section" aria-labelledby="home-cta-heading">
        <div className="container">
          <div className="home-cta-card interactive-card">
            <div>
              <p className="section-label">Start a project</p>
              <h2 id="home-cta-heading">Ready to scope your software?</h2>
              <p>Share a brief and get feasibility notes, a scope and one fixed quote before any code is written.</p>
            </div>
            <Link to="/contact" className="btn btn-primary">
              Contact <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="products-band" aria-labelledby="products-band-heading">
        <div className="container">
          <h2 id="products-band-heading">Built and run by ArixPro</h2>
          <ul className="products-band-list">
            <li>
              <Link className="interactive-card" to="/work/jobharvester">
                <span className="products-band-name">JobHarvester</span>
                <span>Job aggregation for the Pakistani tech market, live today.</span>
              </Link>
            </li>
            <li>
              <Link className="interactive-card" to="/work/bomwatcher">
                <span className="products-band-name">BOMWatcher</span>
                <span>An AI bill of materials for your GitHub repos.</span>
              </Link>
            </li>
            <li>
              <Link className="interactive-card" to="/work/sitescopia">
                <span className="products-band-name">SiteScopia</span>
                <span>Website health checks, every finding with proof and a fix.</span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

    </>
  )
}
