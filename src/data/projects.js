/**
 * Editable Featured Projects Data
 * Featured projects are displayed in the portfolio and in presentation mode:
 *   01 Genzo Arena and 02 FreshFind — screenshots supplied by Syntelium Technologies.
 *   03–06 — names, descriptions, features, screenshots and live links taken from the official
 *   website (https://synteliumtechnologies.com/projects) and its source code.
 * Project media is stored locally in /public/assets/projects/ for offline exhibition mode.
 * Never invent unverified client metrics, technologies or fake screenshots.
 */

export const projectCategories = [
  { id: 'all', en: 'All Projects' },
  { id: 'websites', en: 'Websites' },
  { id: 'web-apps', en: 'Web Applications' },
  { id: 'software', en: 'Software Solutions' },
  { id: 'ecommerce', en: 'E-Commerce' },
  { id: 'ai', en: 'Artificial Intelligence' },
  { id: 'pos', en: 'POS Systems' },
];

export const projectsData = [
  {
    id: '01',
    slug: 'genzo-arena',
    title: { en: 'Genzo Arena' },
    categoryLabel: { en: 'RFID POS Software' },
    filterCategories: ['pos', 'software', 'web-apps'],
    status: { code: 'private', en: 'Private Project' },
    shortDescription: {
      en: 'An offline-first arcade point-of-sale system for RFID card payments, wallet top-ups, and cashless ride activation.',
    },
    overview: {
      en: 'Counter staff can register customers, issue RFID cards, top up wallets, and print receipts. Customers tap their cards at rides, and the system deducts the ride price from the wallet before starting the machine. Core operations run on the venue’s local network, with optional sync when internet access returns.',
    },
    features: {
      en: [
        'RFID card payments and ride activation',
        'Customer registration and wallet top-ups',
        'Duplicate-charge prevention',
        'Offline operation with optional online sync',
        'RFID card subscriptions and expiry reminders',
        'Counter receipt printing',
      ],
    },
    techStack: ['ASP.NET Core MVC', 'SQL Server', 'EF Core', 'SignalR', 'Bootstrap', 'ESP32'],
    screenshots: [
      {
        src: '/assets/projects/genzo-arena-dashboard.png',
        caption: { en: 'Genzo Arena POS dashboard overview' },
        contain: true,
      },
    ],
  },
  {
    id: '02',
    slug: 'freshfind',
    title: { en: 'FreshFind' },
    categoryLabel: { en: 'Web Application' },
    filterCategories: ['web-apps', 'ai'],
    status: { code: 'demo', en: 'Demo Project' },
    shortDescription: {
      en: 'A modern discovery web application demonstration combining multi-criteria market filtering, personalized product recommendations, bookmarking, and an integrated assistant chatbot.',
    },
    overview: {
      en: 'FreshFind demonstrates Syntelium Technologies’ web application and conversational UI architecture—pairing structured discovery workflows with an embedded chatbot assistant and user dashboard.',
    },
    businessProblem: {
      en: 'Users navigating large product or vendor marketplaces often struggle with cluttered filters and lack guided assistance to quickly pinpoint relevant options.',
    },
    proposedSolution: {
      en: 'Engineered a demonstration web application unifying fast search and filtering, curated recommendations, bookmark persistence, and an interactive chatbot interface inside a clean dashboard.',
    },
    objectives: {
      en: [
        'Simplify market discovery with clean multi-filter controls',
        'Guide user selection through recommendation logic and chat UI',
        'Allow instant bookmarking of saved items in a personal dashboard',
        'Demonstrate scalable SaaS/web application interface patterns',
      ],
    },
    features: {
      en: [
        'Market discovery',
        'Search and filtering',
        'Product recommendations',
        'Chatbot interface',
        'Bookmarking functionality',
        'User-friendly dashboard',
      ],
    },
    techStack: ['React.js', 'JavaScript', 'Node.js', 'MongoDB', 'Tailwind CSS', 'AI Integrations'],
    demoUrl: '',
    screenshots: [
      {
        src: '/assets/projects/freshfind.webp',
        caption: { en: 'FreshFind — Home Page & Market Discovery' },
      },
    ],
  },
  {
    id: '03',
    slug: 'horizon-leisure-group',
    title: { en: 'Horizon Leisure Group' },
    categoryLabel: { en: 'Web Development' },
    filterCategories: ['websites'],
    status: { code: 'live', en: 'Live' },
    shortDescription: {
      en: 'Premium recreational and leisure experiences built around quality, innovation, and professional service.',
    },
    overview: {
      en: 'Horizon Leisure Group aims to create outstanding recreational and leisure experiences for people. It believes in delivering memorable experiences through quality, innovation, and professionalism.',
    },
    features: {
      en: [
        'Recreational experience focus',
        'Quality & innovation first',
        'Professional service standards',
      ],
    },
    techStack: [],
    demoUrl: 'https://www.horizonleisuregroup.com/',
    screenshots: [
      {
        src: '/assets/projects/horizon-leisure-group.jpg',
        caption: { en: 'Horizon Leisure Group — Website' },
      },
    ],
  },
  {
    id: '04',
    slug: 'talentbridge-job-portal',
    title: { en: 'Job Portal System (TalentBridge)' },
    categoryLabel: { en: 'Software Development' },
    filterCategories: ['web-apps', 'software'],
    status: { code: 'demo', en: 'Demo Project' },
    shortDescription: {
      en: 'A dual-sided MERN job marketplace where employers hire and candidates apply and track their applications.',
    },
    overview: {
      en: 'A dual-sided job marketplace built with the MERN stack. Employers can post jobs, manage applicants, and shortlist candidates. Job seekers can create profiles, upload resumes, apply to jobs, and track application status. Includes advanced search with location, salary range, and skill filters. JWT-based auth with role separation for employer and candidate.',
    },
    features: {
      en: [
        'Employer & candidate roles',
        'Advanced search filters',
        'JWT authentication',
      ],
    },
    techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT Authentication'],
    demoUrl: 'https://job-portal-gamma-khaki.vercel.app/',
    screenshots: [
      {
        src: '/assets/projects/talentbridge-job-portal.jpg',
        caption: { en: 'Job Portal System (TalentBridge)' },
      },
    ],
  },
  {
    id: '05',
    slug: 'shopco',
    title: { en: 'ShopCo' },
    categoryLabel: { en: 'Web Development' },
    filterCategories: ['ecommerce', 'websites'],
    status: { code: 'demo', en: 'Demo Project' },
    shortDescription: {
      en: 'A responsive e-commerce frontend with a modern shopping experience and reusable UI components.',
    },
    overview: {
      en: 'A responsive e-commerce frontend featuring a modern shopping experience and reusable UI components.',
    },
    features: {
      en: [
        'Responsive storefront',
        'Reusable UI components',
        'Modern shopping experience',
      ],
    },
    techStack: [],
    demoUrl: 'https://shopco-delta-five.vercel.app/',
    screenshots: [
      {
        src: '/assets/projects/shopco.jpg',
        caption: { en: 'ShopCo — E-Commerce Storefront' },
      },
    ],
  },
  {
    id: '06',
    slug: 'thrift-fashion-store',
    title: { en: 'Thrift Fashion Store' },
    categoryLabel: { en: 'Web Development' },
    filterCategories: ['ecommerce', 'websites'],
    status: { code: 'demo', en: 'Demo Project' },
    shortDescription: {
      en: 'A modern, responsive React e-commerce website delivering a seamless fashion shopping experience.',
    },
    overview: {
      en: 'Thrift Fashion Store — A modern, responsive e-commerce website built with React, delivering a seamless and engaging fashion shopping experience.',
    },
    features: {
      en: [
        'React-powered storefront',
        'Fully responsive layout',
        'Seamless shopping flow',
      ],
    },
    techStack: ['React.js'],
    demoUrl: 'https://thrift-feshion-store.netlify.app/',
    screenshots: [
      {
        src: '/assets/projects/thrift-fashion-store.jpg',
        caption: { en: 'Thrift Fashion Store — E-Commerce Website' },
      },
    ],
  },
];
