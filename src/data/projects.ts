import type { PortfolioProject } from '../types/portfolio';

export const projects: PortfolioProject[] = [
  {
    id: 'bookmytix',
    title: 'BookMyTix',
    category: 'Full-Stack Development · Featured',
    description: 'A movie and event ticket booking platform with discovery, reservations, and account flows backed by PostgreSQL.',
    technologies: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Drizzle ORM', 'JWT'],
    highlights: ['Movie and theatre discovery', 'Seat selection and reservations', 'JWT authentication', 'Vitest and Supertest coverage'],
    github: 'https://github.com/ayushdwivedi230/bookmytix',
    demo: 'https://bookmytix-psi.vercel.app/',
    screenshots: [
      { src: '/assets/projects/bookmytix-discovery.webp', alt: 'BookMyTix homepage with a featured movie, search and navigation', caption: 'Movie discovery', smallSrc: '/assets/projects/bookmytix-discovery-720.webp' },
      { src: '/assets/projects/bookmytix-details.webp', alt: 'BookMyTix movie details with format information and a booking action', caption: 'Movie details' },
      { src: '/assets/projects/bookmytix-showtimes.webp', alt: 'BookMyTix cinema showtimes with date and screen-format filters', caption: 'Cinema and show selection' },
    ],
    overview: 'A portfolio-grade movie and event ticket booking application. The repository documents a React and TypeScript frontend with an Express backend, PostgreSQL persistence, JWT authentication, request validation, and integration tests.',
    architecture: ['React + TypeScript client', 'Express REST API', 'PostgreSQL + Drizzle ORM', 'JWT + bcrypt authentication'],
    engineering: ['Zod request validation', 'Rate limits on authentication routes', 'Vitest and Supertest integration tests', 'GitHub Actions CI workflow'],
    problem: 'Connect movie and theatre discovery to a booking workflow that records seat selections and ties reservations to authenticated accounts.',
    scope: 'Portfolio project covering the React booking experience, the Express API, and PostgreSQL persistence.',
    flow: ['The React client sends discovery and booking requests.', 'Express validates requests and handles booking operations.', 'Drizzle maps booking and user records to PostgreSQL.', 'JWTs identify sessions. Passwords are hashed with bcrypt.'],
    validation: 'The repository documents Vitest and Supertest integration tests and a GitHub Actions workflow. The public deployment was reachable when the discovery and movie detail screens were captured.',
    takeaway: 'The booking API and its validation rules define what the interface can safely treat as a completed reservation.',
    visualization: 'booking'
  },
  {
    id: 'fulfillment',
    title: 'OrderFlow — E-Commerce Orchestrator',
    category: 'Backend Engineering · Workflow Automation',
    description: 'A multi-agent fulfillment workflow that validates orders, reserves stock, and screens for fraud before pricing and dispatch. Flagged orders go to review and release their stock reservation.',
    technologies: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'React', 'TypeScript'],
    highlights: ['Sequential agent workflow', 'Fraud escalation and stock rollback', 'Typed shared order state', 'PostgreSQL / SQLite support'],
    github: 'https://github.com/ayushdwivedi230/-E-COMMERCE-ORDER-FULFILLMENT-ORCHESTRATOR',
    overview: 'A group project documented as a multi-agent order fulfillment system using Microsoft Agent Framework. The repository describes a staged workflow and a dedicated fraud escalation path. Notifications are drafted in preview mode rather than sent automatically.',
    architecture: ['Order validation', 'Inventory reservation', 'Fraud assessment → hold or continue', 'Pricing → dispatch'],
    engineering: ['Atomic reservation and release tools', 'SQLAlchemy with PostgreSQL / SQLite', 'FastAPI backend and React dashboard', 'Decimal based price calculations'],
    problem: 'Coordinate five order-processing responsibilities while keeping inventory and downstream actions consistent when a fraud check diverts an order.',
    scope: 'Group project. The repository describes the shared implementation and does not break down individual ownership.',
    flow: ['Validation checks the incoming order before stock is reserved.', 'Inventory tools reserve stock and support releasing it on rollback.', 'The fraud stage can route a flagged order to a hold and release stock.', 'Orders that continue are priced with decimal arithmetic and handed to dispatch.'],
    validation: 'The documented backend supports PostgreSQL and SQLite. Notification drafts run in preview mode. No public deployment is listed.',
    takeaway: 'Explicit workflow state and a defined rollback path make failed stages easier to reason about.',
    visualization: 'orchestration'
  },
  {
    id: 'talko-chat',
    title: 'Talko Chat',
    category: 'Real-Time Full-Stack Development',
    description: 'A real-time messaging app with authenticated sessions and online presence. WebSockets deliver live updates, while PostgreSQL stores conversation history across sessions.',
    technologies: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Drizzle ORM', 'WebSockets'],
    highlights: ['JWT sign-up and login', 'WebSocket message delivery', 'Online presence indicators', 'Persistent message history'],
    github: 'https://github.com/ayushdwivedi230/TALKOCHATAPP1',
    demo: 'https://talkochatapp1.onrender.com/',
    screenshots: [
      { src: '/assets/projects/talko-1440.webp', alt: 'Talko username and password sign-in on desktop', caption: 'Desktop sign-in', smallSrc: '/assets/projects/talko-720.webp' },
      { src: '/assets/projects/talko-390.webp', alt: 'Talko sign-in form on a narrow mobile display', caption: 'Mobile sign-in', width: 390, height: 844 },
    ],
    overview: 'Talko is documented as a React, Express, PostgreSQL, and WebSocket chat app. The repository describes JWT sessions, online status, persisted messages, and a responsive interface.',
    architecture: ['React + TypeScript client', 'Express API + WebSocket server', 'PostgreSQL + Drizzle ORM', 'Users and messages tables'],
    engineering: ['JWT authentication with bcrypt password hashing', 'WebSocket event delivery and presence', 'REST endpoints for authentication and message history', 'Responsive chat layouts'],
    problem: 'Deliver messages in real time while preserving readable conversation history across sessions.',
    scope: 'Portfolio project spanning authentication, message delivery, online presence and stored conversation history.',
    flow: ['The React client loads conversation history and opens a live connection.', 'Express serves REST endpoints and the WebSocket server delivers live events.', 'Drizzle connects API operations to PostgreSQL.', 'User and message records preserve identities and message history.'],
    validation: 'The Render deployment served the sign-in page on desktop and mobile. Authenticated messaging and automated test coverage remain unverified.',
    takeaway: 'Persistent history and live delivery solve separate problems and need to agree when a client reconnects.',
    visualization: 'chat'
  }
];
