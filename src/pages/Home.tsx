import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Bot, Layers, Server, Smartphone } from 'lucide-react'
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

const HERO_WORDS = ['break', 'crash', 'drop', 'fail']

const homeServiceCards = [
  {
    name: 'Backends and APIs',
    scope: 'APIs, permissions and integrations for your product.',
    icon: Server,
  },
  {
    name: 'Web Platforms, Full-Stack',
    scope: 'A complete product from database to interface.',
    icon: Layers,
  },
  {
    name: 'Mobile Apps',
    scope: 'iOS and Android apps, with the backend they need.',
    icon: Smartphone,
  },
  {
    name: 'Chatbots',
    scope: 'Support and lead bots connected to your content.',
    icon: Bot,
  },
]

const techStackGroups = [
  { technologies: ['Python', 'Django', 'FastAPI', 'Flask'] },
  { technologies: ['PostgreSQL', 'Redis', 'MongoDB'] },
  { technologies: ['Celery', 'RabbitMQ'] },
  { technologies: ['Docker', 'AWS', 'GitHub Actions'] },
  { technologies: ['React', 'TypeScript'] },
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

function shuffledHeroWords(excludeFirst?: string) {
  const words = [...HERO_WORDS]
  for (let index = words.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    ;[words[index], words[randomIndex]] = [words[randomIndex], words[index]]
  }

  if (excludeFirst && words[0] === excludeFirst) {
    const replacementIndex = words.findIndex((word) => word !== excludeFirst)
    ;[words[0], words[replacementIndex]] = [words[replacementIndex], words[0]]
  }

  return words
}

function HeroWordRotator() {
  const [activeWord, setActiveWord] = useState('break')
  const [typedText, setTypedText] = useState('break')

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timeoutId: number | undefined

    const startRotation = () => {
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId)
      }

      if (motionPreference.matches) {
        setActiveWord('break')
        setTypedText('break')
        return
      }

      setActiveWord('break')
      setTypedText('break')
      let words = shuffledHeroWords('break')
      let wordIndex = 0

      const holdWord = (word: string) => {
        timeoutId = window.setTimeout(() => eraseWord(word, word.length), 3000)
      }

      const eraseWord = (word: string, length: number) => {
        if (length === 0) {
          if (wordIndex === words.length) {
            words = shuffledHeroWords(word)
            wordIndex = 0
          }

          const nextWord = words[wordIndex]
          wordIndex += 1
          setActiveWord(nextWord)
          typeWord(nextWord, 0)
          return
        }

        timeoutId = window.setTimeout(() => {
          const remainingLength = length - 1
          setTypedText(word.slice(0, remainingLength))
          eraseWord(word, remainingLength)
        }, 110)
      }

      const typeWord = (word: string, length: number) => {
        if (length === word.length) {
          setTypedText(word)
          holdWord(word)
          return
        }

        timeoutId = window.setTimeout(() => {
          const nextLength = length + 1
          setTypedText(word.slice(0, nextLength))
          typeWord(word, nextLength)
        }, 130)
      }

      holdWord('break')
    }

    startRotation()
    motionPreference.addEventListener('change', startRotation)

    return () => {
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId)
      }
      motionPreference.removeEventListener('change', startRotation)
    }
  }, [])

  return (
    <span className="hero-word-slot" aria-hidden="true">
      <span className="hero-word-measure">break</span>
      {HERO_WORDS.map((word) => (
        <span
          key={word}
          className={word === activeWord ? 'hero-word-active' : undefined}
        >
          {word === activeWord ? typedText : word}
        </span>
      ))}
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
          <div className="hero-copy">
            <p className="hero-label">Software Studio</p>

            <h1 id="hero-heading">
              <span aria-hidden="true">Custom software that does not </span>
              <HeroWordRotator />
              <span aria-hidden="true"> when you grow.</span>
              <span className="visually-hidden">Custom software that does not break when you grow.</span>
            </h1>
          </div>

          <div className="hero-detail">
            <div className="hero-route-line" aria-hidden="true">
              <svg viewBox="0 0 600 24" fill="none" preserveAspectRatio="none">
                <circle cx="4" cy="4" r="3.5" fill="var(--violet)" />
                <path
                  className="hero-route-path"
                  d="M 4 4 H 280 L 300 20 H 596"
                  stroke="var(--violet)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="596" cy="20" r="3.5" fill="var(--violet)" />
              </svg>
            </div>

            <p className="hero-sub">
              Web platforms, mobile apps, backends, data pipelines, frontends, chatbots and SEO. Scoped over email, one fixed quote, code fully yours.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Start a project <ArrowRight size={16} className="btn-arrow" />
              </Link>
              <Link to="/work" className="btn btn-outline-light">
                See our work
              </Link>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="hero-showcase" role="group" aria-label="ArixPro products">
            {artifactProjects.map((project, index) => (
              <Link
                className={`hero-showcase-card${index === 1 ? ' hero-showcase-card-middle' : index === 0 ? ' hero-showcase-card-left' : ' hero-showcase-card-right'}`}
                to={`/work/${project.slug}`}
                key={project.slug}
                aria-label={`View ${project.name}`}
              >
                <ProjectArtifactImage
                  project={project}
                  variant="detail"
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="proof-band" aria-label="ArixPro in numbers">
        <div className="container">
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
          <LiveApiTerminal />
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
              {homeServiceCards.map(({ name, scope, icon: Icon }) => (
                <Link className="home-service-card interactive-card" to="/services" key={name}>
                  <Icon size={28} strokeWidth={1.8} aria-hidden="true" />
                  <h3>{name}</h3>
                  <p>{scope}</p>
                  <span className="home-service-link">See services <ArrowRight size={16} aria-hidden="true" /></span>
                </Link>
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
                  We turn your requirements into user flows, a data model and a
                  written scope. You approve the fixed price and delivery date
                  before development begins.
                </p>
              </div>
              <div className="process-step interactive-card">
                <div className="process-step-badge mono" aria-hidden="true">02</div>
                <div className="process-step-label">First week</div>
                <h3><InlineIcon category="ui" name="eye" size={20} /> Staging link, live</h3>
                <p>
                  We share a private staging link so you can try the working
                  interface, database-backed features and sign-in before launch.
                </p>
              </div>
              <div className="process-step interactive-card">
                <div className="process-step-badge mono" aria-hidden="true">03</div>
                <div className="process-step-label">At each milestone</div>
                <h3><InlineIcon category="ui" name="hammer" size={20} /> Builds you can test</h3>
                <p>
                  We update staging and send a short note on what changed and
                  what comes next. You can test each update and flag issues as
                  development continues.
                </p>
              </div>
              <div className="process-step interactive-card">
                <div className="process-step-badge mono" aria-hidden="true">04</div>
                <div className="process-step-label">Launch</div>
                <h3><InlineIcon category="ui" name="key-round" size={20} /> Handover, all yours</h3>
                <p>
                  At launch, we transfer the repository, cloud accounts and
                  documentation to you. The build includes 30 days of
                  post-launch fixes.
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
              Start a project <ArrowRight size={16} aria-hidden="true" />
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
