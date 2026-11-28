import { useSeo } from '../hooks/useSeo';
import BicycleTeam from '../components/BicycleTeam';

const ABOUT_POINTS = [
  {
    title: 'Direct engineer access',
    description:
      'You communicate directly with the engineer writing your code. There is no account manager or sales handoff.',
  },
  {
    title: 'Complete code ownership',
    description:
      'Every repository, database schema, and deployment pipeline transfers to you on launch, along with the intellectual property.',
  },
  {
    title: 'Guaranteed fixed quotes',
    description:
      'We agree on scope and a fixed price before coding starts. If a feature takes longer, the agreed price does not change.',
  },
  {
    title: 'Focused studio capacity',
    description:
      'We keep the team compact and take on a limited number of systems at a time.',
  },
  {
    title: 'Weekly working builds',
    description:
      'Private staging environment running real software with real database queries from week 1, updated on every milestone.',
  },
  {
    title: '30-day post-launch warranty',
    description:
      'Every build includes 30 days of bug fixes, performance monitoring, and handoff support at no extra cost.',
  },
];

export default function About() {
  useSeo({
    title: 'About ArixPro — A Two-Engineer Backend Studio in Lahore',
    description: 'ArixPro is a two-engineer backend software studio in Lahore, Pakistan. We build the systems businesses run on — and hold every claim to a standard we can defend in a technical interview.',
    canonical: 'https://arixpro.com/about',
  });

  return (
    <>
      <section className="section" aria-labelledby="about-heading">
        <div className="container">
          <div className="section-heading">
            <p className="section-label">About</p>
            <h1 id="about-heading">Small team. Direct to code.</h1>
            <p
              className="section-note"
              style={{ fontSize: '1.125rem', marginTop: '20px', maxWidth: '64ch' }}
            >
              ArixPro is an independent, backend-first software studio in Lahore.
              We design, build, and maintain Python backends, APIs, and SaaS
              platforms.
            </p>
          </div>

          <div className="principles-grid" role="list">
            {ABOUT_POINTS.map((point) => (
              <div className="principle" key={point.title} role="listitem">
                <h2 style={{ fontSize: '1.125rem', marginBottom: '8px', fontWeight: 600 }}>
                  {point.title}
                </h2>
                <p style={{ lineHeight: 1.6, color: 'var(--body-text)', fontSize: '0.9375rem' }}>
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-team" aria-labelledby="team-heading">
        <div className="container">
          <p className="section-label">THE TEAM</p>
          <h2 id="team-heading">Two wheels. One bicycle.</h2>
          <BicycleTeam />
          <p className="about-team-copy">
            ArixPro is two friends, Rizwan and Aneeq. Rizwan builds the backends and the APIs. Aneeq builds alongside him on everything the studio ships. Take either wheel off and the bicycle does not move — that is the whole org chart.
          </p>
        </div>
      </section>

    </>
  );
}
