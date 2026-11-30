import { useState } from 'react';
import { useSeo } from '../hooks/useSeo';
import { faqs } from '../data/faq';
import InlineIcon from '../components/InlineIcon';
import StructuredData from '../components/StructuredData';

interface PhaseItem {
  step: string;
  timeframe: string;
  title: string;
  description: string;
  receives: string;
}

const PHASES: PhaseItem[] = [
  {
    step: 'STEP 01',
    timeframe: 'Before development',
    title: 'Scope & fixed quote',
    description:
      'We turn your requirements into user flows, a data model and a written scope. You approve the fixed price and delivery date before development begins.',
    receives:
      'Feature list and user-journey spec · Database schema and integration plan · Guaranteed fixed quote',
  },
  {
    step: 'STEP 02',
    timeframe: 'First week',
    title: 'Staging link, live',
    description:
      'We share a private staging link so you can try the working interface, database-backed features and sign-in before launch.',
    receives:
      'Live staging environment · Weekly written progress note · Staging build updated per milestone',
  },
  {
    step: 'STEP 03',
    timeframe: 'At each milestone',
    title: 'Builds you can test',
    description:
      'We update staging and send a short note on what changed and what comes next. You can test each update and flag issues as development continues.',
    receives:
      'Integrations live on staging · Test pass on real flows · Performance and security check before launch',
  },
  {
    step: 'STEP 04',
    timeframe: 'Launch',
    title: 'Handover, all yours',
    description:
      'At launch, we transfer the repository, cloud accounts and documentation to you. The build includes 30 days of post-launch fixes.',
    receives:
      'Production launch · Complete repo and cloud account transfer · 30-day warranty and bug fixes',
  },
];

export default function Process() {
  useSeo({
    title: 'How We Work — Scope, Fixed Quote, Build | ArixPro',
    description: 'How ArixPro works: send a brief by email, get feasibility notes within one business day, a 3-day scope, one fixed quote, week-1 staging, and a 30-day warranty on delivery.',
    canonical: 'https://arixpro.com/process',
  });


  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq((current) => (current === index ? null : index));
  };

  return (
    <>
      <StructuredData data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question', name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      }} />
      <section className="section section-dots" aria-labelledby="process-heading">
        <div className="container">
          <div className="section-heading">
            <p className="section-label">Process</p>
            <h1 id="process-heading">Fixed quote. Weekly proof.</h1>
            <p
              className="section-note"
              style={{ fontSize: '1.125rem', marginTop: '20px', maxWidth: '64ch' }}
            >
              From first email to production launch: a fixed quote, working code every week, and the whole system handed over to you at the end.
            </p>
          </div>

          <div className="phase-list" role="list">
            {PHASES.map((phase, idx) => (
              <article className="phase interactive-card" key={phase.step} role="listitem">
                <div className="phase-step-header">
                  <span className="process-step-badge mono" aria-hidden="true">
                    0{idx + 1}
                  </span>
                  <span className="phase-meta">
                    {phase.timeframe}
                  </span>
                </div>
                <div className="phase-content">
                  <h2 className="phase-title" style={{ fontSize: '1.35rem', marginTop: '12px' }}>
                    <InlineIcon
                      category="ui"
                      name={phase.step === 'STEP 01' ? 'file-text' : phase.step === 'STEP 02' ? 'eye' : phase.step === 'STEP 03' ? 'hammer' : 'key-round'}
                      size={20}
                    />
                    {phase.title}
                  </h2>
                  <p className="phase-desc" style={{ color: 'var(--body-text)', lineHeight: 1.6, marginTop: '12px' }}>
                    {phase.description}
                  </p>
                </div>
                <div className="phase-receives">
                  <div className="phase-receives-label mono">Included Deliverables</div>
                  <p className="mono">{phase.receives}</p>
                </div>
              </article>
            ))}
          </div>

          <div
              className="workflow-note interactive-card"
            style={{
              marginTop: '36px',
              border: '1px solid var(--line)',
              borderRadius: 'var(--radius)',
              padding: '32px',
              background: 'var(--paper-card)',
            }}
          >
            <div
              className="mono"
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'var(--violet)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: '12px',
              }}
            >
              ENGINEERING STANDARDS
            </div>
            <p
              style={{
                color: 'var(--body-text)',
                fontSize: '1.0625rem',
                lineHeight: 1.65,
                maxWidth: '68ch',
                margin: 0,
              }}
            >
              Every build follows automated test suites, type validation, and continuous staging deployments. You work directly with the engineers writing and shipping your software.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-heading">
        <div className="container">
          <div className="section-heading">
            <p className="section-label">Frequently Asked Questions</p>
            <h2 id="faq-heading">Common questions before starting</h2>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div className="faq-item interactive-card" key={index}>
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    id={`faq-question-${index}`}
                  >
                    <span>{faq.question}</span>
                    <span
                      className="faq-indicator mono"
                      aria-hidden="true"
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  <div
                    id={`faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`faq-question-${index}`}
                    className={`faq-answer ${isOpen ? 'open' : ''}`}
                  >
                    <div className="faq-answer-inner">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </>
  );
}
