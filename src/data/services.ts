export interface Service {
  slug: string;
  name: string;
  shortDesc: string;
  outcome: string;
  deliverables: string[];
  stack: string[];
  icon: 'Bot' | 'Workflow' | 'Server' | 'Layers' | 'Globe' | 'Zap';
}

export const services: Service[] = [
  {
    slug: 'web-scraping-crawling',
    name: 'Automation & Web Scraping (Crawling)',
    shortDesc: 'Scheduled crawlers collect and normalize data from web pages.',
    outcome:
      'Scheduled crawlers collect data from web pages and normalize it for your systems. Playwright can handle JavaScript-rendered pages, with results written to PostgreSQL.',
    deliverables: [
      'Modular per-target crawlers using Playwright, Selenium, and BeautifulSoup',
      'Anti-blocking measures: proxy rotation, rate-throttling, and request fingerprinting',
      'Deterministic deduplication and schema normalization',
      'Direct output to PostgreSQL, JSON APIs, or automated cloud storage',
    ],
    stack: ['Python', 'BeautifulSoup4', 'Selenium', 'Playwright', 'PostgreSQL'],
    icon: 'Bot',
  },
  {
    slug: 'python-pipelines',
    name: 'Python Data & Event Pipelines',
    shortDesc: 'Background jobs run in Python workers and process events asynchronously.',
    outcome:
      'Python pipelines run slow or complex jobs in the background. Celery and Redis handle queues, retries and scheduled jobs.',
    deliverables: [
      'Celery & Redis task queues with retry policies and dead-letter handling',
      'Batch processing, ETL data transformations, and scheduled cron jobs',
      'Third-party webhook ingestion and asynchronous event processors',
      'Detailed worker telemetry, failure alerts, and observability logging',
    ],
    stack: ['Python', 'Celery', 'Redis', 'PostgreSQL', 'Docker'],
    icon: 'Workflow',
  },
  {
    slug: 'custom-backend-apis',
    name: 'Custom Backend Architecture & REST APIs',
    shortDesc: 'Python backends, database schemas and REST APIs.',
    outcome:
      'Backends and REST APIs in Django REST Framework or FastAPI. Permissions, pagination and OpenAPI docs are in from the first endpoint.',
    deliverables: [
      'FastAPI and Django REST Framework API design with OpenAPI documentation',
      'PostgreSQL schema architecture, indexing, and migration pipelines',
      'JWT authentication, Argon2 hashing, and strict role-based access control (RBAC)',
      'Payment gateways, Stripe billing, and third-party API integrations',
    ],
    stack: ['FastAPI', 'Django REST Framework', 'PostgreSQL', 'JWT', 'Stripe'],
    icon: 'Server',
  },
  {
    slug: 'full-stack-apps',
    name: 'Full-Stack Web Applications',
    shortDesc: 'Web applications with browser interfaces and backend services.',
    outcome:
      'Web applications combine a backend with a browser interface. React and TypeScript can power dashboards, internal tools and SaaS platforms.',
    deliverables: [
      'Interactive single-page apps (SPA) built with React, TypeScript, and Tailwind CSS',
      'Secure session management, user workflows, and role-gated admin panels',
      'Real-time data visualization, search filters, and export capabilities',
      'Production deployment on cloud infrastructure (Render, AWS, or Vercel)',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI / Django', 'PostgreSQL'],
    icon: 'Layers',
  },
  {
    slug: 'websites-online',
    name: 'Complete Websites & Online Presence',
    shortDesc: 'Business websites with enquiry forms and search metadata.',
    outcome:
      'Websites give a business a place to explain its services and receive enquiries. Work can include technical SEO, social metadata and a custom domain.',
    deliverables: [
      'Responsive, mobile-optimized engineering with 100% Core Web Vitals score',
      'Technical SEO, Open Graph social share metadata, and canonical sitemaps',
      'Direct enquiry capture, custom forms, and WhatsApp / email integrations',
      'Custom domain configuration, SSL certificates, and fast CDN hosting',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Static Prerendering', 'Cloudflare'],
    icon: 'Globe',
  },
  {
    slug: 'system-rescue-optimization',
    name: 'System Optimization & Code Rescue',
    shortDesc: 'Query tuning, legacy refactoring and codebase reviews for existing systems.',
    outcome:
      'Code reviews and query analysis identify slow or fragile parts of an existing system. A review can deliver an audit, an automated test suite and an architecture roadmap.',
    deliverables: [
      'Comprehensive codebase, security, and query performance audit',
      'Resolution of N+1 database queries, slow joins, and connection pooling issues',
      'Automated testing suites and CI/CD security scanning integration',
      'Clear documentation and architectural roadmap for ongoing scaling',
    ],
    stack: ['Python', 'PostgreSQL', 'GitHub Actions', 'Query Optimization', 'Docker'],
    icon: 'Zap',
  },
];
