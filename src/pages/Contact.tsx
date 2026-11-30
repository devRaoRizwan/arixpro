import { useState, useRef, useEffect, type FormEvent, type ChangeEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { services } from '../data/services';
import { site } from '../data/site';
import { useSeo } from '../hooks/useSeo';
import CustomSelect from '../components/CustomSelect';

interface FormErrors {
  intent?: string;
  requirements?: string;
  name?: string;
  email?: string;
}

const intentOptions = ['Discuss an idea', 'Build something new', 'Fix or scale an existing system', 'Backend audit', 'Something else'];
const timelineOptions = ['As soon as possible', 'Within a month', '1–3 months', 'No fixed deadline'];
const budgetOptions = ['Not sure yet', 'Under $2,500', '$2,500 – $4,500', '$4,500 – $10,000', 'Over $10,000'];
const buildServiceSlugs = new Set([
  'web-scraping-crawling',
  'python-pipelines',
  'custom-backend-apis',
  'full-stack-apps',
  'websites-online',
  'web-platforms-full-stack',
  'mobile-apps',
  'frontends',
  'chatbots',
]);

export default function Contact() {
  useSeo({
    title: 'Start a Project — Email-First Custom Software | ArixPro',
    description: 'Start a project with ArixPro, a custom software studio in Lahore working worldwide. Send a brief by email — an engineer replies within one business day with feasibility notes, then a fixed quote after a 3-day scope.',
    canonical: 'https://arixpro.com/contact',
  });

  const [searchParams] = useSearchParams();

  const [intent, setIntent] = useState(() => {
    const serviceSlug = searchParams.get('service');
    if (serviceSlug === 'system-rescue-optimization') {
      return 'Fix or scale an existing system';
    }
    return serviceSlug && buildServiceSlugs.has(serviceSlug) ? 'Build something new' : '';
  });
  const [requirements, setRequirements] = useState(() => {
    const serviceSlug = searchParams.get('service');
    const matched = services.find((service) => service.slug === serviceSlug);
    return matched ? `I want to scope a project: ${matched.name}.` : '';
  });
  const [connects, setConnects] = useState('');
  const [timeline, setTimeline] = useState('No fixed deadline');
  const [budget, setBudget] = useState('Not sure yet');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [links, setLinks] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const intentInputRef = useRef<HTMLButtonElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);
  const okButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (status === 'success') {
      okButtonRef.current?.focus();
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setStatus('idle');
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [status]);

  const handleCloseDialog = () => {
    setStatus('idle');
  };

  const formspreeId = import.meta.env.VITE_FORMSPREE_ID as string | undefined;

  const validateIntent = (val: string): string | undefined =>
    val ? undefined : 'Please choose what you need.';

  const validateName = (val: string): string | undefined => {
    const trimmed = val.trim();
    if (!trimmed) {
      return 'Name is required.';
    }
    if (/\d/.test(val)) {
      return 'Name cannot contain numbers.';
    }
    if (!/^[a-zA-Z\s'-]+$/.test(trimmed)) {
      return 'Name can only contain letters, spaces, hyphens, and apostrophes.';
    }
    if (trimmed.length < 2) {
      return 'Name must be at least 2 characters.';
    }
    return undefined;
  };

  const validateEmail = (val: string): string | undefined => {
    const trimmed = val.trim();
    if (!trimmed) {
      return 'Email is required.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
      return 'Please enter a valid email address.';
    }
    return undefined;
  };

  const validateRequirements = (val: string): string | undefined => {
    const trimmed = val.trim();
    if (!trimmed) {
      return 'Please describe your idea or requirements.';
    }
    return undefined;
  };

  const handleIntentChange = (val: string) => {
    setIntent(val);
    if (touched.intent) {
      setErrors((prev) => ({ ...prev, intent: validateIntent(val) }));
    }
  };

  const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setName(val);
    if (/\d/.test(val)) {
      setErrors((prev) => ({ ...prev, name: 'Name cannot contain numbers.' }));
    } else if (touched.name) {
      setErrors((prev) => ({ ...prev, name: validateName(val) }));
    }
  };

  const handleNameBlur = () => {
    setTouched((prev) => ({ ...prev, name: true }));
    setErrors((prev) => ({ ...prev, name: validateName(name) }));
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setEmail(val);
    if (touched.email) {
      setErrors((prev) => ({ ...prev, email: validateEmail(val) }));
    }
  };

  const handleEmailBlur = () => {
    setTouched((prev) => ({ ...prev, email: true }));
    setErrors((prev) => ({ ...prev, email: validateEmail(email) }));
  };

  const handleRequirementsChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setRequirements(val);
    if (touched.requirements) {
      setErrors((prev) => ({ ...prev, requirements: validateRequirements(val) }));
    }
  };

  const handleRequirementsBlur = () => {
    setTouched((prev) => ({ ...prev, requirements: true }));
    setErrors((prev) => ({ ...prev, requirements: validateRequirements(requirements) }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const intentErr = validateIntent(intent);
    const requirementsErr = validateRequirements(requirements);
    const nameErr = validateName(name);
    const emailErr = validateEmail(email);

    setTouched({ intent: true, requirements: true, name: true, email: true });
    setErrors({
      intent: intentErr,
      requirements: requirementsErr,
      name: nameErr,
      email: emailErr,
    });

    if (intentErr) {
      intentInputRef.current?.focus();
      return;
    }
    if (requirementsErr) {
      messageInputRef.current?.focus();
      return;
    }
    if (nameErr) {
      nameInputRef.current?.focus();
      return;
    }
    if (emailErr) {
      emailInputRef.current?.focus();
      return;
    }
    const brief = [
      ['What do you need?', intent],
      ['Your idea or requirements', requirements.trim()],
      ['Anything it must work with?', connects.trim() || 'Not provided'],
      ['Timeline', timeline],
      ['Estimated budget', budget],
      ['Name', name.trim()],
      ['Email', email.trim()],
      ['Company', company.trim() || 'Not provided'],
      ['Links', links.trim() || 'Not provided'],
    ]
      .map(([label, value]) => `${label}:\n${value}`)
      .join('\n\n');

    if (formspreeId && formspreeId.trim()) {
      setStatus('sending');
      try {
        const response = await fetch(`https://formspree.io/f/${formspreeId.trim()}`, {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            _subject: 'New project brief — arixpro.com',
            intent,
            requirements: requirements.trim(),
            connects: connects.trim() || 'Not provided',
            timeline,
            budget,
            name: name.trim(),
            email: email.trim(),
            company: company.trim() || 'Not provided',
            links: links.trim() || 'Not provided',
            message: brief,
          }),
        });

        if (response.ok) {
          setStatus('success');
          setIntent('');
          setRequirements('');
          setConnects('');
          setTimeline('No fixed deadline');
          setBudget('Not sure yet');
          setName('');
          setEmail('');
          setCompany('');
          setLinks('');
          setErrors({});
          setTouched({});
        } else {
          setStatus('error');
        }
      } catch {
        setStatus('error');
      }
    } else {
      // If VITE_FORMSPREE_ID is not configured, do not fake a submission.
      // Direct the user to their mail client instead.
      if (typeof window !== 'undefined') {
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
          'Project brief'
        )}&body=${encodeURIComponent(brief)}`;
      }
    }
  };

  return (
    <section className="section contact-section" aria-labelledby="contact-heading">
      <div className="container">
        <div className="section-heading">
          <p className="section-label">Start a Project</p>
          <h1 id="contact-heading">Tell us what you want to build</h1>
          <p className="section-note">
            Share what you are building. An engineer will review your brief and reply by email with clear next steps.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-form-card interactive-card">
            <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="contact-intent">What do you need? *</label>
                  <CustomSelect
                    id="contact-intent"
                    name="intent"
                    value={intent}
                    options={intentOptions}
                    onChange={handleIntentChange}
                    buttonRef={intentInputRef}
                    required
                    invalid={!!errors.intent}
                    describedBy={errors.intent ? 'contact-intent-error' : undefined}
                    onBlur={() => {
                      setTouched((prev) => ({ ...prev, intent: true }));
                      setErrors((prev) => ({ ...prev, intent: validateIntent(intent) }));
                    }}
                  />
                  {errors.intent && (
                    <p id="contact-intent-error" className="field-error" role="alert">
                      {errors.intent}
                    </p>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-requirements">Your idea or requirements *</label>
                  <p id="contact-requirements-help" className="field-help">
                    Tell us what it should do, what it connects to, and any deadlines or tools we should know about.
                  </p>
                  <textarea
                    ref={messageInputRef}
                    id="contact-requirements"
                    name="requirements"
                    required
                    rows={6}
                    value={requirements}
                    placeholder={
                      intent === 'Discuss an idea'
                        ? 'What does it do? Who is it for? How do you see it working?'
                        : 'Describe what you want built or fixed…'
                    }
                    onChange={handleRequirementsChange}
                    onBlur={handleRequirementsBlur}
                    aria-invalid={!!errors.requirements}
                    aria-describedby={
                      errors.requirements
                        ? 'contact-requirements-help contact-requirements-error'
                        : 'contact-requirements-help'
                    }
                  />
                  {errors.requirements && (
                    <p id="contact-requirements-error" className="field-error" role="alert">
                      {errors.requirements}
                    </p>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-connects">Anything it must work with? (optional)</label>
                  <input
                    id="contact-connects"
                    name="connects"
                    type="text"
                    value={connects}
                    onChange={(e) => setConnects(e.target.value)}
                    placeholder="Existing app, database, Stripe, another API, a spreadsheet…"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-timeline">Timeline *</label>
                  <CustomSelect
                    id="contact-timeline"
                    name="timeline"
                    value={timeline}
                    options={timelineOptions}
                    onChange={setTimeline}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-budget">Estimated budget (optional)</label>
                  <CustomSelect
                    id="contact-budget"
                    name="budget"
                    value={budget}
                    options={budgetOptions}
                    onChange={setBudget}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-name">Name *</label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={handleNameChange}
                    onBlur={handleNameBlur}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="field-error" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">Email *</label>
                  <input
                    ref={emailInputRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={handleEmailChange}
                    onBlur={handleEmailBlur}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="field-error" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-company">Company (optional)</label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-links">Links (optional)</label>
                  <input
                    id="contact-links"
                    name="links"
                    type="text"
                    value={links}
                    onChange={(e) => setLinks(e.target.value)}
                    placeholder="Current site, GitHub, docs — anything that helps"
                  />
                </div>

                <p className="form-privacy">
                  Strict privacy. Everything you share is kept confidential.
                </p>

                {status === 'error' && (
                  <p className="form-error" role="alert" style={{ marginBottom: '16px' }}>
                    There was an error sending your message. Please reach us directly at{' '}
                    <a href={`mailto:${site.email}`}>{site.email}</a>.
                  </p>
                )}

                <div className="form-submit-row">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={status === 'sending'}
                    style={{ minWidth: '170px' }}
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 size={16} className="spin-loader" />
                        <span>Sending…</span>
                      </>
                    ) : (
                      <>
                        Send the brief <ArrowRight size={16} className="btn-arrow" />
                      </>
                    )}
                  </button>

                  {status === 'sending' && (
                    <p className="form-sending" role="status" aria-live="polite">
                      <Loader2 size={15} className="spin-loader" />
                      <span>Submitting your brief, please wait…</span>
                    </p>
                  )}
                </div>

              </form>

          </div>

          <aside className="sidebar-box contact-expectations-card interactive-card" aria-labelledby="commitment-heading">
            <h2 id="commitment-heading" style={{ fontSize: '1.0625rem', fontWeight: 600, marginBottom: '16px' }}>
              What to expect
            </h2>
            <ul className="sidebar-bullets">
              <li>
                <strong>Talk directly with an engineer</strong>
                <span>You write directly with the engineer who would build it. Calls happen only if you ask for one.</span>
              </li>
              <li>
                <strong>A clear reply within 24 hours</strong>
                <span>We'll review your notes and share honest thoughts on feasibility, timeline, and architecture.</span>
              </li>
              <li>
                <strong>No blind numbers</strong>
                <span>We won't price an idea we haven't scoped. First you get feasibility notes and a proper scope — then one fixed quote, and that number doesn't move. No surprise invoices.</span>
              </li>
              <li>
                <strong>Your project stays private</strong>
                <span>Everything you share is strictly confidential. We're happy to sign an NDA before diving into details.</span>
              </li>
            </ul>
            <div style={{ marginTop: '24px', paddingTop: '18px', borderTop: '1px solid var(--line)' }}>
              <p className="mono" style={{ fontSize: '0.6875rem', textTransform: 'uppercase', color: 'var(--muted)', letterSpacing: '0.08em', marginBottom: '6px' }}>
                Direct email
              </p>
              <a href={`mailto:${site.email}`} style={{ fontWeight: 600, fontSize: '0.9375rem' }}>
                {site.email}
              </a>
            </div>
          </aside>
        </div>
      </div>

      {status === 'success' && (
        <div
          className="modal-backdrop"
          onClick={handleCloseDialog}
          role="presentation"
        >
          <div
            className="modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Project brief received"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-icon-badge" aria-hidden="true">
              <CheckCircle2 size={30} strokeWidth={2.2} />
            </div>
            <p id="dialog-desc" className="modal-body">
              Thanks for reaching out. We’ll reply by email within one business day.
            </p>
            <div className="modal-actions">
              <button
                ref={okButtonRef}
                type="button"
                className="btn btn-primary modal-btn"
                onClick={handleCloseDialog}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
