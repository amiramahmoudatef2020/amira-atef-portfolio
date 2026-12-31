// The stack, ordered top (what users touch) to bottom (what keeps it running).
export const layers = [
  {
    code: "L1",
    title: "Interface",
    note: "What users see and touch",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "shadcn/ui", "Radix UI", "Vue.js", "Nuxt.js", "i18n · RTL", "Accessibility"],
  },
  {
    code: "L2",
    title: "Mobile",
    note: "Android, iOS and the release path",
    items: ["React Native", "Firebase", "WebRTC", "Push Notifications", "Deep Linking", "Hermes", "App Store", "Google Play"],
  },
  {
    code: "L3",
    title: "State & Data",
    note: "Keeping the UI honest",
    items: ["Redux Toolkit", "React Query", "SWR", "Zustand", "Pinia", "React Hook Form", "Formik", "Zod", "Yup"],
  },
  {
    code: "L4",
    title: "APIs & Services",
    note: "Where the business rules live",
    items: ["Node.js", "Express.js", "NestJS", "REST", "GraphQL", "WebSockets", "Kafka", "JWT", "NextAuth"],
  },
  {
    code: "L5",
    title: "Search, Data & Commerce",
    note: "Finding, storing and selling",
    items: ["Elasticsearch", "Algolia", "Redis", "Magento 2", "PostgreSQL", "MongoDB", "Stripe", "Tabby"],
  },
  {
    code: "L6",
    title: "Delivery & Quality",
    note: "Shipping it safely, keeping it fast",
    items: ["Jest", "React Testing Library", "Playwright", "Cypress", "Docker", "AWS", "AWS Amplify", "Vercel", "GitHub Actions", "Sentry", "Vitest", "GitLab CI/CD", "GA4", "Core Web Vitals", "SSR / SSG / ISR", "JSON-LD SEO"],
  },
];

export const leadership = [
  "Frontend Architecture",
  "Micro Frontends",
  "Event-Driven Architecture",
  "Clean Architecture & DDD",
  "Design Systems",
  "Architecture Reviews",
  "Code Reviews",
  "Mentoring",
  "Hiring Interviews",
  "Product Discovery",
  "MVP Scoping",
  "Product Strategy",
  "AI-Assisted Engineering",
  "Roadmaps & Backlog Prioritization",
  "Sprint Planning",
  "User Stories & Acceptance Criteria",
  "Stakeholder Alignment",
  "UAT & Release Readiness",
  "Agile / Scrum",
];
