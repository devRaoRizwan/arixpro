import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import InlineIcon, { TechMark } from '../components/InlineIcon'
import { useSeo } from '../hooks/useSeo'
import { artifactProjects } from '../data/projects'
import { homeFaqs } from '../data/faq'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { ProjectArtifactImage } from '../components/ProjectArtifact'
import StructuredData from '../components/StructuredData'
import { services } from '../data/services'

const HERO_WORDS = ['break', 'crash', 'drop', 'fail']
const HERO_CAPABILITIES = ['Web platforms', 'Mobile apps', 'Backends', 'Data pipelines', 'Frontends', 'Chatbots', 'SEO']

const techStackGroups = [
  { name: 'Backend and APIs', technologies: ['Python', 'Django', 'FastAPI', 'Flask', 'PostgreSQL', 'MongoDB', 'Redis', 'Celery', 'RabbitMQ', 'Docker', 'Stripe', 'JWT', 'Selenium', 'Playwright', 'BeautifulSoup'] },
  { name: 'Mobile Apps', technologies: ['Flutter', 'Dart', 'React Native', 'Swift', 'Kotlin', 'Java', 'Android', 'iOS', 'XML'] },
  { name: 'Frontend', technologies: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS', 'Tailwind CSS', 'Vite', 'WordPress'] },
  { name: 'Chatbots and AI', technologies: ['OpenAI', 'LangChain', 'WhatsApp'] },
  { name: 'Cloud and DevOps', technologies: ['GitHub Actions', 'AWS', 'Cloudflare', 'Render', 'Vercel'] },
]

const textOnlyTechnologies = new Set(['Java', 'OpenAI', 'AWS', 'Playwright', 'BeautifulSoup'])
const homeServiceStacks: Record<string, string[]> = {
  'mobile-apps': ['Flutter', 'React Native', 'Dart', 'Android', 'iOS'],
  frontends: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS', 'Tailwind CSS', 'Vite'],
  chatbots: ['OpenAI', 'LangChain', 'WhatsApp'],
}
const homeServiceMarks: Record<string, string[]> = {
  'mobile-apps': ['Flutter', 'Android', 'iOS'],
  frontends: ['React', 'TypeScript'],
  chatbots: ['LangChain', 'WhatsApp'],
}

function TechStackGroups() {
  return (
    <div className="stack-groups">
      {techStackGroups.map((group) => (
        <div className="stack-group" key={group.name}>
          <p className="section-label stack-group-label">{group.name}</p>
          <div className="stack-group-chips">
            {group.technologies.map((technology) => (
              <span className="stack-chip" key={technology}>
                {textOnlyTechnologies.has(technology)
                  ? <span className="tech-mark"><span>{technology}</span></span>
                  : <TechMark label={technology} size={18} />}
              </span>
            ))}
          </div>
        </div>
      ))}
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

  useLayoutEffect(() => {
    const measuredWidth = measureRef.current?.getBoundingClientRect().width
    if (measuredWidth !== undefined) setSlotWidth(measuredWidth)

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

function HeroCapabilities() {
  const [activeCapability, setActiveCapability] = useState(0)

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let interval: number | undefined
    const syncMotionPreference = () => {
      if (interval !== undefined) window.clearInterval(interval)
      interval = undefined
      if (motionPreference.matches) return
      interval = window.setInterval(() => {
        setActiveCapability((current) => (current + 1) % HERO_CAPABILITIES.length)
      }, 1400)
    }
    syncMotionPreference()
    motionPreference.addEventListener('change', syncMotionPreference)
    return () => {
      if (interval !== undefined) window.clearInterval(interval)
      motionPreference.removeEventListener('change', syncMotionPreference)
    }
  }, [])

  return (
    <div className="hero-capabilities-wrap">
      <div className="hero-capabilities" role="list" aria-label="Software services">
        {HERO_CAPABILITIES.map((capability, index) => (
          <span
            className={`hero-capability-chip${index === activeCapability ? ' is-highlighted' : ''}`}
            role="listitem"
            key={capability}
          >
            {capability}
          </span>
        ))}
      </div>
      <p className="hero-sub">Scoped over email, one fixed quote, code fully yours.</p>
      <p className="visually-hidden">Web platforms, mobile apps, backends, data pipelines, frontends, chatbots and SEO.</p>
    </div>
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
            <HeroCapabilities />
            <div className="hero-actions">
              <Link to="/work" className="btn btn-primary">
                See our work
                <ArrowRight size={16} className="btn-arrow" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="container hero-showcase-container">
          <div className="hero-showcase" role="group" aria-label="ArixPro products">
            {artifactProjects.map((project, index) => (
              <article
                className={`hero-showcase-card${index === 1 ? ' hero-showcase-card-middle' : index === 0 ? ' hero-showcase-card-left' : ' hero-showcase-card-right'}`}
                key={project.slug}
                aria-label={project.name}
              >
                <ProjectArtifactImage project={project} variant="detail" loading={index === 0 ? 'eager' : 'lazy'} />
              </article>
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
              <p className="proof-stat-value">1,700+</p>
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
              {services.map((service) => {
                const marks = homeServiceMarks[service.slug]
                const technologies = service.stack.length ? service.stack : homeServiceStacks[service.slug] ?? []
                return (
                  <article className="home-service-card interactive-card" key={service.slug}>
                    {marks ? (
                      <div className="home-service-marks" role="img" aria-label={`${service.name} technologies: ${marks.join(', ')}`}>
                        {marks.map((technology) => <TechMark label={technology} size={26} key={technology} />)}
                      </div>
                    ) : (
                      <InlineIcon category="ui" name={{ Bot: 'bot', Workflow: 'workflow', Server: 'server', Layers: 'layers', Globe: 'globe', Zap: 'gauge' }[service.icon]} size={26} className="home-service-icon" />
                    )}
                    <h3>{service.name}</h3>
                    <p>{service.displayDescription ?? service.outcome}</p>
                    <div className="service-stack" aria-label={`${service.name} technology stack`}>
                      {technologies.map((technology) => <span className="stack-chip" key={technology}><TechMark label={technology} size={18} /></span>)}
                    </div>
                    <p className="capability-row-closing">Fixed quote after a 3-day scope.</p>
                  </article>
                )
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* How We Work */}
      <section className="section section-dots" id="process" aria-labelledby="process-heading">
        <div className="container">
          <Reveal>
            <div className="section-heading">
              <p className="section-label"><span>How We Work</span></p>
              <h2 id="process-heading">Fixed quote. <span className="process-heading-accent">Weekly proof.</span></h2>
              <p className="section-note">You review working software through a private staging link in the first week.</p>
            </div>
            <div className="process-grid">
              <div className="process-step interactive-card">
                <div className="process-step-top"><div className="process-step-badge mono" aria-hidden="true">01</div><div className="process-step-label">Before development</div></div>
                <h3>Scope &amp; fixed quote</h3>
                <p>
                  We turn requirements into user flows, a data model and a scope.
                </p>
              </div>
              <div className="process-step interactive-card">
                <div className="process-step-top"><div className="process-step-badge mono" aria-hidden="true">02</div><div className="process-step-label">First week</div></div>
                <h3>Staging link, live</h3>
                <p>
                  We share a staging link to try the working interface and sign-in.
                </p>
              </div>
              <div className="process-step interactive-card">
                <div className="process-step-top"><div className="process-step-badge mono" aria-hidden="true">03</div><div className="process-step-label">At each milestone</div></div>
                <h3>Builds you can test</h3>
                <p>
                  We update staging and send a note on what changed.
                </p>
              </div>
              <div className="process-step interactive-card">
                <div className="process-step-top"><div className="process-step-badge mono" aria-hidden="true">04</div><div className="process-step-label">Launch</div></div>
                <h3>Handover, all yours</h3>
                <p>
                  At launch, we transfer the repository, cloud accounts and documentation to you.
                </p>
              </div>
            </div>

          </Reveal>
        </div>
      </section>

      <section className="section stack-section" aria-labelledby="stack-heading">
        <div className="container">
          <div className="stack-block">
            <div className="stack-block-heading"><h2 id="stack-heading">Our Tech Stack</h2></div>
            <TechStackGroups />
          </div>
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

    </>
  )
}
