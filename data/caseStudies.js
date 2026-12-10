// Every statement here comes from the Engineering résumé, the Technical Product Owner
// résumé, or the original portfolio text. The current employer is anonymized on purpose:
// no company name, link, vendor names or internal implementation details.

export const pillars = [
  { id: "fullstack", label: "Full Stack" },
  { id: "lead", label: "Staff / Lead Frontend" },
  { id: "mobile", label: "Web & Mobile" },
  { id: "architecture", label: "Architecture & Leadership" },
  { id: "product", label: "Product & Freelance" },
];

export const caseStudies = [
  {
    id: "commerce",
    name: "E-commerce Marketplace Platform",
    client: "Current employer · confidential",
    role: "Senior Full Stack Engineer",
    period: "Apr 2026 — Present",
    pillars: ["fullstack", "architecture"],
    confidential: true,
    context:
      "A live e-commerce marketplace with a customer storefront, a seller dashboard and a middleware API between the frontends and the commerce, search and caching services behind them.",
    responsibilities: [
      "Own end-to-end delivery across three codebases: the customer storefront, the seller marketplace dashboard and the Node.js/Express middleware API.",
      "Analyze each requirement across frontend and middleware before writing code, to decide which layer owns the change and what the API contract is.",
      "Validate every change end to end against real staging services before release, across parallel release branches.",
    ],
    architecture: ["Storefront · Next.js SSR", "Seller dashboard · Next.js / React 19", "Middleware API · Node.js / Express", "Commerce, search & cache services"],
    decisions: [
      "Apply product rules such as stock and city-based visibility in the API layer, so every page that consumes the endpoint gets the same answer.",
      "Generate structured data (JSON-LD) on the server so search engines see it without running client code.",
      "Keep API test collections in sync with every endpoint change, as part of the same delivery.",
    ],
    delivered: [
      "Product recommendations with analytics across product, cart, home and listing pages",
      "SEO improvements: server rendering fixes and Product, Review and ItemList structured data",
      "Checkout and post-purchase features, including buy-now-pay-later fixes and shipment tracking",
      "API filtering for product stock and city-based visibility",
      "Product-creation validation in the seller dashboard",
    ],
    tech: ["Next.js", "React 19", "TypeScript", "Node.js", "Express", "REST APIs", "SSR", "JSON-LD", "Jest"],
    links: [],
  },
  {
    id: "studyinsaudi",
    name: "Study in Saudi",
    client: "Tatweer Educational Technologies (TETCO) · 6-month contract",
    role: "Staff / Lead Frontend Engineer (Web & Mobile)",
    period: "Nov 2025 — Apr 2026",
    pillars: ["lead", "mobile", "architecture"],
    context:
      "A national education platform for international applicants who want to study in Saudi Arabia, used across web and mobile.",
    responsibilities: [
      "Led a team of four frontend engineers across the web and mobile applications.",
      "Ran sprint planning, technical planning, architecture reviews and code reviews, and mentored the team.",
      "Owned the frontend architecture and technical direction.",
    ],
    architecture: ["Web application", "Mobile application", "Reusable modules & UI patterns", "Localization & accessibility"],
    decisions: [
      "Build reusable modules and UI patterns so complex applicant workflows stay consistent and new screens ship faster.",
      "Use semantic HTML, structured data, metadata and efficient state management to improve rendering, Core Web Vitals and technical SEO.",
      "Make technical decisions with scalability, code quality and long-term maintainability in mind.",
    ],
    delivered: [
      "Registration",
      "Applicant profile completion",
      "Document upload",
      "Application submission and tracking",
      "Multilingual, accessible journeys",
    ],
    tech: ["React", "Next.js", "TypeScript", "i18n / RTL", "Core Web Vitals", "Technical SEO"],
    links: [],
  },
  {
    id: "eaglevision",
    name: "Eagle Vision",
    client: "AI-powered video intelligence & monitoring · concurrent role",
    role: "Senior Technical Product Owner & Engineering Lead",
    period: "Sep 2025 — Present",
    pillars: ["product", "architecture"],
    context:
      "An AI-powered video intelligence and monitoring platform, deployed and running in production.",
    responsibilities: [
      "Combine product ownership with engineering leadership: turn business and operational needs into product workflows, feature scope, implementation priorities and delivery plans.",
      "Lead cross-functional execution across AI/Computer Vision, backend, frontend and DevOps.",
      "Coordinate technical decisions, dependencies and integration readiness through production deployment.",
    ],
    architecture: ["Cameras / NVR", "AI / Computer Vision detection", "Real-time events · Kafka & WebSockets", "Dashboards & notifications"],
    decisions: [
      "Align frontend and backend interfaces, authentication and real-time data flows across teams.",
      "Work with the team on architecture and release readiness for a production platform.",
    ],
    delivered: [
      "Camera and NVR integrations",
      "Real-time detection events",
      "Monitoring dashboards",
      "Analytics and reporting",
      "Notification workflows",
    ],
    tech: ["Next.js", "React", "TypeScript", "Node.js", "WebSockets", "Kafka", "PostgreSQL", "Docker", "Kong", "JWT"],
    links: [],
  },
  {
    id: "mazeed",
    name: "Mazeed",
    client: "SME finance & billing SaaS · Dubai, UAE · contract",
    role: "Lead Frontend Engineer",
    period: "Aug 2025 — Nov 2025",
    pillars: ["lead", "fullstack"],
    context:
      "A financial SaaS for SMEs that automates accounting, tax compliance and subscription billing, in Arabic and English.",
    responsibilities: [
      "Led frontend architecture and implementation for paid-plan onboarding, checkout, promo codes, invoicing, tax handling and billing management.",
      "Set up CI/CD with clear separation between development, QA and production.",
    ],
    architecture: ["Next.js app · Arabic / English", "Stripe Checkout, Subscriptions & Tax", "Webhooks & Customer Portal", "AWS Amplify: dev → QA → prod"],
    decisions: [
      "Use Stripe's hosted building blocks (Checkout, Customer Portal, Tax, Coupons, Payment Links) for the billing flows.",
      "Build AED and SAR billing logic into localized payment journeys.",
      "Separate environments in AWS Amplify CI/CD, with documentation.",
    ],
    delivered: [
      "Plan selection and paid-plan onboarding",
      "Checkout with promo codes and coupons",
      "Invoicing and tax handling",
      "Billing management through the Customer Portal",
    ],
    tech: ["Next.js 15", "React 19", "TypeScript", "Stripe API", "GraphQL", "AWS Amplify"],
    links: [{ label: "mazeed.cloud", href: "https://mazeed.cloud" }],
  },
  {
    id: "entopia",
    name: "Entopia",
    client: "iiVerse Vision · Germany",
    role: "Staff Frontend Engineer, Micro Frontend Architecture",
    period: "May 2024 — Aug 2025",
    pillars: ["architecture", "lead"],
    context: "A decentralized blockchain platform for quests, partner engagement and wallet-based rewards, built by several teams.",
    responsibilities: [
      "Owned the frontend and Micro Frontend architecture so multiple teams could build and deploy independent modules.",
      "Defined architecture standards and coding guidelines adopted across teams.",
      "Led architecture reviews and technical decision-making sessions; mentored engineers through code reviews and pair programming.",
    ],
    architecture: ["Host application", "Independent micro frontends per team", "Shared libraries & UI components", "Integration layers → services & wallets"],
    decisions: [
      "Define service boundaries, integration contracts and technical roadmaps with architects, backend engineers and Product Managers.",
      "Put shared libraries and reusable components in one place to remove duplication between teams.",
      "Improve performance with lazy loading, dynamic imports, bundle and rendering optimization, and state-management refinements.",
    ],
    delivered: ["Secure wallet onboarding", "Blockchain transaction flows", "Authentication", "Quests and rewards"],
    tech: ["React", "Next.js", "TypeScript", "Micro Frontends", "Redux Toolkit", "React Query", "Tailwind CSS", "Clean Architecture", "DDD"],
    links: [],
  },
  {
    id: "ooredoo",
    name: "Ooredoo Digital Experience",
    client: "iHorizons · client: Ooredoo Qatar",
    role: "Senior Frontend Engineer",
    period: "Jan 2021 — Apr 2024",
    pillars: ["lead", "mobile"],
    context:
      "Customer-facing applications for one of the region's largest telecom providers: shopping, recharge, postpaid plans, loyalty and self-service.",
    responsibilities: [
      "Led frontend development of enterprise customer-facing applications, with an architecture built for continuous feature delivery.",
      "Worked with Product Managers, UX Designers, Backend Engineers and QA to turn complex requirements into customer experiences.",
      "Mentored junior developers through code reviews.",
    ],
    architecture: ["Eshop · Recharge · Shahry", "Nojoom loyalty · SelfCare", "Shared UI components & reusable modules", "REST APIs"],
    decisions: [
      "Migrate critical modules from JavaScript to TypeScript for maintainability and type safety.",
      "Share reusable modules and UI components across multiple applications.",
      "Improve performance through rendering optimization, lazy loading, caching and code splitting.",
    ],
    delivered: [
      "Eshop: product browsing, purchasing and delivery tracking",
      "Recharge: mobile recharge with PWA optimizations",
      "Shahry: postpaid plan management",
      "Nojoom: loyalty points with partners",
      "SelfCare: bills, payments and subscriptions",
    ],
    tech: ["React", "Vue.js", "TypeScript", "Redux Toolkit", "React Query", "Vuex / Pinia", "REST APIs"],
    links: [
      { label: "Recharge", href: "https://www.ooredoo.qa/recharge/home" },
      { label: "Shahry", href: "https://www.ooredoo.qa/web/en/postpaid-plans/shahry/" },
      { label: "Nojoom", href: "https://www.ooredoo.qa/web/en/nojoom/" },
      { label: "SelfCare", href: "https://www.ooredoo.qa/selfcare/#/ePayment/en" },
    ],
  },
  {
    id: "viulive",
    name: "ViuLive",
    client: "Millennium Systems Design · Malaysia",
    role: "Senior Frontend & React Native Engineer",
    period: "Jan 2019 — Jan 2021",
    pillars: ["mobile", "lead"],
    context: "A real-time streaming and social engagement platform for creators and audiences on Android, iOS and the web.",
    responsibilities: [
      "Led web and React Native development across Android, iOS and Web.",
      "Supported App Store and Google Play releases: device testing, certificates, provisioning profiles, signing and production deployment.",
      "Mentored junior React Native developers.",
    ],
    architecture: ["React Native app · Android & iOS", "Web app", "Shared business modules, navigation & networking layers", "Firebase · WebRTC / WebSockets"],
    decisions: [
      "Design the mobile architecture around reusable components, custom hooks, navigation flows and shared business modules.",
      "Build reusable navigation and networking layers.",
      "Improve startup time, list performance, image caching and memory usage using Hermes, Flipper and Sentry.",
    ],
    delivered: [
      "Live streaming and real-time chat (WebRTC / WebSockets)",
      "Firebase: Auth, Firestore, Realtime Database, FCM, Analytics, Crashlytics, Remote Config",
      "Push notifications",
      "Deep and universal linking",
      "Releases on Google Play and the App Store",
    ],
    tech: ["React Native", "React", "Next.js", "TypeScript", "Firebase", "WebRTC", "WebSockets", "Hermes", "Sentry"],
    links: [
      { label: "viulive.com", href: "https://viulive.com" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.millennium.vumemobile&hl=en" },
      { label: "App Store", href: "https://apps.apple.com/tt/app/go-live-stream-studio-viulive/id1493243242" },
    ],
  },
  {
    id: "mobililusso",
    name: "Mobili Lusso",
    client: "Freelance · premium Italian furniture brand",
    role: "Freelance: product scoping & full-stack delivery",
    period: "Freelance",
    pillars: ["product", "fullstack"],
    context: "A luxury furniture showcase and e-commerce site, where consultations and enquiries generate the leads.",
    responsibilities: [
      "Worked with the client to define the site structure, user journeys, and consultation and lead-generation flows.",
      "Delivered a full-stack MERN platform for the brand.",
      "Delivered the current site: an end-to-end redesign that moved a static UX prototype into a production Next.js 15 app.",
    ],
    architecture: ["Discovery with the client", "Site structure & journeys", "Static UX prototype", "Production Next.js 15 app"],
    decisions: [
      "Design the site around consultation and lead generation rather than only browsing.",
      "Build the production app on Next.js 15, React 19, TypeScript and Tailwind CSS v4.",
    ],
    delivered: ["Six routes", "Global search with live suggestions", "Scroll-driven animations", "Collection filters", "A bespoke enquiry flow"],
    tech: ["MongoDB", "Express", "React", "Node.js", "Next.js 15", "TypeScript", "Tailwind v4"],
    links: [{ label: "mobili-lusso.vercel.app", href: "https://mobili-lusso.vercel.app" }],
  },
  {
    id: "saqya",
    name: "Saqya Al-Maa",
    client: "Freelance · non-profit association",
    role: "Freelance: requirements, build & rebuild",
    period: "2022 — 2023",
    pillars: ["product", "fullstack"],
    context: "An Arabic-first, multilingual platform for a charity association: services, news, projects, achievements, partners and donations.",
    responsibilities: [
      "Gathered stakeholder requirements and defined the scope.",
      "Built the first version, then redesigned it based on stakeholder feedback.",
    ],
    architecture: ["Stakeholder requirements", "Multilingual platform (Arabic RTL)", "Donations & impact tracking", "Rebuild: reporting & donor engagement"],
    decisions: [
      "Ship a working first version, then redesign the reporting dashboards and donor-engagement features based on real feedback.",
    ],
    delivered: ["Service listings", "Donation integration", "Impact tracking", "Reporting dashboards", "Donor-engagement features"],
    tech: ["Arabic RTL", "Multilingual", "Dashboards"],
    links: [{ label: "saqya-v0.vercel.app", href: "https://saqya-v0.vercel.app/" }],
  },
];

// Smaller pieces that are real work but don't need a full case study.
export const moreWork = [
  {
    name: "Velvet Chrome",
    kicker: "Independent concept project",
    description:
      "A cinematic luxury-automotive web concept: transparent hero header, scroll-synced teaser tiles and motion design. Unofficial concept, not affiliated with or endorsed by Mercedes-Benz.",
    tags: ["Next.js 16", "React 19", "GSAP", "Lenis"],
    link: "https://mercedes-benz-experience.vercel.app",
  },
  {
    name: "Multi-Branch Charity Hub",
    kicker: "Freelance · Arabic RTL CMS",
    description: "A charity CMS with multi-branch services, news, success stories and impact statistics.",
    tags: ["Arabic RTL", "CMS"],
    link: "https://temp6-web.vercel.app/",
  },
  {
    name: "Fan ID",
    kicker: "Mobile · event access",
    description: "A mobile app for managing fan identification during live events, built for scale.",
    tags: ["Mobile", "Android"],
    link: null,
  },
  {
    name: "Rassedy",
    kicker: "Halan · FinTech agent portal",
    description: "Frontend architecture support, secure API and authentication integration, and mentoring for a FinTech agent portal.",
    tags: ["React", "TypeScript", "Redux"],
    link: null,
  },
];

export const productPractice = {
  summary:
    "About 3.5 years of product responsibility alongside hands-on engineering at Back and Front, Restart Technology, GET Group and client projects, before and alongside the Eagle Vision role.",
  points: [
    "Worked directly with founders and clients to discover needs, clarify edge cases, define MVP scope and map user journeys.",
    "Translated requirements into feasible frontend and backend solutions, API integration plans, acceptance criteria, QA/UAT and iterative releases.",
  ],
};
