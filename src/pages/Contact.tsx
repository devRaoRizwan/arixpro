import { useState, useRef, useEffect, type FormEvent, type ChangeEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { services } from '../data/services';
import { site } from '../data/site';
import { useSeo } from '../hooks/useSeo';
import InlineIcon from '../components/InlineIcon';

interface FormErrors {
  intent?: string;
  requirements?: string;
  name?: string;
  email?: string;
}

export default function Contact() {
  useSeo({
    title: 'Start a project | ArixPro',
    description:
      'Direct engineer review, entirely by email. Feasibility, questions, and the road to a fixed quote — no sales call unless you ask for one.',
    canonical: 'https://arixpro.com/contact',
  });

  const [searchParams] = useSearchParams();

  const [intent, setIntent] = useState('');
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

  const intentInputRef = useRef<HTMLSelectElement>(null);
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

  const handleIntentChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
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
            Direct engineer review, entirely by email. Feasibility, questions, and the road to a fixed quote —{' '}
            <InlineIcon
              category="ui"
              name="phone-off"
              size={18}
              className="inline-icon--contact-no-call"
            />{' '}
            no sales call unless you ask for one.
          </p>
        </div>

        <div className="contact-layout">
          <div>
            <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="contact-intent">What do you need? *</label>
                  <select
                    ref={intentInputRef}
                    id="contact-intent"
                    name="intent"
                    required
                    value={intent}
                    onChange={handleIntentChange}
                    onBlur={() => {
                      setTouched((prev) => ({ ...prev, intent: true }));
                      setErrors((prev) => ({ ...prev, intent: validateIntent(intent) }));
                    }}
                    aria-invalid={!!errors.intent}
                    aria-describedby={errors.intent ? 'contact-intent-error' : undefined}
                  >
                    <option value="" disabled>Select one</option>
                    <option>Discuss an idea — check if it's feasible</option>
                    <option>Build something new</option>
                    <option>Fix or scale an existing system</option>
                    <option>Backend audit — $750 fixed</option>
                    <option>Something else</option>
                  </select>
                  {errors.intent && (
                    <p id="contact-intent-error" className="field-error" role="alert">
                      {errors.intent}
                    </p>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-requirements">Your idea or requirements *</label>
                  <p id="contact-requirements-help" className="field-help">
                    Write it the way you'd brief an engineer: what it must do, what it must connect to, deadlines, tools you already use. Custom instructions are welcome — the more specific you are, the more specific the reply.
                  </p>
                  <textarea
                    ref={messageInputRef}
                    id="contact-requirements"
                    name="requirements"
                    required
                    rows={6}
                    value={requirements}
                    placeholder={
                      intent === "Discuss an idea — check if it's feasible"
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
                  <select
                    id="contact-timeline"
                    name="timeline"
                    required
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                  >
                    <option>As soon as possible</option>
                    <option>Within a month</option>
                    <option>1–3 months</option>
                    <option>No fixed deadline</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-budget">Estimated budget (optional)</label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  >
                    <option>Not sure yet</option>
                    <option>Under $2,500</option>
                    <option>$2,500 – $4,500</option>
                    <option>$4,500 – $10,000</option>
                    <option>Over $10,000</option>
                  </select>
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

              <section className="plain-email" aria-labelledby="plain-email-heading">
                <h2 id="plain-email-heading">Rather write a normal email?</h2>
                <p>
                  Same inbox, same reply time. Write to contact@arixpro.com — if it helps, start with what you're building, what it must do, and when you need it.
                </p>
                <a className="btn btn-outline" href={`mailto:${site.email}?subject=Project%20brief&body=${encodeURIComponent(
                  "What I'm building:\n\nWhat it must do:\n\nIt needs to work with:\n\nTimeline:\n\nBudget:"
                )}`}>
                  <InlineIcon category="ui" name="mail" size={20} /> Email us a brief
                </a>
              </section>
          </div>

          <aside className="sidebar-box" aria-labelledby="commitment-heading">
            <h2 id="commitment-heading" style={{ fontSize: '1.0625rem', fontWeight: 600, marginBottom: '16px' }}>
              What to expect
            </h2>
            <ul className="sidebar-bullets">
              <li>
                <strong><InlineIcon category="ui" name="code" size={20} /> Talk directly with an engineer</strong>
                <span>You'll write with an engineer — the people who would build it. No sales reps, no pushy pitches, and no call unless you ask for one.</span>
              </li>
              <li>
                <strong><InlineIcon category="ui" name="clock" size={20} /> A clear reply within 24 hours</strong>
                <span>We'll review your notes and share honest thoughts on feasibility, timeline, and architecture.</span>
              </li>
              <li>
                <strong><InlineIcon category="ui" name="badge-check" size={20} /> No blind numbers</strong>
                <span>We won't price an idea we haven't scoped. First you get feasibility notes and a proper scope — then one fixed quote, and that number doesn't move. No surprise invoices.</span>
              </li>
              <li>
                <strong><InlineIcon category="ui" name="lock" size={20} /> Your project stays private</strong>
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
              Received — thank you. An engineer will reply to your email within one business day with feasibility notes and the next steps. No call is required; if you'd like one at any point, just say so in the thread.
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
