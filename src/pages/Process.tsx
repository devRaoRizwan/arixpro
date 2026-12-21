import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CircleCheck,
  KeyRound,
  Mail,
  Minus,
  Plus,
  ReceiptText,
  Rocket,
  SearchCheck,
  ShieldCheck,
} from 'lucide-react'
import { useSeo } from '../hooks/useSeo'
import StructuredData from '../components/StructuredData'

const processStages = [
  {
    id: 'email',
    icon: Mail,
    title: 'Email brief',
    summary: 'Send goals in your own words.',
    checks: ['No forced calls', 'Reply in one business day', 'Feasibility first'],
    timeframe: 'Day 0',
    image: '/process/images/process-email.jpeg',
    alt: 'A project brief email with goals, users, and deadline.',
  },
  {
    id: 'scope',
    icon: SearchCheck,
    title: 'Scope and quote',
    summary: 'Approve scope and price before code.',
    checks: ['Feature spec', 'Database schema', 'One fixed quote'],
    timeframe: '3 days',
    image: '/process/images/process-scope.jpeg',
    alt: 'A scope document and fixed quote for a software project.',
  },
  {
    id: 'staging',
    icon: Rocket,
    title: 'Staging live',
    summary: 'Test working software yourself.',
    checks: ['Live staging link', 'Weekly update', 'Updated per milestone'],
    timeframe: 'Week one',
    image: '/process/images/process-staging.jpeg',
    alt: 'A staging dashboard with software ready for review.',
  },
  {
    id: 'launch',
    icon: KeyRound,
    title: 'Launch and warranty',
    summary: 'Everything transferred to you.',
    checks: ['Repo + cloud', 'Documentation', '30-day fixes'],
    timeframe: '30 days',
    image: '/process/images/process-launch.jpeg',
    alt: 'A software handover with repository, cloud accounts, and documentation.',
  },
]

const processProofPoints = [
  { icon: ReceiptText, label: 'One fixed quote' },
  { icon: Rocket, label: 'Week-1 staging' },
  { icon: KeyRound, label: '100% ownership' },
  { icon: ShieldCheck, label: '30-day warranty' },
]

const processFaqs = [
  {
    question: 'How much will it cost?',
    answer: 'We scope in 3 days, then give one fixed quote for the agreed build.',
  },
  {
    question: 'Who owns the code?',
    answer: 'You do. The repo, database, cloud accounts, and IP transfer at launch.',
  },
  {
    question: 'You are in Lahore. What about timezones?',
    answer: 'Written updates and staging links are available anytime, with overlap for EU and US mornings.',
  },
  {
    question: 'What happens after launch?',
    answer: '30 days of bug fixes after launch; optional support is available after that.',
  },
  {
    question: 'Do you build mobile apps and WordPress sites?',
    answer: 'Yes. We build mobile apps, WordPress sites, and custom software.',
  },
]

export default function Process() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  useSeo({
    title: 'How Projects Work | ArixPro',
    description: 'See how ArixPro scopes a software project, agrees a fixed quote, shares staging updates and hands over code and documentation.',
    canonical: 'https://arixpro.com/process',
  })

  return (
    <>
      <StructuredData data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: processFaqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      }} />

      <section className="process-page" aria-labelledby="process-heading">
        <div className="container process-container">
          <header className="process-static-hero">
            <h1 id="process-heading">Fixed quote. Weekly proof.</h1>
            <div className="process-hero-capsules">
              <span className="process-hero-capsule">
                Email brief
              </span>
              <span className="process-hero-capsule">
                3-day scope
              </span>
              <span className="process-hero-capsule">
                Staging in week one
              </span>
            </div>
          </header>

          <div className="process-proof-strip" aria-label="Project commitments">
            {processProofPoints.map(({ icon: Icon, label }) => (
              <div className="process-proof-item" key={label}>
                <Icon size={20} aria-hidden="true" />
                <span>{label}</span>
              </div>
            ))}
          </div>

          <div className="process-static-rows">
            {processStages.map(({ id, icon: Icon, title, summary, checks, timeframe, image, alt }, index) => (
              <article
                className={`process-static-row${index % 2 === 1 ? ' process-static-row--reverse' : ''}`}
                key={id}
              >
                <div className="process-static-copy">
                  <span className="process-row-icon"><Icon size={24} aria-hidden="true" /></span>
                  <h2>{title}</h2>
                  <p>{summary}</p>
                  <ul>
                    {checks.map((check) => (
                      <li key={check}><CircleCheck size={18} aria-hidden="true" />{check}</li>
                    ))}
                  </ul>
                  <span className="process-row-time">{timeframe}</span>
                </div>
                <div className="process-row-image-frame">
                  <img
                    src={image}
                    alt={alt}
                    width={1280}
                    height={800}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="process-faq" aria-labelledby="process-faq-heading">
        <div className="container process-container">
          <div className="process-faq-grid">
            <div className="process-faq-intro">
              <h2 id="process-faq-heading">Common questions</h2>
              <p>Answers before you email us.</p>
            </div>
            <div className="process-faq-list">
              {processFaqs.map(({ question, answer }, index) => {
                const isOpen = openFaq === index
                const answerId = `process-faq-answer-${index}`
                return (
                  <article className={`process-faq-item${isOpen ? ' is-open' : ''}`} key={question}>
                    <h3>
                      <button
                        type="button"
                        className="process-faq-question"
                        onClick={() => setOpenFaq((current) => current === index ? null : index)}
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                      >
                        <span>{question}</span>
                        {isOpen
                          ? <Minus size={20} aria-hidden="true" />
                          : <Plus size={20} aria-hidden="true" />}
                      </button>
                    </h3>
                    <div id={answerId} className="process-faq-answer" hidden={!isOpen}>
                      <p>{answer}</p>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="process-cta">
        <div className="container process-container">
          <div className="process-cta-copy">
            <h2>Have something to build? Send a brief.</h2>
            <p>Reply with feasibility notes within one business day.</p>
          </div>
          <div className="process-cta-actions">
            <Link to="/contact" className="process-button process-button-light">
              Start a project <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a href="mailto:contact@arixpro.com">
              <Mail size={17} aria-hidden="true" />contact@arixpro.com
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
