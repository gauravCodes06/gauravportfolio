import type { ProjectData } from '../types/portfolio';

/**
 * Editable portfolio projects.
 * Optional fields (githubUrl, liveDemoUrl) should only be populated with verified links.
 */
export const projects: ProjectData[] = [
  {
    slug: 'notevault',
    number: '01',
    title: 'NoteVault',
    category: 'Artificial Intelligence / Education Technology',
    shortDescription:
      'An intelligent handwritten-notes study assistant designed to process handwritten PDF notes and help students understand study material through AI-powered question answering.',
    status: 'Prototype',
    statusNote: 'Hackathon project; confirm individual module completion before publishing claims.',
    technologies: [
      'RAG',
      'Python',
      'LangChain',
      'FAISS',
      'Sentence Transformers',
      'React',
    ],
    overview:
      'NoteVault is an EdTech study assistant built around a practical student challenge: turning dense, handwritten PDF notes into a searchable, interactive learning resource using Retrieval-Augmented Generation (RAG).',
    problemStatement:
      'Students frequently accumulate lengthy handwritten notes exported as PDFs. Reviewing specific concepts before exams is slow, and general-purpose AI chatbots often give generic answers unrelated to the student’s actual syllabus or class notes.',
    proposedSolution:
      'By indexing processed document content into a vector store and pairing semantic retrieval with AI question answering, the assistant aims to ground explanations in the uploaded notes—supporting focused revision through summaries, quizzes, and flashcards.',
    features: [
      'Handwritten PDF upload workflow',
      'Document processing & chunking pipeline',
      'AI-powered question answering over uploaded notes',
      'Source-based answer grounding',
      'Quiz generation concepts for active recall',
      'Flashcard generation for quick revision',
      'Offline access design consideration',
    ],
    architectureLayers: [
      {
        label: 'Client Interface',
        items: ['React Frontend', 'PDF Upload UI', 'Q&A / Study Views'],
      },
      {
        label: 'Processing & Retrieval',
        items: ['Python Backend', 'LangChain Orchestration', 'Sentence Transformers'],
      },
      {
        label: 'Vector Storage & LLM',
        items: ['FAISS Vector Index', 'Context Retrieval', 'Grounded Answer Generation'],
      },
    ],
    developmentProcess: [
      'Framed the student revision workflow and pain points around handwritten PDFs.',
      'Designed the RAG pipeline architecture connecting document ingestion to vector search.',
      'Prototyped the React-based user interface for uploading documents and querying notes.',
      'Documented planned extensions for quizzes, flashcards, and offline study support.',
    ],
    myContribution:
      'Editable: Add your specific role (e.g., architecture, RAG pipeline, frontend UI, or presentation lead) in src/data/projects.ts.',
    challengesAndLearning: [
      'Handling inconsistent handwriting quality when extracting clean text from PDFs.',
      'Balancing chunk size and retrieval accuracy so answers remain grounded in source notes.',
      'Structuring a clear, responsive UI for students navigating long study sessions.',
    ],
    featured: true,
    accentLabel: 'EdTech · RAG Pipeline',
  },
  {
    slug: 'ai-attention-tracking',
    number: '02',
    title: 'AI Attention Tracking',
    category: 'AI / Machine Learning',
    shortDescription:
      'An AI-powered student engagement monitoring solution designed to analyze student attention patterns and provide meaningful engagement insights.',
    status: 'Prototype',
    statusNote: 'Specific ML model architecture and accuracy metrics are intentionally omitted until verified.',
    technologies: ['Python', 'Artificial Intelligence', 'Machine Learning', 'Data Visualization'],
    overview:
      'AI Attention Tracking explores how intelligent analysis can help educators and learners understand engagement trends during study or classroom sessions without relying on intrusive manual observation.',
    problemStatement:
      'In modern digital and hybrid classrooms, it is difficult to gauge sustained student engagement and identify when learners begin losing focus—causing missed concepts and reduced retention.',
    proposedSolution:
      'A focused monitoring concept that analyzes attention patterns over time, surfacing structured engagement insights and constructive, student-focused feedback.',
    features: [
      'Real-time engagement monitoring workflow',
      'Attention pattern analysis over session intervals',
      'AI-based engagement insights dashboard',
      'Student-focused feedback recommendations',
    ],
    architectureLayers: [
      {
        label: 'Signal Input',
        items: ['Session Input Stream', 'Preprocessing Layer'],
      },
      {
        label: 'Analysis Engine',
        items: ['Engagement Pattern Analysis', 'Time-Window Aggregation'],
      },
      {
        label: 'Insights Layer',
        items: ['Engagement Summary', 'Student-Focused Feedback UI'],
      },
    ],
    developmentProcess: [
      'Defined core engagement indicators and ethical privacy considerations for students.',
      'Designed the end-to-end monitoring and insight presentation workflow for hackathon evaluation.',
      'Built demonstration views showing how attention trends translate into actionable feedback.',
    ],
    myContribution:
      'Editable: Add your exact technical responsibilities and team role in src/data/projects.ts.',
    challengesAndLearning: [
      'Designing engagement analytics that remain supportive and privacy-conscious rather than punitive.',
      'Avoiding overclaiming model accuracy without standardized evaluation datasets.',
      'Communicating time-series engagement patterns clearly under hackathon time constraints.',
    ],
    featured: true,
    accentLabel: 'AI / ML · Engagement',
  },
  {
    slug: 'fingenius',
    number: '03',
    title: 'FinGenius',
    category: 'FinTech / Full-Stack Development',
    shortDescription:
      'A personal finance management platform designed to help users monitor income, expenses, savings, and overall financial health.',
    status: 'In Development',
    statusNote: 'Update status and live links once repository details are finalized.',
    technologies: ['React.js', 'Tailwind CSS', 'Data Visualization', 'CSV Processing'],
    overview:
      'FinGenius is a full-stack personal finance workspace aimed at giving individuals a clear, structured view of where their money goes, how their savings trend, and practical signals about their financial health.',
    problemStatement:
      'Many people track expenses across disconnected spreadsheets or bank statements, making it hard to categorize spending, notice recurring leaks, or evaluate financial habits at a glance.',
    proposedSolution:
      'A clean dark-mode finance dashboard combining transaction management, automated categorization, visual reports, CSV import/export, and a structured financial health score.',
    features: [
      'Unified personal finance dashboard',
      'Income & expense transaction management',
      'Structured expense categorization',
      'Financial health scoring overview',
      'Interactive reports and spending charts',
      'CSV import and export support',
      'Thoughtful dark mode interface',
    ],
    architectureLayers: [
      {
        label: 'Presentation Layer',
        items: ['React Dashboard UI', 'Dark Mode Design System', 'Charts & Reports'],
      },
      {
        label: 'State & Logic',
        items: ['Transaction Management', 'Expense Categorization', 'Health Score Logic'],
      },
      {
        label: 'Data Exchange',
        items: ['CSV Parser & Exporter', 'Structured Data Storage'],
      },
    ],
    developmentProcess: [
      'Mapped everyday personal finance workflows from raw transaction capture to monthly review.',
      'Designed clean, scannable card layouts optimized for dark-mode readability.',
      'Structured CSV import/export flows to keep user data portable and transparent.',
    ],
    myContribution:
      'Editable: Document your specific frontend, backend, or visualization contributions in src/data/projects.ts.',
    challengesAndLearning: [
      'Organizing dense financial information without overwhelming the user interface.',
      'Validating imported CSV formats safely to prevent malformed transaction entries.',
      'Designing intuitive visualizations that clarify income versus expense trends.',
    ],
    screenshots: [
      { src: '/images/projects/fingenius/01-login.jpg', caption: 'FinGenius — Login & Register Screen' },
      { src: '/images/projects/fingenius/02-dashboard.jpg', caption: 'Dashboard — Monthly Overview & Financial Health Score' },
      { src: '/images/projects/fingenius/03-transactions.png', caption: 'Transactions — Income & Expense Management' },
      { src: '/images/projects/fingenius/04-goals-bills.png', caption: 'Savings Goals & Upcoming Bill Reminders' },
      { src: '/images/projects/fingenius/05-smart-alerts.png', caption: 'Smart Alerts & Expense Prediction' },
      { src: '/images/projects/fingenius/06-ai-insights.png', caption: 'AI Insights — Savings Ratio & Financial Report' },
      { src: '/images/projects/fingenius/07-csv-import.png', caption: 'CSV Bank Statement Import' },
      { src: '/images/projects/fingenius/08-achievements.jpg', caption: 'Achievements, Rewards & Monthly Challenges' },
    ],
    featured: true,
    accentLabel: 'FinTech · Analytics',
  },
  {
    slug: 'placewell',
    number: '04',
    title: 'PlaceWell',
    category: 'Android / Application Development',
    shortDescription:
      'An Android-based household services platform connecting customers, service providers, and administrators with real-time coordination.',
    status: 'Prototype',
    statusNote: 'Reported stack: Java, Firebase, and Google Maps API.',
    technologies: ['Java', 'Android Studio', 'Firebase', 'Google Maps API'],
    overview:
      'PlaceWell addresses the fragmentation of local household services by unifying customers, service providers, and platform administrators inside a single role-based Android application.',
    problemStatement:
      'Finding reliable household service professionals often involves unverified contacts, unclear pricing, and poor visibility into order status or arrival times.',
    proposedSolution:
      'A multi-role Android platform supporting transparent price negotiation, real-time messaging, Google Maps location awareness, and end-to-end order tracking.',
    features: [
      'Role-based dashboards (Customer, Provider, Admin)',
      'Customer and service provider management',
      'Real-time in-app chat',
      'Order lifecycle management',
      'Price negotiation workflow',
      'Google Maps API integration',
      'Live order tracking',
    ],
    architectureLayers: [
      {
        label: 'Android Client (Java)',
        items: ['Customer App View', 'Provider App View', 'Admin Controls'],
      },
      {
        label: 'Cloud Services',
        items: ['Firebase Authentication', 'Realtime Chat & Data Sync', 'Order State Storage'],
      },
      {
        label: 'Location Services',
        items: ['Google Maps API', 'Service Discovery', 'Order Tracking'],
      },
    ],
    developmentProcess: [
      'Modeled separate user journeys and permissions for customers, providers, and admins.',
      'Integrated Firebase services to synchronize orders and chat messages.',
      'Connected Google Maps API to assist with location discovery and order tracking.',
    ],
    myContribution:
      'Editable: Add your specific Android module, Firebase schema, or UI contributions in src/data/projects.ts.',
    challengesAndLearning: [
      'Managing distinct navigation flows across three user roles cleanly in Android.',
      'Designing consistent real-time state updates for orders and price negotiations.',
      'Handling location permissions and map lifecycle events gracefully.',
    ],
    featured: true,
    accentLabel: 'Android · Services',
  },
  {
    slug: 'farm2value',
    number: '05',
    title: 'Farm2Value',
    category: 'Agritech / AI',
    shortDescription:
      'An AI-powered agricultural platform designed to help farmers reduce machinery costs, make smarter crop-selling decisions, and connect directly with customers.',
    status: 'Concept',
    statusNote:
      'Displayed as a concept/architecture platform until individual modules are verified as deployed.',
    technologies: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Firebase',
      'Zustand',
      'Recharts',
      'AI Integration',
    ],
    overview:
      'Farm2Value brings four interconnected modules together to empower farmers economically: machinery sharing, value-added crop profit analysis, direct-to-consumer sales, and a unified farmer dashboard.',
    problemStatement:
      'Small and medium-scale farmers often face high machinery ownership costs, sell raw crops at lower margins without evaluating value-added processing, and lose revenue to multiple intermediaries.',
    proposedSolution:
      'A single Agritech platform that combines shared equipment rentals (AgroShare), AI-assisted profit comparison (Crop Profit Advisor), a direct marketplace, and an operational dashboard.',
    features: [
      'Machinery discovery & rental booking workflow',
      'Raw crop vs. value-added processing comparison',
      'Estimated revenue, expense, and profit breakdown',
      'Direct-to-customer agricultural product listings',
      'Unified Smart Farmer Dashboard with bookings & analytics',
    ],
    modules: [
      {
        name: '1. AgroShare',
        description: 'Peer-to-peer agricultural machinery discovery and rental coordination.',
        highlights: [
          'Agricultural machinery discovery',
          'Equipment rental & scheduling',
          'Booking management',
          'Equipment-owner earning opportunities',
        ],
      },
      {
        name: '2. AI Crop Profit Advisor',
        description: 'Decision support comparing raw crop sales against processed value-added goods.',
        highlights: [
          'Raw crop selling analysis',
          'Value-added processing comparison',
          'Estimated revenue projection',
          'Processing expense & potential profit breakdown',
        ],
      },
      {
        name: '3. Direct Farm Marketplace',
        description: 'Digital storefront connecting farmers directly with potential buyers.',
        highlights: [
          'Fresh agricultural produce listings',
          'Processed agricultural products',
          'Structured product management',
          'Customer discovery experience',
        ],
      },
      {
        name: '4. Smart Farmer Dashboard',
        description: 'Central workspace summarizing bookings, listings, and market insights.',
        highlights: [
          'Equipment booking overview',
          'Product listing management',
          'Crop-profit analysis snapshots',
          'Market information access',
        ],
      },
    ],
    architectureLayers: [
      {
        label: 'Frontend Platform',
        items: ['React.js + Vite', 'Tailwind CSS', 'Zustand State', 'Recharts Analytics'],
      },
      {
        label: 'Application Modules',
        items: ['AgroShare', 'Profit Advisor', 'Direct Marketplace', 'Farmer Dashboard'],
      },
      {
        label: 'Cloud & Intelligence',
        items: ['Firebase Data/Auth', 'AI Advisory Integration'],
      },
    ],
    developmentProcess: [
      'Researched agricultural value-chain bottlenecks across machinery access and crop pricing.',
      'Decomposed the platform into four modular workflows to keep development maintainable.',
      'Selected a fast React + Vite + Zustand stack paired with Firebase and Recharts.',
    ],
    myContribution:
      'Editable: Update with your exact implementation milestones and live module status in src/data/projects.ts.',
    challengesAndLearning: [
      'Designing intuitive multilingual-ready interfaces for non-technical rural users.',
      'Keeping state synchronized cleanly across bookings, listings, and profit analysis views.',
      'Separating conceptual AI estimation outputs from verified market pricing.',
    ],
    screenshots: [
      { src: '/images/projects/farm2value/03-hero-landing.jpg', caption: 'Farm2Value Hero — Share Equipment & Grow Profits' },
      { src: '/images/projects/farm2value/01-three-pillars.png', caption: 'Core Solution Architecture — Three Pillars' },
      { src: '/images/projects/farm2value/04-equipment-rental.jpg', caption: 'AgroShare — Equipment Rental Discovery' },
      { src: '/images/projects/farm2value/08-list-machinery.png', caption: 'List Your Machinery Owner Modal' },
      { src: '/images/projects/farm2value/02-crop-profit-advisor.jpg', caption: 'AI Crop Profit Advisor — Raw vs. Processed' },
      { src: '/images/projects/farm2value/09-profit-optimizer-banner.jpg', caption: 'Live Profit Comparison Demonstration' },
      { src: '/images/projects/farm2value/05-agromarket.jpg', caption: 'Direct Farm-to-Consumer AgroMarket' },
      { src: '/images/projects/farm2value/06-farmer-dashboard.png', caption: 'Farmer Economic Dashboard & Mandi Trends' },
      { src: '/images/projects/farm2value/07-my-bookings.png', caption: 'My Machinery Bookings Management' },
    ],
    featured: true,
    accentLabel: 'Agritech · 4 Modules',
  },
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projects.find((project) => project.slug === slug);
}
