import { useSeo } from '../hooks/useSeo';

export default function About() {
  useSeo({
    title: 'About ArixPro Software Studio — Custom Software in Lahore',
    description: 'ArixPro Software Studio is a small custom software studio in Lahore, Pakistan. We build web platforms, mobile apps, backends, data pipelines, frontends, chatbots and SEO, and hold every claim to a standard we can defend in a technical interview.',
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
              ArixPro Software Studio is a small custom software studio in Lahore, Pakistan. We build the systems businesses run on, and we hold every claim on this page to a standard we can defend in a technical interview. Work starts with an email brief. You get feasibility notes, a scope, and one fixed quote before any code is written. The code is fully yours, and every build carries a 30-day warranty.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
