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
    demoLabel: 'Deployment link · availability unverified',
    overview: 'A portfolio-grade movie and event ticket booking application. The repository documents a React and TypeScript frontend with an Express backend, PostgreSQL persistence, JWT authentication, request validation, and integration tests.',
    architecture: ['React + TypeScript client', 'Express REST API', 'PostgreSQL + Drizzle ORM', 'JWT + bcrypt authentication'],
    engineering: ['Zod request validation', 'Rate limits on authentication routes', 'Vitest and Supertest integration tests', 'GitHub Actions CI workflow'],
    visualization: 'booking'
  },
  {
    id: 'fulfillment',
    title: 'E-Commerce Order Fulfillment Orchestrator',
    category: 'Backend Engineering · Workflow Automation',
    description: 'A multi-agent order processing workflow that validates orders, reserves inventory, assesses fraud, calculates pricing, and coordinates dispatch.',
    technologies: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'React', 'TypeScript'],
    highlights: ['Sequential agent workflow', 'Fraud escalation and stock rollback', 'Typed shared order state', 'PostgreSQL / SQLite support'],
    github: 'https://github.com/ayushdwivedi230/-E-COMMERCE-ORDER-FULFILLMENT-ORCHESTRATOR',
    overview: 'A group project documented as a multi-agent order fulfillment system using Microsoft Agent Framework. The repository describes a staged workflow and a dedicated fraud escalation path. Notifications are drafted in preview mode rather than sent automatically.',
    architecture: ['Order validation', 'Inventory reservation', 'Fraud assessment → hold or continue', 'Pricing → dispatch'],
    engineering: ['Atomic reservation and release tools', 'SQLAlchemy with PostgreSQL / SQLite', 'FastAPI backend and React dashboard', 'Decimal based price calculations'],
    visualization: 'orchestration'
  },
  {
    id: 'talko-chat',
    title: 'Talko Chat',
    category: 'Real-Time Full-Stack Development',
    description: 'A real-time messaging app with authenticated sessions, WebSocket delivery, online presence, and persistent message history.',
    technologies: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Drizzle ORM', 'WebSockets'],
    highlights: ['JWT sign-up and login', 'WebSocket message delivery', 'Online presence indicators', 'Persistent message history'],
    github: 'https://github.com/ayushdwivedi230/TALKOCHATAPP1',
    demo: 'https://talkochatapp-1.vercel.app/',
    demoLabel: 'Repository linked deployment · availability unverified',
    overview: 'Talko is documented as a React, Express, PostgreSQL, and WebSocket chat app. The repository describes JWT sessions, online status, persisted messages, and a responsive interface.',
    architecture: ['React + TypeScript client', 'Express API + WebSocket server', 'PostgreSQL + Drizzle ORM', 'Users and messages tables'],
    engineering: ['JWT authentication with bcrypt password hashing', 'WebSocket event delivery and presence', 'REST endpoints for authentication and message history', 'Responsive chat layouts'],
    visualization: 'chat'
  },
  {
    id: 'delhi-metro',
    title: 'Delhi Metro Route Optimization',
    category: 'Data Structures & Algorithms',
    description: 'A graph based metro route planning project. Repository attribution and implementation details are awaiting confirmation.',
    technologies: ['C++', 'Graphs', 'Shortest Paths'],
    highlights: ['Metro network graph model', 'Shortest path problem', 'Algorithm focused implementation', 'Source repository not yet verified'],
    overview: 'The requested portfolio project could not be matched to a repository under the supplied GitHub profile during this pass. This case study keeps the project visible without attributing unverified implementation details.',
    architecture: ['Station nodes', 'Weighted connections', 'Route search', 'Path reconstruction'],
    engineering: ['C++ implementation requested', 'Algorithm details require source confirmation', 'No fare or BFS/DFS claims included', 'Repository link will be added once identified'],
    visualization: 'metro'
  }
];
