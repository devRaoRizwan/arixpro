export interface ArixProProductStep {
  title: string
  detail: string
}

export interface ArixProMetaHighlight {
  icon: string
  label: string
  value: string
}

export interface ArixProFeatureCard {
  title: string
  detail: string
  checks: [string, string, string]
}

export interface ArixProProduct {
  slug: string
  name: string
  oneLiner: string
  category: string
  accent: string
  banner: string
  slides: [string, string, string]
  highlights: [ArixProMetaHighlight, ArixProMetaHighlight]
  title: string
  service: string
  whatItIs: string
  features: string[]
  howItWorks: ArixProProductStep[]
  keyDecisions: string[]
  problemParagraphs?: [string, string]
  builtParagraphs?: [string, string]
  featureCards?: ArixProFeatureCard[]
  technologies: string[]
  demoScope: string
  cardTechnologies: string[]
}

export const arixProProducts: ArixProProduct[] = [
  {
    slug: 'mediqueue',
    name: 'MediQueue',
    oneLiner: 'Appointment and queue system for clinics.',
    category: 'Web platform',
    accent: '#0E9F6E',
    banner: '/work/images/mq_banner.jpeg',
    slides: ['/work/images/mq1.jpeg', '/work/images/mq2.jpeg', '/work/images/mq3.jpeg'],
    highlights: [
      { icon: 'calendar', label: 'No double booking', value: 'Slot locked at booking' },
      { icon: 'bell', label: 'Reminders scheduled', value: 'Day before and 2 hours before' },
    ],
    title: 'MediQueue | Clinic Appointment System | ArixPro',
    service: 'web-platforms-full-stack',
    whatItIs: 'One system for a clinic’s doctors, schedules and patient bookings. Patients book online, reminder records are created with each booking, and the front desk runs the day from a single queue screen.',
    problemParagraphs: [
      'Appointment slots need to stay consistent with each doctor’s schedule and must not be booked twice.',
      'The front desk needs one view for check-ins, walk-ins, cancellations and no-shows throughout the day.',
    ],
    features: [
      'Doctor schedules with per-doctor slot lengths.',
      'Online booking without a patient account; the phone number identifies the patient.',
      'Database transaction and a unique index prevent an active slot from being booked twice.',
      'Two WhatsApp reminder records per booking: one for the day before and one for two hours before.',
      'Front-desk queue board with check-in, walk-ins, completion, no-show and cancellation actions.',
      'Daily appointments displayed in time order.',
    ],
    howItWorks: [
      { title: 'Choose a slot', detail: 'A patient selects a doctor and an available time. The booking transaction and database constraint protect the slot from a duplicate booking.' },
      { title: 'Record reminders', detail: 'The booking creates two reminder rows that are visible in the outbox for review.' },
      { title: 'Run the queue', detail: 'The front desk checks patients in, adds walk-ins and updates each appointment as the day progresses.' },
    ],
    keyDecisions: [
      'Phone number is the patient identity, so booking does not require a password or account.',
      'Reminder rows are stored with the appointment, creating an auditable outbox.',
      'A database transaction and unique index provide the final protection against duplicate active slots.',
    ],
    technologies: ['Python', 'Django REST Framework', 'PostgreSQL', 'Celery', 'Redis', 'React', 'WhatsApp'],
    cardTechnologies: ['Django REST Framework', 'PostgreSQL', 'Celery', 'WhatsApp'],
    demoScope: 'This build uses FastAPI and SQLite. WhatsApp reminders are recorded in the outbox but are not sent; a background delivery worker is not included.',
  },
  {
    slug: 'fleetpulse',
    name: 'FleetPulse',
    oneLiner: 'Fleet tracking and delivery management platform.',
    category: 'Mobile app · Web platform',
    accent: '#EA580C',
    banner: '/work/images/fp_banner.jpeg',
    slides: ['/work/images/fp1.jpeg', '/work/images/fp2.jpeg', '/work/images/fp3.jpeg'],
    highlights: [
      { icon: 'clock', label: 'Delivery updates', value: 'Live ETA and status' },
      { icon: 'shield', label: 'Proof', value: 'Photo and signature saved' },
    ],
    title: 'FleetPulse | Fleet Tracking Platform | ArixPro',
    service: 'mobile-apps',
    whatItIs: 'A dispatcher view for vehicles and deliveries, with route replay and a public tracking page for each delivery. The demo simulates driver movement along recorded Lahore routes.',
    problemParagraphs: [
      'Dispatchers need a current view of vehicle positions, delivery assignments and status changes.',
      'Customers need a way to check delivery status without using the dispatcher view.',
    ],
    features: [
      'Dispatcher map refreshes current vehicle positions from the API.',
      'Recorded route replay updates vehicle positions and stores location pings.',
      'Create deliveries, assign them to a driver and update their delivery state.',
      'Public tracking page for each delivery, opened with an unguessable tracking token.',
      'Delivery history is stored separately from the current map positions.',
    ],
    howItWorks: [
      { title: 'Create a delivery', detail: 'The dispatcher creates a delivery and can assign it to one of the available drivers.' },
      { title: 'Update positions', detail: 'A route simulator advances recorded waypoints and writes current positions and history pings.' },
      { title: 'Share tracking', detail: 'A public tracking link uses a unique token to show the delivery status without an account.' },
    ],
    keyDecisions: [
      'Current positions and historical pings use separate records so the map can read the latest location directly.',
      'Route replay makes the map demonstrable without a phone GPS feed or an external map service.',
      'Each tracking page uses an unguessable delivery token instead of exposing a database identifier.',
    ],
    technologies: ['Python', 'FastAPI', 'React Native', 'PostgreSQL', 'Redis', 'Docker', 'React'],
    cardTechnologies: ['FastAPI', 'React Native', 'Redis', 'Docker'],
    demoScope: 'Vehicle movement is simulated with recorded routes; there is no driver phone app, geofence alerting or mileage report in this build. It uses SQLite rather than PostgreSQL and Redis.',
  },
  {
    slug: 'tablestack',
    name: 'TableStack',
    oneLiner: 'QR ordering and kitchen display system for restaurants.',
    category: 'Web platform',
    accent: '#D97706',
    banner: '/work/images/ts_banner.jpeg',
    slides: ['/work/images/ts1.jpeg', '/work/images/ts2.jpeg', '/work/images/ts3.jpeg'],
    highlights: [
      { icon: 'qr', label: 'No app needed', value: 'Scan table QR and order' },
      { icon: 'receipt', label: 'One running bill', value: 'Orders join the same session' },
    ],
    title: 'TableStack | QR Ordering for Restaurants | ArixPro',
    service: 'web-platforms-full-stack',
    whatItIs: 'Guests open a table link to browse a menu and place an order. Orders for the same sitting share one bill, while the kitchen display shows item states and elapsed time.',
    problemParagraphs: [
      'Guests need to browse the menu and place an order from their table without installing an app.',
      'Kitchen staff need incoming orders and item states in one view while a table keeps one running bill.',
    ],
    features: [
      'A permanent table link opens the menu for that table.',
      'Guests build a cart and place orders without creating an account or downloading an app.',
      'Orders for the same table join one open session and running bill.',
      'Kitchen display groups orders by table and advances items through new, preparing and served.',
      'Sold-out items are checked again when an order is placed.',
      'A clearly labelled demo payment closes the table session without charging a card.',
    ],
    howItWorks: [
      { title: 'Open a table', detail: 'A guest opens the table’s permanent link, browses available items and submits a cart.' },
      { title: 'Share one session', detail: 'The order joins the table’s open session; the kitchen board polls for new orders and item updates.' },
      { title: 'Close the bill', detail: 'Staff advance item states. The demo payment action closes the session without contacting a payment provider.' },
    ],
    keyDecisions: [
      'A table has a permanent token, while each sitting gets its own session and bill.',
      'Availability is checked again at order time so a recently sold-out item is rejected.',
      'Item prices are snapshotted onto the order so later menu edits do not change an open bill.',
    ],
    technologies: ['Python', 'Django REST Framework', 'PostgreSQL', 'Stripe', 'React', 'TypeScript', 'Tailwind CSS'],
    cardTechnologies: ['Django REST Framework', 'Stripe', 'TypeScript', 'Tailwind CSS'],
    demoScope: 'The demo uses SQLite and polling for kitchen updates rather than websockets. Its test payment is local only; no Stripe payment is made.',
  },
  {
    slug: 'estategrid',
    name: 'EstateGrid',
    oneLiner: 'Property listing aggregation and search portal.',
    category: 'Automation · Web platform',
    accent: '#4338CA',
    banner: '/work/images/eg_banner.jpeg',
    slides: ['/work/images/eg1.jpeg', '/work/images/eg2.jpeg', '/work/images/eg3.jpeg'],
    highlights: [
      { icon: 'copy', label: 'Duplicates removed', value: 'Same home merged, sources kept' },
      { icon: 'tag', label: 'Clean prices', value: 'Lakh, crore, Marla normalised' },
    ],
    title: 'EstateGrid | Property Listing Aggregation | ArixPro',
    service: 'web-scraping-crawling',
    whatItIs: 'A property search demo that collects listings from two local fixture portals, normalizes their formats and merges likely duplicates into one searchable index.',
    problemParagraphs: [
      'Listings from different sources use inconsistent formats for prices, areas and property details.',
      'Search results need to group likely duplicates without losing their original source records.',
    ],
    features: [
      'Collectors fetch and parse listing pages served by two local fixture portals.',
      'Cleaning normalizes lakh and crore prices and Marla, Kanal and square-foot areas.',
      'Matching groups likely duplicate properties and retains each source listing.',
      'Search filters include beds, maximum price and area text.',
      'A plotted map view shows canonical listing locations.',
      'An operator board shows source runs and pipeline counts.',
    ],
    howItWorks: [
      { title: 'Collect raw listings', detail: 'Collectors fetch both fixture pages and store parsed source records without editing the raw values.' },
      { title: 'Clean and match', detail: 'A cleaning pass normalizes price and area formats; a matching pass clusters likely duplicates.' },
      { title: 'Search canonical results', detail: 'The public search and operator board read the cleaned, canonical records and pipeline status.' },
    ],
    keyDecisions: [
      'Raw source data is kept separate from cleaned data so normalization can be reviewed and rerun.',
      'Matching groups listings conservatively; uncertain matches are better left separate than merged incorrectly.',
      'Price and area normalization happens during cleaning rather than every time someone searches.',
    ],
    technologies: ['Python', 'Django', 'Celery', 'PostgreSQL', 'Selenium', 'React', 'Vite'],
    cardTechnologies: ['Django', 'Celery', 'Selenium', 'Vite'],
    demoScope: 'The collectors target two local fixture portals rather than public property sites. Collection runs synchronously in this build, and the map is an SVG plot; storage uses SQLite.',
  },
  {
    slug: 'learnloop',
    name: 'LearnLoop',
    oneLiner: 'Online course platform with progress tracking.',
    category: 'Web platform',
    accent: '#5B2EE5',
    banner: '/work/images/ll_banner.jpeg',
    slides: ['/work/images/ll1.jpeg', '/work/images/ll2.jpeg', '/work/images/ll3.jpeg'],
    highlights: [
      { icon: 'play', label: 'Learn in loops', value: 'Lessons, quiz, certificate' },
      { icon: 'badge', label: 'Verifiable proof', value: 'Certificate code anyone can check' },
    ],
    title: 'LearnLoop | Online Course Platform | ArixPro',
    service: 'web-platforms-full-stack',
    whatItIs: 'A course platform demo that records lesson and quiz activity, computes progress from those events and issues a verifiable PDF certificate after completion.',
    problemParagraphs: [
      'Course progress needs to reflect recorded lesson activity and quiz attempts.',
      'Certificates need to follow completion requirements and remain verifiable after issue.',
    ],
    features: [
      'Course sections and lessons with a lesson completion action.',
      'Lesson views and completions recorded as progress events.',
      'Auto-marked quizzes with stored attempts and pass results.',
      'A PDF certificate is generated after lessons are complete and the quiz is passed.',
      'A public verification page checks a certificate by its unique code.',
    ],
    howItWorks: [
      { title: 'Record learning activity', detail: 'Opening and completing lessons writes progress events; progress is computed from those records.' },
      { title: 'Take the quiz', detail: 'Quiz answers are checked against stored answers, and each attempt is recorded.' },
      { title: 'Issue and verify', detail: 'After the completion requirements are met, the system creates a PDF certificate and a public verification code.' },
    ],
    keyDecisions: [
      'Progress is derived from events instead of a manually maintained completion percentage.',
      'Certificate issuance depends on lesson completion and a passed quiz.',
      'Verification uses a public code page, so a certificate can be checked without an account.',
    ],
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'AWS', 'Stripe'],
    cardTechnologies: ['FastAPI', 'TypeScript', 'AWS', 'Stripe'],
    demoScope: 'The demo uses one seeded student and SQLite. Enrollment is a test flow; it does not charge a card. Nudge emails and a creator dashboard are not included.',
  },
  {
    slug: 'invoicenest',
    name: 'InvoiceNest',
    oneLiner: 'Invoicing and payment tracking for small businesses.',
    category: 'Web platform',
    accent: '#059669',
    banner: '/work/images/in_banner.jpeg',
    slides: ['/work/images/in1.jpeg', '/work/images/in2.jpeg', '/work/images/in3.jpeg'],
    highlights: [
      { icon: 'wallet', label: 'Know who paid', value: 'Part payments and balance' },
      { icon: 'repeat', label: 'Recurring invoices', value: 'Next invoice generated for you' },
    ],
    title: 'InvoiceNest | Invoicing for Small Businesses | ArixPro',
    service: 'custom-backend-apis',
    whatItIs: 'An invoicing demo for recurring bills, recorded payments and a clear receivables view. Invoice states are calculated from payment records and due dates.',
    problemParagraphs: [
      'Invoice balances need to reflect part payments, remaining amounts and due dates.',
      'Recurring invoices need a tracked next run, and reminders must follow invoice state.',
    ],
    features: [
      'Invoices with line items, server-computed totals, tax and discounts.',
      'PDF invoice snapshots stored when an invoice is sent.',
      'Recurring plans can generate invoices and advance their next run date.',
      'Part-payment records keep each invoice balance and state current.',
      'Receivables dashboard shows outstanding and overdue balances.',
      'A reminder runner logs due reminders using the invoice state and due date.',
    ],
    howItWorks: [
      { title: 'Create and send', detail: 'The server calculates invoice totals and stores a PDF snapshot when the invoice is sent.' },
      { title: 'Check what is due', detail: 'The reminder runner checks invoice state and due dates, then writes due reminder records to the outbox.' },
      { title: 'Record payments', detail: 'A payment record updates the balance and invoice state; paid invoices are excluded from reminders.' },
    ],
    keyDecisions: [
      'Invoice state is derived from payment records rather than maintained as a separate unchecked value.',
      'Invoice numbers are sequential and never reused; drafts are voided instead of deleted.',
      'A stored PDF snapshot preserves the exact document generated when the invoice was sent.',
    ],
    technologies: ['Python', 'Django REST Framework', 'PostgreSQL', 'Celery', 'Stripe', 'Docker', 'React'],
    cardTechnologies: ['Django REST Framework', 'Celery', 'Stripe', 'Docker'],
    demoScope: 'Payments are entered manually and do not use Stripe. Reminder records are written to an outbox but no email is sent; this build uses SQLite and in-process actions.',
  },
  {
    slug: 'reporadar',
    name: 'RepoRadar',
    oneLiner: 'Paste a GitHub repo, see how the codebase works.',
    category: 'Developer tool · AI platform',
    accent: '#2563EB',
    banner: '/work/images/rr_banner.jpeg',
    slides: ['/work/images/rr1.jpeg', '/work/images/rr2.jpeg', '/work/images/rr3.jpeg'],
    highlights: [
      { icon: 'map', label: 'Architecture graph', value: 'Modules and dependencies mapped' },
      { icon: 'file', label: 'Onboarding guide', value: 'Reading path in order' },
    ],
    title: 'RepoRadar | GitHub Repository Analysis | ArixPro',
    service: 'custom-backend-apis',
    whatItIs: 'RepoRadar takes a public GitHub repository URL and returns an architecture map, code quality findings and an onboarding guide.',
    problemParagraphs: [
      'Joining an unfamiliar codebase means days of reading files before the first useful change. The structure, the risky modules and the right starting point are all hidden in the code.',
      'Generic AI summaries do not help. Developers need evidence: which modules connect, where the complexity sits, and what to read first.',
    ],
    builtParagraphs: [
      'RepoRadar takes a public GitHub repository URL and returns an architecture map, code quality findings and an onboarding guide. No account and no GitHub token needed.',
      'Every finding points to the exact file and line with a suggested fix, and the guide is built from the actual stack detected in the project files.',
    ],
    features: [
      'Architecture graph',
      'Code smell detection',
      'Onboarding guide',
    ],
    featureCards: [
      {
        title: 'Architecture graph',
        detail: 'The codebase drawn as connected modules. Select any module to see what it imports and what depends on it.',
        checks: ['Searchable and zoomable graph', 'Module inspector with dependencies', 'Key files ranked by importance'],
      },
      {
        title: 'Code smell detection',
        detail: 'Long functions, god classes, deep nesting and high complexity flagged with severity, file and line.',
        checks: ['Suggested fix for every finding', 'Severity levels that mean something', 'No fake clean results'],
      },
      {
        title: 'Onboarding guide',
        detail: 'A reading path in order, setup commands detected from project files, and first contribution ideas.',
        checks: ['Stack detected automatically', 'Private shareable report link', 'PDF export included'],
      },
    ],
    howItWorks: [
      { title: 'Paste repo URL', detail: 'Any public GitHub repository, no sign-in.' },
      { title: 'Analysis runs', detail: 'Modules parsed, graph built, smells detected.' },
      { title: 'Explore the map', detail: 'Inspect modules, findings and key files.' },
      { title: 'Share the guide', detail: 'Private link or PDF for the next developer.' },
    ],
    keyDecisions: [
      'Every finding points to the exact file and line.',
      'The onboarding guide is built from the detected project stack.',
      'No account or GitHub token is required.',
    ],
    technologies: ['Python', 'FastAPI', 'Celery', 'PostgreSQL', 'React', 'Docker'],
    cardTechnologies: [],
    demoScope: 'Public GitHub repository analysis.',
  },
  {
    slug: 'tandoorlane',
    name: 'TandoorLane',
    oneLiner: 'Food ordering with live tracking for fast-food restaurants.',
    category: 'Web platform · E-commerce',
    accent: '#C2410C',
    banner: '/work/images/tl_banner.jpeg',
    slides: ['/work/images/tl1.png', '/work/images/tl2.png', '/work/images/tl3.png'],
    highlights: [
      { icon: 'bike', label: 'Delivery or pickup', value: 'Guest checkout, no account' },
      { icon: 'map-pin', label: 'Live tracking', value: 'Track by order ID and phone' },
    ],
    title: 'TandoorLane | Food Ordering and Delivery | ArixPro',
    service: 'web-platforms-full-stack',
    whatItIs: 'TandoorLane is a complete ordering system with a menu, customisation, guest checkout and live order tracking.',
    problemParagraphs: [
      'Small fast-food restaurants take orders on phone calls and WhatsApp chats. Orders get missed, addresses get garbled, and nobody knows where a delivery actually is.',
      'Customers expect a menu with real prices, deals with real savings, and tracking after checkout, without creating an account.',
    ],
    builtParagraphs: [
      'TandoorLane is a complete ordering system: menu with search and customisation, cart with promo codes, guest checkout with map pin, and live order tracking by order ID and phone.',
      'The owner runs everything from one admin board: new orders, kitchen stages, riders, menu availability and promo codes, with Cash on Delivery tracked live.',
    ],
    features: [
      'Menu and customisation',
      'Guest checkout and tracking',
      'Admin order board',
    ],
    featureCards: [
      {
        title: 'Menu and customisation',
        detail: 'Size, crust, add-ons and spice level per dish, with the price updating as options change.',
        checks: ['Search, sort and category filters', 'Deals with strikethrough savings', 'Every dish photo unique'],
      },
      {
        title: 'Guest checkout and tracking',
        detail: 'Delivery or pickup, address pinned on map, Cash on Delivery or card, then a live tracking timeline.',
        checks: ['No account needed', 'Track by order ID and phone', 'Promo codes applied in cart'],
      },
      {
        title: 'Admin order board',
        detail: 'New, preparing and out for delivery columns with timers, rider status and day sales summary.',
        checks: ['Sold out hides from menu instantly', 'Promo code management', 'COD collected tracked live'],
      },
    ],
    howItWorks: [
      { title: 'Browse and customise', detail: 'Pick a dish, choose size and add-ons.' },
      { title: 'Checkout as guest', detail: 'Pin address, choose delivery or pickup, pay COD or card.' },
      { title: 'Kitchen prepares', detail: 'Order moves through admin board stages.' },
      { title: 'Track to the door', detail: 'Live timeline until delivered.' },
    ],
    keyDecisions: [
      'Guest checkout does not require an account.',
      'Cash on Delivery status is tracked from the admin board.',
      'Menu availability updates immediately.',
    ],
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'Docker'],
    cardTechnologies: [],
    demoScope: 'Fast-food ordering and delivery platform.',
  },
  {
    slug: 'awardnest',
    name: 'AwardNest',
    oneLiner: 'Custom shields and awards with live design preview.',
    category: 'E-commerce · Web platform',
    accent: '#B8860B',
    banner: '/work/images/an_banner.jpeg',
    slides: ['/work/images/an1.jpeg', '/work/images/an2.jpeg', '/work/images/an3.jpeg'],
    highlights: [
      { icon: 'eye', label: 'Preview first', value: 'Logo and wording engraved live' },
      { icon: 'package', label: 'Bulk orders', value: 'Instant quote, proof approved' },
    ],
    title: 'AwardNest | Custom Shields and Awards | ArixPro',
    service: 'web-platforms-full-stack',
    whatItIs: 'AwardNest is a catalog and configurator for shields, plaques, medals and desk plates.',
    problemParagraphs: [
      'Ordering custom shields usually means WhatsApp messages, no prices upfront, and hoping the engraving looks right when the box finally arrives.',
      'Schools and companies ordering in bulk need to see the design, the per-piece price and the delivery date before they commit.',
    ],
    builtParagraphs: [
      'AwardNest is a catalog and configurator for shields, plaques, medals and desk plates. Customers filter by material, use and budget, then design their shield with logo and wording previewed live.',
      'Instant quote with bulk pricing, design proof approved before production, and order tracking through the workshop board until courier delivery.',
    ],
    features: [
      'Catalog with prices upfront',
      'Live configurator',
      'Production tracking',
    ],
    featureCards: [
      {
        title: 'Catalog with prices upfront',
        detail: 'Filter by material, use case, size and budget. Every design shows a starting price and bulk discount.',
        checks: ['48 designs with starting prices', 'Bulk pricing from 10 pieces', 'Preview included on every design'],
      },
      {
        title: 'Live configurator',
        detail: 'Material, size, box and quantity selectors with logo upload and wording engraved on the shield in real time.',
        checks: ['Logo and wording previewed live', 'Instant quote breakdown', 'Approval before production'],
      },
      {
        title: 'Production tracking',
        detail: 'Quote approved, proof signed off, shields in production, courier booked, with a workshop board for the owner.',
        checks: ['Live production status', 'Delivery date confirmed upfront', 'WhatsApp updates from the workshop'],
      },
    ],
    howItWorks: [
      { title: 'Pick a design', detail: 'Filter catalog by material, use and budget.' },
      { title: 'Customise it', detail: 'Logo, wording, size, box and quantity.' },
      { title: 'Approve the proof', detail: 'Instant quote, design checked before production.' },
      { title: 'Track delivery', detail: 'Production status until courier arrival.' },
    ],
    keyDecisions: [
      'Every design shows a starting price and bulk discount.',
      'The design proof is approved before production.',
      'Delivery status is tracked until courier arrival.',
    ],
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'Docker'],
    cardTechnologies: [],
    demoScope: 'Custom shield and award catalog and configurator.',
  },
]
