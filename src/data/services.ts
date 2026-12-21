export interface Service {
  slug: string;
  name: string;
  outcome: string;
  deliverables: string[];
  stack: string[];
  icon: 'Globe' | 'LayoutDashboard' | 'Smartphone' | 'Server' | 'Bot' | 'Workflow' | 'Wrench' | 'MessageCircle';
  image: string;
  imageAlt: string;
  accent: string;
  label: string;
  bestFor: string;
  relatedPath: string;
  relatedLabel: string;
}

export const services: Service[] = [
  {
    slug: 'service-websites',
    name: 'Websites and Online Presence',
    outcome: 'Fast, credible website that turns visitors into enquiries.',
    deliverables: [
      'Custom design and build',
      'Enquiry forms and WhatsApp/email capture',
      'Technical SEO metadata and sitemap',
      'Domain, SSL, hosting, and launch',
    ],
    stack: ['WordPress', 'React', 'Tailwind CSS', 'Cloudflare'],
    icon: 'Globe',
    image: '/services/images/service-websites.jpeg',
    imageAlt: 'Website interface design displayed across desktop and mobile screens',
    accent: '#0F766E',
    label: 'Websites',
    bestFor: 'Businesses that need a sharp online presence, fast.',
    relatedPath: '/work/sitescopia',
    relatedLabel: 'See related work',
  },
  {
    slug: 'service-platforms',
    name: 'Full-Stack Web Platforms',
    outcome: 'Complete web product for users, orders, and daily operations—from interface to backend.',
    deliverables: [
      'User accounts, dashboards, and admin tools',
      'Database design and integrations',
      'Payments, roles, and permissions',
      'Deployment, backups, and monitoring',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
    icon: 'LayoutDashboard',
    image: '/services/images/service-platforms.jpeg',
    imageAlt: 'Web application dashboard shown on a desktop screen',
    accent: '#0284C7',
    label: 'Web platforms',
    bestFor: 'SaaS products, marketplaces, and internal tools.',
    relatedPath: '/work/tablestack',
    relatedLabel: 'See related work',
  },
  {
    slug: 'service-mobile',
    name: 'Mobile Apps',
    outcome: 'An app your customers or staff can keep on their home screen.',
    deliverables: [
      'iOS and Android from one codebase where suitable',
      'Backend, accounts, and notifications',
      'Orders, bookings, and tracking flows',
      'Store submission and update support',
    ],
    stack: ['React', 'TypeScript', 'FastAPI'],
    icon: 'Smartphone',
    image: '/services/images/service-mobile.jpeg',
    imageAlt: 'Mobile application screens presented on a smartphone',
    accent: '#EA580C',
    label: 'Mobile apps',
    bestFor: 'Consumer products and field teams.',
    relatedPath: '/work/fleetpulse',
    relatedLabel: 'See related work',
  },
  {
    slug: 'service-backend',
    name: 'Backend Architecture and REST APIs',
    outcome: 'A reliable backend behind your product, documented and secure.',
    deliverables: [
      'FastAPI or Django REST with OpenAPI',
      'PostgreSQL schema, indexing, and migrations',
      'JWT, roles, and rate limits',
      'Payments and third-party integrations',
    ],
    stack: ['Python', 'FastAPI', 'Django', 'PostgreSQL', 'Redis'],
    icon: 'Server',
    image: '/services/images/service-backend.jpeg',
    imageAlt: 'Backend architecture diagram connecting an application to its data',
    accent: '#E11D48',
    label: 'Backend and APIs',
    bestFor: 'Products scaling beyond their first build.',
    relatedPath: '/work/jobharvester',
    relatedLabel: 'See related work',
  },
  {
    slug: 'service-automation',
    name: 'Automation and Web Scraping',
    outcome: 'Less manual copying, with clean data delivered on a schedule.',
    deliverables: [
      'Scheduled collection from websites and portals',
      'Data cleaning, deduplication, and normalization',
      'Respectful rate limits and safe retries',
      'Database, API, or CSV output with alerts',
    ],
    stack: ['Python', 'Playwright', 'Selenium', 'PostgreSQL'],
    icon: 'Bot',
    image: '/services/images/service-automation.jpeg',
    imageAlt: 'Automated web data collection and processing workflow',
    accent: '#65A30D',
    label: 'Automation',
    bestFor: 'Teams checking and updating data every day.',
    relatedPath: '/work/jobharvester',
    relatedLabel: 'See related work',
  },
  {
    slug: 'service-pipelines',
    name: 'Data and Event Pipelines',
    outcome: 'Data moving cleanly between tools, without manual exports.',
    deliverables: [
      'Queues, workers, and scheduled jobs',
      'Webhook and event processing',
      'Retries, failure alerts, and observability',
      'Reports and system synchronization',
    ],
    stack: ['Python', 'Celery', 'Redis', 'RabbitMQ', 'Docker'],
    icon: 'Workflow',
    image: '/services/images/service-pipelines.jpeg',
    imageAlt: 'Data pipeline showing information moving through connected stages',
    accent: '#0D9488',
    label: 'Data pipelines',
    bestFor: 'Companies growing across multiple tools.',
    relatedPath: '/work/bomwatcher',
    relatedLabel: 'See related work',
  },
  {
    slug: 'service-rescue',
    name: 'System Optimization and Code Rescue',
    outcome: 'A faster, more stable system you can build on again.',
    deliverables: [
      'Codebase, security, and query audit',
      'Slow query and N+1 fixes',
      'Tests, CI/CD, and security scanning',
      'Clear roadmap for next steps',
    ],
    stack: ['Python', 'Docker', 'GitHub Actions', 'PostgreSQL'],
    icon: 'Wrench',
    image: '/services/images/service-rescue.jpeg',
    imageAlt: 'Software maintenance and diagnostics workspace',
    accent: '#D97706',
    label: 'Rescue and optimization',
    bestFor: 'Existing products that are slow or fragile.',
    relatedPath: '/process',
    relatedLabel: 'See our process',
  },
  {
    slug: 'service-chatbots',
    name: 'AI Chatbots and Assistants',
    outcome: 'An assistant that answers from your content and hands over when needed.',
    deliverables: [
      'Knowledge from your website and documents',
      'Booking, lead capture, and CRM actions',
      'Human handoff for complex questions',
      'Conversation logs for review',
    ],
    stack: ['Python', 'FastAPI', 'OpenAI', 'WhatsApp'],
    icon: 'MessageCircle',
    image: '/services/images/service-chatbots.jpeg',
    imageAlt: 'Conversational interface illustrating a chatbot exchange',
    accent: '#F04438',
    label: 'AI assistants',
    bestFor: 'Support, sales, and internal knowledge teams.',
    relatedPath: '/contact',
    relatedLabel: 'Contact us',
  },
];

export interface HomeServiceTech {
  icon: string;
  label: string;
}

export interface HomeService {
  slug: string;
  anchor: string;
  name: string;
  icon: Service['icon'];
  description: string;
  imageAlt: string;
  tech: [HomeServiceTech, HomeServiceTech, HomeServiceTech, HomeServiceTech];
}

export const homeServices: HomeService[] = [
  {
    slug: 'service-websites',
    anchor: 'websites',
    name: 'Websites and Online Presence',
    icon: 'Globe',
    description: 'Fast credible website that turns visitors into enquiries.',
    imageAlt: 'Website interface design displayed across desktop and mobile screens',
    tech: [
      { icon: 'wordpress', label: 'WordPress' },
      { icon: 'react', label: 'React' },
      { icon: 'tailwind-css', label: 'Tailwind CSS' },
      { icon: 'cloudflare', label: 'Cloudflare' },
    ],
  },
  {
    slug: 'service-platforms',
    anchor: 'platforms',
    name: 'Full-Stack Web Platforms',
    icon: 'LayoutDashboard',
    description: 'Complete web product for users, orders and daily operations.',
    imageAlt: 'Web application dashboard shown on a desktop screen',
    tech: [
      { icon: 'react', label: 'React' },
      { icon: 'typescript', label: 'TypeScript' },
      { icon: 'fastapi', label: 'FastAPI' },
      { icon: 'postgresql', label: 'PostgreSQL' },
    ],
  },
  {
    slug: 'service-mobile',
    anchor: 'mobile',
    name: 'Mobile Apps',
    icon: 'Smartphone',
    description: 'App customers or staff keep on home screen.',
    imageAlt: 'Mobile application screens presented on a smartphone',
    tech: [
      { icon: 'flutter', label: 'Flutter' },
      { icon: 'dart', label: 'Dart' },
      { icon: 'android', label: 'Android' },
      { icon: 'ios', label: 'iOS' },
    ],
  },
  {
    slug: 'service-backend',
    anchor: 'backend',
    name: 'Backend Architecture and REST APIs',
    icon: 'Server',
    description: 'Reliable backend, documented and secure.',
    imageAlt: 'Backend architecture diagram connecting an application to its data',
    tech: [
      { icon: 'python', label: 'Python' },
      { icon: 'fastapi', label: 'FastAPI' },
      { icon: 'django', label: 'Django' },
      { icon: 'postgresql', label: 'PostgreSQL' },
    ],
  },
  {
    slug: 'service-automation',
    anchor: 'automation',
    name: 'Automation and Web Scraping',
    icon: 'Bot',
    description: 'Less manual copying, clean data on schedule.',
    imageAlt: 'Automated web data collection and processing workflow',
    tech: [
      { icon: 'python', label: 'Python' },
      { icon: 'selenium', label: 'Selenium' },
      { icon: 'celery', label: 'Celery' },
      { icon: 'redis', label: 'Redis' },
    ],
  },
  {
    slug: 'service-pipelines',
    anchor: 'pipelines',
    name: 'Data and Event Pipelines',
    icon: 'Workflow',
    description: 'Data moving cleanly between tools.',
    imageAlt: 'Data pipeline showing information moving through connected stages',
    tech: [
      { icon: 'celery', label: 'Celery' },
      { icon: 'rabbitmq', label: 'RabbitMQ' },
      { icon: 'redis', label: 'Redis' },
      { icon: 'docker', label: 'Docker' },
    ],
  },
  {
    slug: 'service-rescue',
    anchor: 'rescue',
    name: 'System Optimization and Code Rescue',
    icon: 'Wrench',
    description: 'Faster, stable system you can build on again.',
    imageAlt: 'Software maintenance and diagnostics workspace',
    tech: [
      { icon: 'docker', label: 'Docker' },
      { icon: 'githubactions', label: 'GitHub Actions' },
      { icon: 'postgresql', label: 'PostgreSQL' },
      { icon: 'redis', label: 'Redis' },
    ],
  },
  {
    slug: 'service-chatbots',
    anchor: 'chatbots',
    name: 'AI Chatbots and Assistants',
    icon: 'MessageCircle',
    description: 'Answers from your content, human handoff when needed.',
    imageAlt: 'Conversational interface illustrating a chatbot exchange',
    tech: [
      { icon: 'python', label: 'Python' },
      { icon: 'langchain', label: 'LangChain' },
      { icon: 'fastapi', label: 'FastAPI' },
      { icon: 'whatsapp', label: 'WhatsApp' },
    ],
  },
];
