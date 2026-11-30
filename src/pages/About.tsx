import { useSeo } from '../hooks/useSeo';

export default function About() {
  useSeo({
    title: 'About ArixPro — Custom Software in Lahore',
    description: 'ArixPro is a small custom software studio in Lahore, Pakistan. We build web platforms, mobile apps, backends, data pipelines, frontends, chatbots and SEO, and hold every claim to a standard we can defend in a technical interview.',
    canonical: 'https://arixpro.com/about',
  });

  return (
    <>
      <section className="section" aria-labelledby="about-heading">
        <div className="container">
          <div className="section-heading">
            <p className="section-label">About</p>
            <h1 id="about-heading">The studio</h1>
            <p className="section-note" style={{ fontSize: '1.125rem', marginTop: '20px', maxWidth: '72ch' }}>
              ArixPro is a small custom software studio in Lahore, Pakistan. We build the systems businesses run on, and we hold every claim on this page to a standard we can defend in a technical interview. Work starts with an email brief. You get feasibility notes, a scope, and one fixed quote before any code is written. The code is fully yours, and every build carries a 30-day warranty.
            </p>
          </div>
          <div className="studio-promise-grid">
            <article className="studio-promise-card interactive-card">
              <h2>Email-first</h2>
              <p>Every project runs over email, brief to handover.</p>
            </article>
            <article className="studio-promise-card interactive-card">
              <h2>Fixed quote</h2>
              <p>One number after a 3-day scope, and it does not move.</p>
            </article>
            <article className="studio-promise-card interactive-card">
              <h2>Your code</h2>
              <p>Full ownership and a 30-day warranty on every build.</p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
