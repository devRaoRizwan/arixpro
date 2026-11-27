import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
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

const HERO_WORDS = ['fail', 'break', 'hang', 'crash', 'drop']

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

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let intervalId: number | undefined

    const startRotation = () => {
      if (intervalId !== undefined) {
        window.clearInterval(intervalId)
      }

      if (motionPreference.matches) {
        setActiveWord('break')
        return
      }

      setActiveWord('break')
      let words = shuffledHeroWords('break')
      let wordIndex = 0
      intervalId = window.setInterval(() => {
        const nextWord = words[wordIndex]
        setActiveWord(nextWord)
        wordIndex += 1

        if (wordIndex === words.length) {
          words = shuffledHeroWords(nextWord)
          wordIndex = 0
        }
      }, 2200)
    }

    startRotation()
    motionPreference.addEventListener('change', startRotation)

    return () => {
      if (intervalId !== undefined) {
        window.clearInterval(intervalId)
      }
      motionPreference.removeEventListener('change', startRotation)
    }
  }, [])

  return (
    <span className="hero-word-slot" aria-hidden="true">
      {HERO_WORDS.map((word) => (
        <span
          key={word}
          className={word === activeWord ? 'hero-word-active' : undefined}
        >
          {word}
        </span>
      ))}
    </span>
  )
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
          <div className="hero-sign-wrap" aria-hidden="true">
            <video
              autoPlay
              muted
              loop
              playsInline
              poster="/brand/arixpro-sign.png"
              className="hero-sign-video"
            >
              <source src="/brand/arixpro-sign-animation-hero.webm" type="video/webm" />
              <img
                src="/brand/arixpro-sign-animation-hero.gif"
                alt=""
                className="hero-sign-fallback"
              />
            </video>
            <img
              src="/brand/arixpro-sign.png"
              alt=""
              className="hero-sign-static"
            />
          </div>

          <p className="hero-label">
            Software Studio
          </p>

          <h1 id="hero-heading">
            <span aria-hidden="true">Backends that don't </span>
            <HeroWordRotator />
            <span aria-hidden="true"> when you grow.</span>
            <span className="visually-hidden">Backends that don't break when you grow.</span>
          </h1>

          <div className="hero-route-line" aria-hidden="true">
            <svg viewBox="0 0 600 24" fill="none" preserveAspectRatio="none">
              <circle cx="4" cy="4" r="3.5" fill="#5B2EE5" />
              <path
                className="hero-route-path"
                d="M 4 4 H 280 L 300 20 H 596"
                stroke="#5B2EE5"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="596" cy="20" r="3.5" fill="#5B2EE5" />
            </svg>
          </div>

          <p className="hero-sub">
            ArixPro is a software studio that builds Python backends, APIs and
            SaaS platforms for startups and growing businesses. We quote a fixed price
            before any code exists. At handover, the code, the cloud accounts and the IP
            are yours.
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
      </section>

      {/* Proof Strip */}
      <div className="proof-strip">
        <div className="container">
          <div className="proof-strip-inner">
            <div className="proof-item">
              <div className="proof-item-stat">100k+ daily requests</div>
              <div className="proof-item-label">
                Python and Django APIs handling production traffic
              </div>
            </div>
            <div className="proof-item">
              <div className="proof-item-stat">3 active products</div>
              <div className="proof-item-label">
                Designed, built and maintained by ArixPro
              </div>
            </div>
            <div className="proof-item">
              <div className="proof-item-stat">100% code ownership</div>
              <div className="proof-item-label">
                Repository, cloud accounts and IP transferred on launch day
              </div>
            </div>
            <div className="proof-item">
              <div className="proof-item-stat">Fixed quotes</div>
              <div className="proof-item-label">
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
                  <h3 className="capability-row-name">
                    <CapabilityIcon slug={service.slug} />
                    {service.name}
                  </h3>
                  <div className="capability-row-detail">
                    <p>{service.outcome}</p>
                    <Link to={`/contact?service=${service.slug}`} className="capability-row-link">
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
      <section className="section section--work" id="work" aria-labelledby="work-heading">
        <div className="container">
          <Reveal>
            <SectionHeading
              label="Selected Work"
              title="Products we built"
              note="ArixPro designed and built these products. Each is public, live and inspectable."
            />
            <div className="project-artifact-list">
              {artifactProjects.map((project, index) => (
                <ProjectArtifact
                  key={project.slug}
                  project={project}
                  linkText="Case study →"
                  linkClassName="project-artifact-link mono"
                  titleTag="h3"
                  showListingCount={project.slug === 'jobharvester'}
                  imageLoading={index === 0 ? 'eager' : 'lazy'}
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
                <div className="process-step-badge mono" aria-hidden="true">01</div>
                <div className="process-step-label">Step 01 · Days 1 to 3</div>
                <h3><InlineIcon category="ui" name="file-text" size={20} /> Scope &amp; fixed quote</h3>
                <p>
                  We map your user flows and data model, then quote a fixed price
                  and date. You approve before any code exists. All of it runs over
                  email, unless you'd rather talk.
                </p>
              </div>
              <div className="process-step">
                <div className="process-step-badge mono" aria-hidden="true">02</div>
                <div className="process-step-label">Step 02 · Week 1</div>
                <h3><InlineIcon category="ui" name="eye" size={20} /> Staging link, live</h3>
                <p>
                  A private staging URL with the real database and auth: click
                  through actual software in week 1, not mockups.
                </p>
              </div>
              <div className="process-step">
                <div className="process-step-badge mono" aria-hidden="true">03</div>
                <div className="process-step-label">Step 03 · Weekly</div>
                <h3><InlineIcon category="ui" name="hammer" size={20} /> Builds you can test</h3>
                <p>
                  Staging updates on every milestone, with a short written note on
                  what changed and what comes next.
                </p>
              </div>
              <div className="process-step">
                <div className="process-step-badge mono" aria-hidden="true">04</div>
                <div className="process-step-label">Step 04 · Launch</div>
                <h3><InlineIcon category="ui" name="key-round" size={20} /> Handover, all yours</h3>
                <p>
                  Production deploy, then full transfer: repository, cloud
                  accounts, and docs. 30 days of post-launch fixes included.
                </p>
              </div>
            </div>

            {/* Stack block */}
            <div className="stack-block">
              <div className="stack-block-label">Our Tech Stack</div>

              <div className="stack-grid">
                <div className="stack-row">
                  <div className="stack-row-category">
                    <span>Backend</span>
                  </div>
                  <div className="stack-row-items">
                    <TechMark label="Python" />
                    <TechMark label="Django" />
                    <TechMark label="FastAPI" />
                    <TechMark label="Flask" />
                  </div>
                </div>

                <div className="stack-row">
                  <div className="stack-row-category">
                    <span>Data</span>
                  </div>
                  <div className="stack-row-items">
                    <TechMark label="PostgreSQL" />
                    <TechMark label="Redis" />
                    <TechMark label="MongoDB" />
                  </div>
                </div>

                <div className="stack-row">
                  <div className="stack-row-category">
                    <span>Async</span>
                  </div>
                  <div className="stack-row-items">
                    <TechMark label="Celery" />
                    <TechMark label="RabbitMQ" />
                  </div>
                </div>

                <div className="stack-row">
                  <div className="stack-row-category">
                    <span>Infra</span>
                  </div>
                  <div className="stack-row-items">
                    <TechMark label="Docker" />
                    <TechMark label="AWS" />
                    <TechMark label="GitHub Actions" />
                  </div>
                </div>

                <div className="stack-row">
                  <div className="stack-row-category">
                    <span>Frontend</span>
                  </div>
                  <div className="stack-row-items">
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
