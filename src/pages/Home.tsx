import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Globe,
  LayoutDashboard,
  MessageCircle,
  Server,
  Smartphone,
  Workflow,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import InlineIcon from '../components/InlineIcon'
import { useSeo } from '../hooks/useSeo'
import { artifactProjects } from '../data/projects'
import { homeFaqs } from '../data/faq'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { ProjectArtifactImage } from '../components/ProjectArtifact'
import StructuredData from '../components/StructuredData'
import { homeServices, type HomeService } from '../data/services'

const HERO_WORDS = ['break', 'crash', 'stall', 'bloat']
const HERO_CAPABILITIES: { label: string; anchor: string; icon: LucideIcon }[] = [
  { label: 'Websites', anchor: 'websites', icon: Globe },
  { label: 'Web platforms', anchor: 'platforms', icon: LayoutDashboard },
  { label: 'Mobile apps', anchor: 'mobile', icon: Smartphone },
  { label: 'Backends & APIs', anchor: 'backend', icon: Server },
  { label: 'Automation', anchor: 'automation', icon: Bot },
  { label: 'Data pipelines', anchor: 'pipelines', icon: Workflow },
  { label: 'System rescue', anchor: 'rescue', icon: Wrench },
  { label: 'AI assistants', anchor: 'chatbots', icon: MessageCircle },
]

const homeServiceIcons: Record<HomeService['icon'], LucideIcon> = {
  Globe,
  LayoutDashboard,
  Smartphone,
  Server,
  Bot,
  Workflow,
  Wrench,
  MessageCircle,
}

const BUILT_WITH_TECHS = [
  { name: 'python', label: 'Python' },
  { name: 'django', label: 'Django' },
  { name: 'fastapi', label: 'FastAPI' },
  { name: 'postgresql', label: 'PostgreSQL' },
  { name: 'redis', label: 'Redis' },
  { name: 'docker', label: 'Docker' },
  { name: 'react', label: 'React' },
  { name: 'typescript', label: 'TypeScript' },
  { name: 'tailwind-css', label: 'Tailwind CSS' },
  { name: 'stripe', label: 'Stripe' },
  { name: 'whatsapp', label: 'WhatsApp' },
  { name: 'wordpress', label: 'WordPress' },
  { name: 'cloudflare', label: 'Cloudflare' },
  { name: 'github', label: 'GitHub' },
] as const

function HeroWordRotator() {
  const [activeWord, setActiveWord] = useState('break')
  const [outgoingWord, setOutgoingWord] = useState<string | null>(null)
  const [incomingVisible, setIncomingVisible] = useState(true)
  const [slotWidth, setSlotWidth] = useState<number | null>(null)
  const measureRef = useRef<HTMLSpanElement>(null)
  const activeWordRef = useRef('break')

  useLayoutEffect(() => {
    const updateWidth = () => {
      const measuredWidth = measureRef.current?.getBoundingClientRect().width
      if (measuredWidth !== undefined && measuredWidth > 0) {
        setSlotWidth(measuredWidth)
      }
    }

    updateWidth()
    window.addEventListener('resize', updateWidth)
    let cancelled = false
    document.fonts?.ready.then(() => {
      if (!cancelled) updateWidth()
    })

    return () => {
      cancelled = true
      window.removeEventListener('resize', updateWidth)
    }
  }, [activeWord])

  useEffect(() => {
    if (!outgoingWord) return

    let frameTwo = 0
    const frameOne = window.requestAnimationFrame(() => {
      frameTwo = window.requestAnimationFrame(() => setIncomingVisible(true))
    })
    const transitionTimeout = window.setTimeout(() => setOutgoingWord(null), 220)

    return () => {
      window.cancelAnimationFrame(frameOne)
      if (frameTwo) window.cancelAnimationFrame(frameTwo)
      window.clearTimeout(transitionTimeout)
    }
  }, [outgoingWord])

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
        setIncomingVisible(false)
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
  return (
    <div className="hero-capabilities-wrap">
      <div className="hero-capabilities" role="list" aria-label="Software services">
        {HERO_CAPABILITIES.map(({ label, anchor, icon: Icon }) => (
          <Link
            to={`/services#${anchor}`}
            className="hero-capability-chip"
            role="listitem"
            key={anchor}
          >
            <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
            <span>{label}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default function Home() {
  useSeo({
    title: 'Custom Software Development in Lahore | ArixPro',
    description: 'ArixPro is a Lahore-based custom software studio building web applications, SaaS platforms, mobile apps, APIs and automation for businesses. Scope first, then a fixed quote.',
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
          </div>
        </div>

        <div className="container hero-showcase-container">
          <div className="hero-showcase" role="group" aria-label="ArixPro products">
            {artifactProjects.map((project, index) => (
              <Link
                to={`/work/${project.slug}`}
                className={`hero-showcase-card${index === 1 ? ' hero-showcase-card-middle' : index === 0 ? ' hero-showcase-card-left' : ' hero-showcase-card-right'}`}
                key={project.slug}
                aria-label={project.name}
              >
                <ProjectArtifactImage project={project} variant="detail" loading={index === 0 ? 'eager' : 'lazy'} />
                <span className="hero-showcase-arrow" aria-hidden="true">
                  <ArrowUpRight size={16} strokeWidth={2.1} />
                </span>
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
            <header className="home-services-header">
              <div>
                <p className="home-services-eyebrow">CAPABILITIES</p>
                <h2 id="services-heading" className="home-services-title">What we build</h2>
              </div>
              <Link to="/services" className="home-services-all-link">
                <span>All services</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </header>
            <div className="home-service-grid">
              {homeServices.map((service, index) => {
                const ServiceIcon = homeServiceIcons[service.icon]
                return (
                  <Link
                    to={`/services#${service.anchor}`}
                    className="home-service-card"
                    key={service.slug}
                  >
                    <div className="home-service-media">
                      <img
                        src={`/services/images/${service.slug}.jpeg`}
                        alt={service.imageAlt}
                        className="home-service-image"
                        width={1280}
                        height={800}
                        loading={index < 2 ? 'eager' : 'lazy'}
                        decoding="async"
                      />
                    </div>
                    <div className="home-service-body">
                      <div className="home-service-title-row">
                        <span className="home-service-icon-badge" aria-hidden="true">
                          <ServiceIcon size={24} strokeWidth={1.8} />
                        </span>
                        <h3 className="home-service-title">{service.name}</h3>
                      </div>
                      <p className="home-service-desc">{service.description}</p>
                      <div className="home-service-tech-pills" aria-label={`${service.name} technologies`}>
                        {service.tech.map((item) => (
                          <span className="home-service-tech-pill" key={item.icon}>
                            <InlineIcon category="tech" name={item.icon} size={18} />
                            <span>{item.label}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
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
              <p className="editorial-eyebrow">How We Work</p>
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

      <section className="built-with-section" aria-labelledby="built-with-label">
        <div className="container">
          <div className="built-with-strip">
            <p id="built-with-label" className="built-with-label">BUILT WITH</p>
            <div className="built-with-logos" role="list" aria-label="Core technologies">
              {BUILT_WITH_TECHS.map(({ name, label }) => (
                <div className="built-with-item" role="listitem" key={name}>
                  <InlineIcon category="tech" name={name} size={28} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" id="faq" aria-labelledby="faq-heading">
        <div className="container">
          <Reveal>
            <SectionHeading
              label="FAQ"
                labelClassName="editorial-eyebrow"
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
              <h2 id="home-cta-heading">Ready to scope your software?</h2>
              <p>Share a brief and get feasibility notes, a scope and one fixed quote before any code is written.</p>
            </div>
            <Link to="/contact" className="btn btn-primary">
              Let's talk <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

    </>
  )
}
