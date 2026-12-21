import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Database,
  Search,
  Workflow,
} from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { useSeo } from '../hooks/useSeo';

type TeamMember = {
  name: string;
  initials: string;
  role: string;
  spicyLine: string;
  image: string;
};

const teamMembers: TeamMember[] = [
  { name: 'Rao Rizwan', initials: 'RR', role: 'Python Backend Engineer', spicyLine: 'The backend is where products live or die. He makes sure it lives.', image: '/team/hologram-male-3.png' },
  { name: 'Muhammad Aneeq', initials: 'MA', role: 'Full-Stack Developer', spicyLine: 'Give him a blank page, he returns a working product.', image: '/team/hologram-male-2.png' },
  { name: 'Rida Yasir', initials: 'RY', role: 'UI/UX Designer', spicyLine: 'If users need instructions, she redesigns it.', image: '/team/hologram-female-1.png' },
  { name: 'Huma Sultan', initials: 'HS', role: 'QA Engineer', spicyLine: 'Bugs fear her. Releases respect her.', image: '/team/hologram-female-2.png' },
  { name: 'Arsalan Saleem', initials: 'AS', role: 'Mobile Developer', spicyLine: 'Your product, in every pocket, working properly.', image: '/team/hologram-male-1.png' },
  { name: 'M. Shehbaz', initials: 'MS', role: 'AI Engineer', spicyLine: 'Teaches software to think, then makes it useful.', image: '/team/hologram-male-4.png' },
  { name: 'Muskan', initials: 'MU', role: 'SEO Specialist', spicyLine: 'Build it and they will come, if Google can find it.', image: '/team/hologram-female-3.png' },
];

const principles = [
  {
    icon: Search,
    title: 'Understand the workflow',
    description: 'Start with the people, decisions and handoffs around the problem. That is where useful requirements come from.',
  },
  {
    icon: Workflow,
    title: 'Plan the connections',
    description: 'Design the interface, backend, data and integrations together so the parts support one coherent product.',
  },
  {
    icon: Database,
    title: 'Leave room to grow',
    description: 'Keep the system understandable and its boundaries clear, so it can be operated and extended over time.',
  },
];

export default function About() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const selectedMember = teamMembers[selectedIndex];

  useSeo({
    title: 'About ArixPro | Custom Software in Lahore',
    description: 'ArixPro is a custom software studio in Lahore, Pakistan. We build web and mobile products, APIs and data systems shaped around business workflows.',
    canonical: 'https://arixpro.com/about',
  });

  const selectMember = useCallback((index: number) => setSelectedIndex(index), []);

  useEffect(() => {
    teamMembers.forEach(({ image }) => {
      const preload = new window.Image();
      preload.src = image;
    });
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    if (reducedMotion || paused) return;
    const interval = window.setInterval(() => {
      selectMember((selectedIndex + 1) % teamMembers.length);
    }, 3500);
    return () => window.clearInterval(interval);
  }, [paused, reducedMotion, selectedIndex, selectMember]);

  const handleDialKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      selectMember((selectedIndex + teamMembers.length - 1) % teamMembers.length);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      selectMember((selectedIndex + 1) % teamMembers.length);
    }
  };

  return (
    <div className="about-page">
      <section className="about-intro" aria-labelledby="about-heading">
        <div className="container">
          <div className="about-hero-grid">
            <div className="about-hero-copy">
              <p className="about-label">About ArixPro</p>
              <h1 id="about-heading">Software shaped around the way you work.</h1>
              <p className="about-lede">
                ArixPro is a small custom software studio in Lahore, Pakistan. We build web and mobile products, along with the APIs and data systems behind them.
              </p>
            </div>
            <p className="about-intro-detail">
              We bring the product interface, business rules and underlying data into one considered build, so the software fits the work it is meant to support.
            </p>
          </div>
        </div>
      </section>

      <section
        className="about-team"
        aria-labelledby="about-team-heading"
        tabIndex={0}
        onKeyDown={handleDialKeyDown}
      >
        <div className="container">
          <div className="about-team-heading">
            <h2 id="about-team-heading">Meet the team</h2>
            <div className="about-team-tags" aria-label="Studio approach">
              <span>Small studio</span>
              <span>Direct to code</span>
            </div>
          </div>

          <div className="about-team-grid">
            <div
              className="team-hologram-stage"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onTouchStart={(event) => {
                touchStartX.current = event.changedTouches[0]?.clientX ?? null;
              }}
              onTouchEnd={(event) => {
                const startX = touchStartX.current;
                const endX = event.changedTouches[0]?.clientX;
                touchStartX.current = null;
                if (startX === null || endX === undefined || Math.abs(endX - startX) < 40) return;
                selectMember((selectedIndex + (endX < startX ? 1 : teamMembers.length - 1)) % teamMembers.length);
              }}
            >
              <div className="team-concrete-base-wrap">
                <img
                  className="team-concrete-base-image"
                  src="/team/team-concrete-base.png"
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                />
              </div>
              <div className="team-person-float" key={selectedIndex}>
                <img
                  className="team-figure"
                  key={selectedIndex}
                  src={selectedMember.image}
                  alt={selectedMember.name}
                  draggable={false}
                />
              </div>
              <button
                type="button"
                className="team-stage-arrow team-stage-previous"
                aria-label="Previous team member"
                onClick={() => selectMember((selectedIndex + teamMembers.length - 1) % teamMembers.length)}
              >
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="team-stage-arrow team-stage-next"
                aria-label="Next team member"
                onClick={() => selectMember((selectedIndex + 1) % teamMembers.length)}
              >
                <ChevronRight size={22} aria-hidden="true" />
              </button>
              <div className="team-hologram-particles" aria-hidden="true">
                {Array.from({ length: 12 }, (_, index) => (
                  <span
                    key={index}
                    style={{
                      left: `${38 + (index % 6) * 4.8}%`,
                      top: `${18 + (index % 4) * 13}%`,
                      animationDelay: `${(index % 6) * 0.35}s`,
                    }}
                  />
                ))}
              </div>
            </div>

            {selectedMember.name && (
              <div className="team-member-details">
                <h3 key={selectedMember.name}>{selectedMember.name}</h3>
                {selectedMember.role && <p className="team-member-role">{selectedMember.role}</p>}
                <p className="team-member-spicy-line">{selectedMember.spicyLine}</p>
              </div>
            )}
          </div>
        </div>
        <span className="team-live-region" aria-live="polite" aria-atomic="true">
          {selectedMember.name ? `${selectedMember.name} selected` : 'Team member selected'}
        </span>
      </section>

      <section className="about-principles" aria-labelledby="about-principles-heading">
        <div className="container">
          <h2 id="about-principles-heading">How we think</h2>
          <div className="about-principle-list">
            {principles.map(({ icon: Icon, title, description }) => (
              <article className="about-principle" key={title}>
                <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-approach" aria-labelledby="about-approach-heading">
        <div className="container about-approach-grid">
          <div className="about-approach-intro">
            <h2 id="about-approach-heading">Working together</h2>
            <p>Email brief first. No forced calls.</p>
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
            <h2 id="about-contact-heading">Start with the problem you want to solve.</h2>
          </div>
          <Link to="/contact" className="about-contact-button">Share a brief <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>
    </div>
  );
}
