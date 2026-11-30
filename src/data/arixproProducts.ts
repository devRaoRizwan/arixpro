export interface ArixProProductStep {
  title: string
  detail: string
}

export interface ArixProProduct {
  slug: keyof typeof import('./demoUrls').DEMO_URLS
  name: string
  oneLiner: string
  title: string
  service: string
  whatItIs: string
  features: string[]
  howItWorks: ArixProProductStep[]
  keyDecisions: string[]
  technologies: string[]
  demoScope: string
  cardTechnologies: string[]
}

export const arixProProducts: ArixProProduct[] = [
  {
    slug: 'mediqueue',
    name: 'MediQueue',
    oneLiner: 'Appointment and queue system for clinics.',
    title: 'MediQueue | Clinic Appointment System | ArixPro',
    service: 'web-platforms-full-stack',
    whatItIs: 'One system for a clinic’s doctors, schedules and patient bookings. Patients book online, reminder records are created with each booking, and the front desk runs the day from a single queue screen.',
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
    title: 'FleetPulse | Fleet Tracking Platform | ArixPro',
    service: 'mobile-apps',
    whatItIs: 'A dispatcher view for vehicles and deliveries, with route replay and a public tracking page for each delivery. The demo simulates driver movement along recorded Lahore routes.',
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
    title: 'TableStack | QR Ordering for Restaurants | ArixPro',
    service: 'web-platforms-full-stack',
    whatItIs: 'Guests open a table link to browse a menu and place an order. Orders for the same sitting share one bill, while the kitchen display shows item states and elapsed time.',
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
    title: 'EstateGrid | Property Listing Aggregation | ArixPro',
    service: 'web-scraping-crawling',
    whatItIs: 'A property search demo that collects listings from two local fixture portals, normalizes their formats and merges likely duplicates into one searchable index.',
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
    title: 'LearnLoop | Online Course Platform | ArixPro',
    service: 'web-platforms-full-stack',
    whatItIs: 'A course platform demo that records lesson and quiz activity, computes progress from those events and issues a verifiable PDF certificate after completion.',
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
    title: 'InvoiceNest | Invoicing for Small Businesses | ArixPro',
    service: 'custom-backend-apis',
    whatItIs: 'An invoicing demo for recurring bills, recorded payments and a clear receivables view. Invoice states are calculated from payment records and due dates.',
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
]
