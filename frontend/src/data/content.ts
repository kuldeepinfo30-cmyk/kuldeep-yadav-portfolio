export type ProjectKind = "dashboard" | "store" | "console" | "cms" | "restaurant";

export type Project = {
  slug: string;
  title: string;
  kind: ProjectKind;
  category: string;
  year: string;
  role: string;
  blurb: string;
  description: string;
  features: string[];
  learned: string[];
  stack: string[];
  /**
   * YouTube, Vimeo or direct .mp4 demo link.
   * Leave "" to show a "Request demo" contact CTA — never a broken/fake link.
   */
  video: string;
  /** Deployed URL. Leave "" to show a "Request live" contact CTA. */
  live: string;
  /** GitHub repo URL. Leave "" to show a "Request code" contact CTA. */
  repo: string;
  /** LinkedIn post or build write-up. Leave "" to show a "Request write-up" CTA. */
  linkedin: string;
  /** Screenshot in public/projects/, e.g. "/projects/taskflow.jpg". */
  cover: string;
  tint: string;
};

export type SocialKind = "linkedin" | "github" | "fiverr" | "upwork" | "email" | "whatsapp";
export type SocialLink = { label: string; href: string; handle: string; kind: SocialKind };

// Replace the email, phone and social URLs with your real details before deploying.
export const profile = {
  name: "Kuldeep Yadav",
  first: "Kuldeep",
  last: "Yadav",
  role: "Full-Stack Developer",
  tagline: "Independent full-stack developer",
  location: "Delhi, India",
  timezone: "IST (UTC+5:30)",
  email: "kuldeepinfo30@gmail.com",
  availability: "Available for select projects",
  /**
   * Real links only. Fiverr, Upwork and WhatsApp request a handle by email
   * until the exact profile URL or number is supplied — no invented URLs.
   */
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/kuldeep-yadav-159146445/",
      handle: "kuldeep-yadav",
      kind: "linkedin",
    },
    {
      label: "GitHub",
      href: "https://github.com/kuldeepinfo30-cmyk",
      handle: "kuldeepinfo30-cmyk",
      kind: "github",
    },
    {
      label: "Fiverr",
      href: "https://www.fiverr.com/kuldeepyadav_30",
      handle: "kuldeepyadav_30",
      kind: "fiverr",
    },
    {
      label: "Upwork",
      href: "https://www.upwork.com/freelancers/~010dd0e933932912d2",
      handle: "Kuldeep Yadav",
      kind: "upwork",
    },
    {
      label: "Email",
      href: "mailto:kuldeepinfo30@gmail.com",
      handle: "kuldeepinfo30@gmail.com",
      kind: "email",
    },
    {
      label: "WhatsApp",
      href:
        "https://wa.me/919838019844?text=" +
        encodeURIComponent(
          "Hi Kuldeep, I saw your portfolio.\nMy name: \nWhat I need: \nTimeline: \nBudget (optional): ",
        ),
      handle: "Chat on WhatsApp",
      kind: "whatsapp",
    },
  ] as SocialLink[],
};

export const about = {
  intro:
    "I'm Kuldeep Yadav, an independent full-stack developer in Delhi. I build web products end to end — the interface, the API, the data model and the deployment — and work directly with the people who will use them.",
  body: [
    "I keep the practice small on purpose. The person you brief is the person who writes the schema, builds the screens, deploys the release and answers the phone when something needs fixing.",
    "The work is project-based: four full-stack applications built and shipped end to end, plus local client work. I document decisions as I go, share a staging link early, and hand over code another developer can read.",
  ],
  facts: [
    { label: "Based in", value: "Delhi, India" },
    { label: "Working", value: "Remote, worldwide" },
    { label: "Engagements", value: "1–20 days, fixed scope" },
    { label: "Reply time", value: "Within one business day" },
  ],
  principles: [
    {
      title: "Scope before code",
      body: "The first deliverable is a short written scope: what we are building, what we are not, and what done looks like. It keeps the build honest and the estimate useful.",
    },
    {
      title: "One accountable builder",
      body: "No account manager, no hand-off between design and development. You speak to the person making the decisions, and decisions happen in hours rather than meetings.",
    },
    {
      title: "Handover is part of the build",
      body: "You get the repository, the environment notes and a walkthrough recording. The project should be easier to maintain after I leave, not harder.",
    },
  ],
};

export type EducationItem = {
  level: string;
  field?: string;
  institution: string;
  location?: string;
  score: string;
};

export const education: EducationItem[] = [
  {
    level: "Class 10th",
    institution: "CRTSVM School",
    score: "87%",
  },
  {
    level: "Class 12th",
    institution: "CRTSVM School",
    score: "85%",
  },
  {
    level: "B.Tech",
    field: "Computer Science and Information Technology",
    institution: "AKTU — Dr. A.P.J. Abdul Kalam Technical University",
    location: "Lucknow, Uttar Pradesh",
    score: "7.5 CGPA",
  },
];

export type CertificationItem = {
  title: string;
  issuer: string;
  date: string;
  summary: string;
  credentialId?: string;
  url: string;
};

export const certifications: CertificationItem[] = [
  {
    title: "Frontend Developer (React)",
    issuer: "HackerRank",
    date: "Nov 2026",
    summary: "Passed the HackerRank role certification test for React front-end development.",
    credentialId: "5896BBAB4089",
    url: "https://www.hackerrank.com/certificates/5896bbab4089",
  },
];

export type WorkExperienceItem = {
  role: string;
  organization: string;
  period: string;
  points: string[];
};

export const workExperience: WorkExperienceItem[] = [
  {
    role: "Web Developer",
    organization: "Freelance & local projects · Delhi",
    period: "2024 — Present · 2 years",
    points: [
      "Built a college CRM portal with separate admin and student panels — student records, admissions and daily updates handled from one place.",
      "Designed and developed a restaurant website with menu, gallery and enquiry flow, tuned to load quickly on phones.",
      "Worked on a job recruitment and hiring platform covering job listings, candidate profiles and recruiter-side management.",
      "Handled these builds end to end — frontend, database, testing and deployment — with direct updates to the people using them.",
    ],
  },
  {
    role: "Web Developer Intern",
    organization: "AICTE Full Stack Web Developer Internship",
    period: "Oct 2024 – Dec 2024",
    points: [
      "Built full-stack web features with HTML, CSS, React and MongoDB — 90% of the project milestones landed on time.",
      "Worked in a team following agile practices, which sharpened how I explain technical decisions and solve problems together.",
    ],
  },
];

export type VideoItem = {
  title: string;
  description: string;
  /**
   * A local clip in public/, e.g. "/videos/intro.mp4" — plays right in the browser.
   * YouTube / Vimeo links also work.
   */
  url: string;
  /** Optional thumbnail in public/, e.g. "/videos/intro.jpg". */
  thumbnail?: string;
  /** Optional length label, e.g. "0:45". */
  duration?: string;
};

/**
 * Short videos for the About section.
 * To publish one: drop the file in frontend/public/videos/ and add an entry here,
 * e.g. { title: "Who I am", description: "30-second intro", url: "/videos/intro.mp4" }.
 */
export const videos: VideoItem[] = [];

export const experience = [
  {
    period: "2025 — Present",
    role: "Freelance & local work",
    place: "Delhi · remote",
    summary:
      "Small, focused builds for local businesses and personal projects — mostly landing pages, dashboards and simple storefronts.",
    points: [
      "Handled the full build: interface, API, database, deployment and a short handover.",
      "Kept the scope small, shared a working link as it moved, and fixed what the feedback pointed to.",
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    period: "2024 — 2025",
    role: "Independent product builds",
    place: "Self-directed",
    summary:
      "Four full stack projects built end to end — the fastest way I have found to learn the parts tutorials skip.",
    points: [
      "Shipped TaskFlow, Servora, Swad and ShopSphere from first screen to deploy.",
      "Worked through auth, payments, realtime, Prisma and the small bugs that only show up in production.",
    ],
    stack: ["Next.js", "MongoDB", "Stripe", "Prisma"],
  },
];

export const stats = [
  { value: "4", label: "Full stack projects built" },
  { value: "10+", label: "Tools in my daily stack" },
  { value: "24h", label: "Typical reply time" },
  { value: "100%", label: "Code ownership for you" },
];

export const tech = [
  "React",
  "TypeScript",
  "JavaScript",
  "Next.js",
  "Node.js",
  "Express",
  "PostgreSQL",
  "MongoDB",
  "Prisma",
  "Redis",
  "Tailwind CSS",
  "Zod",
  "TanStack Query",
  "Stripe",
  "Docker",
  "GitHub Actions",
  "Vitest",
  "Git",
  "Vercel",
  "Three.js",
];

/**
 * The 3D skill constellation in the hero.
 * position is a real Three.js coordinate: x / y / z.
 * usedIn is what the skill card reveals on click — keep it honest and specific.
 */
export type HeroSkill = {
  name: string;
  group: string;
  color: string;
  position: [number, number, number];
  summary: string;
  usedIn: { name: string; note: string }[];
  /** Show this label on small screens too; hidden labels still exist in the dossier. */
  mobile?: boolean;
};

export const heroSkills: HeroSkill[] = [
  {
    name: "React",
    group: "Interface",
    color: "#c6471e",
    position: [1.42, 1.3, 0.15],
    summary:
      "My default for product UI: reusable components, predictable state, and screens that actually work on a phone.",
    usedIn: [
      { name: "TaskFlow", note: "kanban board + workspace UI" },
      { name: "ShopSphere", note: "catalogue, cart & checkout" },
      { name: "Swad", note: "menu, booking and order screens" },
    ],
    mobile: true,
  },
  {
    name: "TypeScript",
    group: "Language",
    color: "#203b8f",
    position: [1.95, 0.45, -0.35],
    summary:
      "Types at the edges — API payloads, form state and component props — so mistakes surface before a user finds them.",
    usedIn: [
      { name: "TaskFlow", note: "typed API + workspace state" },
      { name: "Servora", note: "typed booking and availability API" },
    ],
    mobile: true,
  },
  {
    name: "Node.js",
    group: "Backend",
    color: "#2e5b47",
    position: [1.76, -0.55, 0.4],
    summary:
      "Auth, REST routes and server-side rules live here. If the browser should not decide it, it belongs in Node.",
    usedIn: [
      { name: "TaskFlow", note: "JWT auth + REST API" },
      { name: "Swad", note: "order state + staff roles" },
      { name: "ShopSphere", note: "Express order API" },
    ],
    mobile: true,
  },
  {
    name: "PostgreSQL",
    group: "Database",
    color: "#5b4a8a",
    position: [-0.85, -1.5, 0.05],
    summary:
      "Relational schemas first, then queries. I like data that is normalised, indexed and easy to explain to the next developer.",
    usedIn: [
      { name: "TaskFlow", note: "workspaces, tasks, members" },
      { name: "Servora", note: "vendors, services, bookings" },
    ],
    mobile: true,
  },
  {
    name: "Three.js",
    group: "Creative",
    color: "#8c5a2b",
    position: [0.95, -1.55, 0.55],
    summary:
      "A considered 3D layer only where it earns its place: spatial explanation, not decoration. This index is the working example.",
    usedIn: [{ name: "This portfolio", note: "the interactive stack index" }],
    mobile: true,
  },
  {
    name: "Next.js",
    group: "Framework",
    color: "#171512",
    position: [-1.6, -0.92, 0.28],
    summary:
      "Server rendering and file-based routes when SEO or first paint matters more than a client-side app.",
    usedIn: [{ name: "Swad", note: "menu pages, booking flow and SEO" }],
    mobile: true,
  },
  {
    name: "Tailwind",
    group: "Styling",
    color: "#3c7c8a",
    position: [-1.95, 0.18, -0.2],
    summary:
      "How I keep spacing, colour and responsive states consistent without a pile of one-off CSS.",
    usedIn: [{ name: "This portfolio", note: "design system + responsive layout" }],
  },
  {
    name: "Docker",
    group: "Deploy",
    color: "#6b6b6b",
    position: [-1.2, 1.22, 0.45],
    summary:
      "Repeatable local environments and container deploys, so handover does not depend on one laptop.",
    usedIn: [
      { name: "Deploy workflow", note: "containers + env parity" },
      { name: "Handover", note: "one-command setup" },
    ],
  },
  {
    name: "Java",
    group: "Language",
    color: "#8a5a2e",
    position: [-0.35, 2.0, 0.15],
    summary:
      "Strongly typed, object-oriented language I use for backend fundamentals and structured problem solving.",
    usedIn: [{ name: "Core Java", note: "OOP, collections and problem solving" }],
  },
  {
    name: "Python",
    group: "Language",
    color: "#2f6b5e",
    position: [-0.1, -2.05, 0.2],
    summary:
      "Readable language I use for scripts, automation and small backend services.",
    usedIn: [{ name: "Scripts & APIs", note: "automation, data handling and small services" }],
  },
  {
    name: "SQL",
    group: "Database",
    color: "#46538f",
    position: [1.6, -1.5, 0.3],
    summary:
      "The query language behind every relational database I work with — tables, joins and reports.",
    usedIn: [{ name: "Database work", note: "schema design, joins and reporting queries" }],
  },
  {
    name: "HTML / CSS",
    group: "Interface",
    color: "#b5562f",
    position: [-2.2, -1.5, 0.2],
    summary:
      "The foundation of every interface: semantic structure, responsive layout and accessible styling.",
    usedIn: [{ name: "Every build", note: "semantic markup and responsive layouts" }],
  },
];

export const services = [
  {
    title: "Full-stack product",
    timeline: "10–20 days",
    body: "A complete first version: authentication, application screens, API, database and deploy. Scoped to the smallest set of flows that makes the product genuinely useful.",
    points: ["React and TypeScript interface", "Node API and PostgreSQL", "Deployment and handover notes"],
  },
  {
    title: "Marketing site",
    timeline: "3–7 days",
    body: "A fast, well-set page for a business that needs to look credible and convert. Design, build, copy structure, SEO and analytics, finished and deployed.",
    points: ["Responsive design and build", "SEO and Open Graph", "Contact or booking flow"],
  },
  {
    title: "Commerce",
    timeline: "10–20 days",
    body: "A storefront with catalogue, cart, checkout and an order view. Simple enough to run day to day, complete enough to take a real payment.",
    points: ["Catalogue and cart flows", "Stripe or UPI checkout", "Order admin view"],
  },
  {
    title: "Dashboard / internal tool",
    timeline: "10–20 days",
    body: "A private workspace for the team: roles, records, filters and the few reports that actually get used. Built around one real workflow instead of a wall of empty charts.",
    points: ["Role-based access and audit trails", "Searchable tables and saved views", "CSV import / export"],
  },
  {
    title: "API integration & automation",
    timeline: "3–10 days",
    body: "Connect the tools already in the business — payments, CRM, email, sheets or a partner API — with validation, retries and a clear failure path.",
    points: ["REST / webhook integrations", "Queued retries and error logging", "Environment and secret setup"],
  },
  {
    title: "Repair and improvement",
    timeline: "1–5 days",
    body: "For a site that is slow, broken or hard to maintain. I diagnose the important parts, fix them and explain exactly what changed.",
    points: ["Performance and Core Web Vitals", "Responsive and accessibility fixes", "Clear before/after notes"],
  },
];

/**
 * ── PROJECTS ──────────────────────────────────────────────────────
 * Real builds, documented honestly. Paste links as they go public.
 * video  → YouTube / Vimeo / direct .mp4 URL.
 * live   → deployed project URL.      repo → GitHub repo URL.
 * linkedin → LinkedIn post about the build (optional).
 * cover  → drop an image in public/projects/ and use "/projects/name.jpg".
 * Empty string = a "Request ..." contact button, never a fake link.
 * Paste real URLs when ready and the same buttons become direct links.
 */
export const projects: Project[] = [
  {
    slug: "taskflow",
    title: "TaskFlow",
    kind: "dashboard",
    category: "Productivity · Web app",
    year: "2026",
    role: "Solo full-stack build · 3 weeks",
    blurb:
      "A multi-user task board with workspaces, drag-and-drop columns and role-based access. Built around one rule: every route is scoped to the signed-in workspace.",
    description:
      "TaskFlow is a small team task manager. Users sign in, create a workspace, invite teammates and move tasks across a kanban board. Admins manage members, while every API route is scoped to the signed-in user's workspace.",
    features: [
      "Email/password auth with JWT and protected routes",
      "Drag-and-drop kanban board with optimistic updates",
      "Workspace invites and admin/member roles",
      "REST API with validation and pagination",
    ],
    learned: [
      "Designing relational schemas before writing the UI",
      "Handling auth, sessions and route guards safely",
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Prisma"],
    video: "",
    live: "",
    repo: "",
    linkedin: "",
    cover: "",
    tint: "#c6471e",
  },
  {
    slug: "servora",
    title: "Servora",
    kind: "dashboard",
    category: "Marketplace · Booking platform",
    year: "2026",
    role: "Solo full-stack build · 6 weeks",
    blurb:
      "A multivendor booking and scheduling platform for local service businesses — vendors publish services and real availability, customers book a slot, and both sides work from the same calendar.",
    description:
      "Servora turns a local service business into a bookable page. Each vendor has a profile, a service list with duration and price, weekly availability with buffers and date exceptions. Customers pick a slot and pay a deposit to confirm, while the vendor gets a calendar and a booking queue instead of a phone full of messages.",
    features: [
      "Vendor onboarding with services, staff and location",
      "Weekly availability with buffers, lead time and date exceptions",
      "Slot generation that blocks double bookings",
      "Customer booking flow with deposit checkout",
      "Vendor calendar, booking statuses and cancellation rules",
      "Admin view across vendors, bookings and payouts",
    ],
    learned: [
      "Modelling availability as rules, not fixed slots",
      "Keeping two bookings from claiming one slot under load",
    ],
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Stripe"],
    video: "",
    live: "",
    repo: "",
    linkedin: "",
    cover: "",
    tint: "#2e5b47",
  },
  {
    slug: "swad",
    title: "Swad",
    kind: "restaurant",
    category: "Restaurant · Booking & orders",
    year: "2025",
    role: "Solo full-stack build · 5 weeks",
    blurb:
      "A premium restaurant site with customer accounts, table reservations and online ordering, plus a staff dashboard for the menu, bookings and live orders.",
    description:
      "Swad is a restaurant front end and back office in one build. Guests create an account, reserve a table for a date and party size, or order from the menu for pickup. Staff work from a dashboard that manages the menu, confirms or seats reservations and moves orders from placed to served.",
    features: [
      "Customer accounts with saved details and order history",
      "Table booking with party size, seating window and availability",
      "Menu with categories, modifiers and cart checkout",
      "Admin dashboard for menu, reservations and the order board",
      "Role-based staff access and status history",
      "Email confirmations for bookings and orders",
    ],
    learned: [
      "Designing a reservation model a restaurant can run day to day",
      "Keeping one menu consistent across the public site and admin",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Stripe", "Tailwind CSS"],
    video: "",
    live: "",
    repo: "",
    linkedin: "",
    cover: "",
    tint: "#8c5a2b",
  },
  {
    slug: "shopsphere",
    title: "ShopSphere",
    kind: "store",
    category: "E-commerce · Storefront",
    year: "2025",
    role: "Solo full-stack build · 4 weeks",
    blurb:
      "A multi-category storefront with catalogue search, a persistent cart and Stripe checkout, plus an admin view for products, stock and incoming orders.",
    description:
      "ShopSphere handles the full buying flow: browse a catalogue, filter by category, add to cart and pay through Stripe. A small admin area lets the store owner add products, adjust stock and see incoming orders without touching the database.",
    features: [
      "Product catalogue with search, filters and categories",
      "Persistent cart and a Stripe checkout",
      "Order confirmation and stock updates",
      "Admin view for products, stock and orders",
    ],
    learned: [
      "Modelling carts, orders and stock without double-selling",
      "Keeping checkout short and readable on mobile",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Stripe"],
    video: "",
    live: "",
    repo: "",
    linkedin: "",
    cover: "",
    tint: "#203b8f",
  },
];

export const skills = [
  {
    group: "Frontend",
    icon: "layout",
    note: "Fast, responsive interfaces with accessible components.",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript (ES2023)",
      "Tailwind CSS",
      "Framer Motion",
      "TanStack Query",
      "Zustand",
      "React Hook Form",
      "Three.js",
    ],
  },
  {
    group: "Backend",
    icon: "server",
    note: "APIs, authentication and logic that stays readable.",
    items: [
      "Node.js",
      "Express",
      "REST APIs",
      "Zod validation",
      "JWT & OAuth",
      "Socket.io",
      "Stripe",
      "Webhooks",
      "Resend / Nodemailer",
      "Serverless functions",
    ],
  },
  {
    group: "Database",
    icon: "database",
    note: "Schemas designed before the first screen is built.",
    items: ["PostgreSQL", "Prisma", "MongoDB", "Redis", "Supabase", "SQL modelling"],
  },
  {
    group: "Tools & deploy",
    icon: "wrench",
    note: "From localhost to a live URL, with a clean handover.",
    items: [
      "Git & GitHub",
      "GitHub Actions",
      "Vercel",
      "Docker",
      "Linux",
      "Vitest",
      "ESLint & Prettier",
      "Playwright (basics)",
      "Postman",
      "Figma",
    ],
  },
];

export const learning = [
  "Multi-tenant system design",
  "Kubernetes & production observability",
  "LLM integration / RAG pipelines",
  "Event-driven architecture with queues",
  "WebGL shaders & GPU animation",
];

export const process = [
  {
    step: "01",
    title: "Enquiry",
    output: "A straight answer",
    body: "Send a short note about the product, the deadline and what is already in place. I reply within one business day and tell you whether I am the right person for it.",
  },
  {
    step: "02",
    title: "Written scope",
    output: "Fixed scope, milestones, timeline",
    body: "We agree what is included, what is not, and what done looks like. You get the milestones and the full timeline in writing before any code is written.",
  },
  {
    step: "03",
    title: "Build in the open",
    output: "A staging link from week one",
    body: "Work moves in small, reviewable steps. You see the staging link as it develops, and decisions are written down rather than lost in a call.",
  },
  {
    step: "04",
    title: "Launch and handover",
    output: "Repository, notes, walkthrough",
    body: "I deploy the release, record a walkthrough, and hand over the repository and environment notes. You own the accounts, the code and the ability to keep going.",
  },
];

export const faqs = [
  {
    q: "How do we start working together?",
    a: "Send a short note with what you are building and the deadline. I reply within one business day. If it looks like a fit, we do a 20-minute call, then you get a written scope, milestones and a fixed timeline before any code is written.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. I work remotely with clients in India and abroad, and keep at least two hours of overlap with your working day. Everything important is written down, so time zones do not turn into gaps.",
  },
  {
    q: "How much experience do you have?",
    a: "I am an independent developer, not an agency. My experience is project-based: four full-stack applications built and shipped end to end — auth, relational data, payments and deployment — plus local client work. I will show you the code and the decisions, and I will tell you before we start if something sits outside my range.",
  },
  {
    q: "Do you take on local projects in Delhi?",
    a: "Yes. I work with businesses in Delhi NCR, and I am happy to meet locally when it helps. The process is the same as remote work: written scope, a staging link and a clean handover.",
  },
  {
    q: "Who owns the code and design files?",
    a: "You do, fully, once the project is paid for. Repositories and accounts are set up in your name, and I hand over documentation so you are never locked in.",
  },
  {
    q: "Can you fix or take over an existing project?",
    a: "Yes. I start with a short paid diagnosis of the codebase or bug, then send a clear fix plan and estimate before making changes.",
  },
  {
    q: "What happens after launch?",
    a: "Every project includes 30 days of bug fixes at no cost, plus a walkthrough recording and handover notes. After that I am available for small improvements whenever you need them.",
  },
  {
    q: "Do you work on a fixed price or hourly?",
    a: "Most projects are fixed-scope and fixed-fee. After a short call you get the scope, milestones, timeline and quote in writing. Hourly work is only for open-ended maintenance where the next task cannot be defined upfront.",
  },
  {
    q: "How do you handle scope changes?",
    a: "A change is written down with its impact on timeline and cost before any work starts. Small adjustments are usually absorbed; anything that adds a new screen, integration or user role becomes a clear change request — never a surprise invoice at the end.",
  },
  {
    q: "What do you need from me to start?",
    a: "A short brief, any references you like, the content or product details, and one person who can approve decisions. If accounts or a domain already exist, I need access — otherwise I set them up in your name and hand them over.",
  },
  {
    q: "Can you work with my designer or existing team?",
    a: "Yes. I can build from a Figma file, work alongside an in-house backend developer, or take one slice of a larger product. We agree who owns which decision at the start so nobody builds the same thing twice.",
  },
  {
    q: "Do you sign an NDA?",
    a: "Yes. I am happy to sign a mutual NDA before you share credentials, customer data or an unreleased product idea. Send yours, or I can use a short standard one.",
  },
  {
    q: "Can you handle domain, hosting and deployment?",
    a: "Yes. I set up the repository, environment variables, domain, SSL and deployment, with the accounts in your name. You get a short runbook so a future developer can deploy without guessing.",
  },
  {
    q: "What if I only have a rough idea?",
    a: "That is a normal starting point. We use a 20-minute call to define the smallest useful version, the users and the one flow that must work. You get a written scope before deciding whether to build it.",
  },
  {
    q: "Do you take small fixes or one-page sites?",
    a: "Yes. Landing pages, bug fixes and short improvements are a good fit between larger builds. They usually run 1–7 days, and I will tell you honestly if a small job is not worth the setup cost.",
  },
];
