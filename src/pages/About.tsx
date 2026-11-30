import { ArrowDown, ArrowRight, Blocks, Database, Smartphone, Workflow } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSeo } from '../hooks/useSeo';

const principles = [
  {
    title: 'Understand the workflow',
    description: 'Start with the people, decisions and handoffs around the problem. That is where useful requirements come from.',
  },
  {
    title: 'Plan the connections',
    description: 'Design the interface, backend, data and integrations together so the parts support one coherent product.',
  },
  {
    title: 'Leave room to grow',
    description: 'Keep the system understandable and its boundaries clear, so it can be operated and extended over time.',
  },
];

const capabilities = [
  { icon: Blocks, title: 'Web products', description: 'Platforms, dashboards and internal tools for the work your business needs to do.' },
  { icon: Database, title: 'Backends and data', description: 'APIs, integrations and data pipelines that move information where it needs to go.' },
  { icon: Smartphone, title: 'Mobile apps', description: 'Mobile experiences connected to the accounts, services and data behind them.' },
  { icon: Workflow, title: 'Automation', description: 'Practical workflow automation, chatbots and search visibility for digital products.' },
];

export default function About() {
  useSeo({
    title: 'About ArixPro — Custom Software in Lahore',
    description: 'ArixPro is a small custom software studio in Lahore, Pakistan. We build web platforms, mobile apps, backends, data pipelines, frontends, chatbots and SEO, and hold every claim to a standard we can defend in a technical interview.',
    canonical: 'https://arixpro.com/about',
  });

  return (
    <div className="about-page">
      <section className="section about-intro" aria-labelledby="about-heading">
        <div className="container">
          <div className="about-intro-grid">
            <div className="about-intro-copy">
              <p className="section-label">About ArixPro</p>
              <h1 id="about-heading">Software shaped around the way you work.</h1>
              <p className="about-lede">
                ArixPro is a small custom software studio in Lahore, Pakistan. We build web and mobile products, along with the APIs and data systems behind them.
              </p>
              <p className="about-intro-detail">
                We bring the product interface, business rules and underlying data into one considered build—so the software fits the work it is meant to support.
              </p>
              <div className="about-actions">
                <Link to="/contact" className="btn btn-primary">
                  Tell us what you need <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/services" className="about-secondary-link">Explore services</Link>
              </div>
            </div>
            <aside className="about-system-visual" aria-label="How a product's parts connect">
              <span className="about-system-label mono">A PRODUCT, CONNECTED</span>
              <div className="about-system-node">
                <span className="about-system-icon"><Blocks size={19} aria-hidden="true" /></span>
                <span><strong>Product interface</strong><small>Web and mobile experiences</small></span>
              </div>
              <ArrowDown className="about-system-connector" size={18} aria-hidden="true" />
              <div className="about-system-node">
                <span className="about-system-icon"><Workflow size={19} aria-hidden="true" /></span>
                <span><strong>Application logic</strong><small>APIs and integrations</small></span>
              </div>
              <ArrowDown className="about-system-connector" size={18} aria-hidden="true" />
              <div className="about-system-node">
                <span className="about-system-icon"><Database size={19} aria-hidden="true" /></span>
                <span><strong>Business data</strong><small>Records and workflows</small></span>
              </div>
              <span className="about-system-footnote">Planned as one system, from the start.</span>
            </aside>
          </div>
        </div>
      </section>

      <section className="about-vision-section" aria-labelledby="about-vision-heading">
        <div className="container about-vision-inner">
          <p className="about-vision-label mono">OUR VISION</p>
          <div>
            <h2 id="about-vision-heading">Make custom software a practical path for more businesses.</h2>
            <p>When off-the-shelf tools do not fit, the answer should not have to be a patchwork of workarounds. We want to make it easier to shape a system around the real process—and leave the business able to understand and own what it uses.</p>
          </div>
        </div>
      </section>

      <section className="section about-principles" aria-labelledby="about-principles-heading">
        <div className="container">
          <div className="about-section-heading">
            <p className="section-label">How we think</p>
            <h2 id="about-principles-heading">The decisions that shape a better build.</h2>
            <p>Our approach keeps the real use case in view through planning, implementation and handover.</p>
          </div>
          <div className="about-principle-list">
            {principles.map((principle, index) => (
              <article className="about-principle" key={principle.title}>
                <span className="about-principle-mark" aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-capabilities" aria-labelledby="about-capabilities-heading">
        <div className="container">
          <div className="about-section-heading">
            <p className="section-label">What we build</p>
            <h2 id="about-capabilities-heading">From product interface to the systems behind it.</h2>
            <p>We work across the layers needed to turn a business process into usable software.</p>
          </div>
          <div className="about-capability-grid">
            {capabilities.map(({ icon: Icon, title, description }) => (
              <article className="about-capability" key={title}>
                <span className="about-capability-icon"><Icon size={20} strokeWidth={1.8} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-approach" aria-labelledby="about-approach-heading">
        <div className="container about-approach-grid">
          <div className="about-section-heading">
            <p className="section-label">Working together</p>
            <h2 id="about-approach-heading">A small studio, built around clear collaboration.</h2>
          </div>
          <div className="about-approach-copy">
            <p>We begin with your brief and questions about fit. If the work makes sense, we define the scope, deliverables and price before development starts.</p>
            <p>During the build, you can review progress through staging. At handover, the goal is a working product and a codebase your business can continue to use.</p>
            <Link to="/process" className="about-text-link">See how the process works <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="about-contact-band" aria-labelledby="about-contact-heading">
        <div className="container about-contact-inner">
          <div>
            <p className="about-contact-label mono">A SYSTEM TO BUILD?</p>
            <h2 id="about-contact-heading">Start with the problem you want to solve.</h2>
          </div>
          <Link to="/contact" className="about-contact-button">Share a brief <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  );
}
