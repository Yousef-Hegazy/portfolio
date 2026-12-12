type ProjectImage = { src: string; label: string; alt: string; width: number; height: number };

export type Project = {
  id: string;
  name: string;
  sector: string;
  url: string;
  role: string;
  headline: string;
  summary: string;
  stack: string[];
  system: { title: string; description: string }[];
  cover: ProjectImage;
  images: ProjectImage[];
};

export const projects: Project[] = [
  {
    id: "iscope",
    name: "iScope7AI",
    url: "https://iscope7ai.syadtech.com:7003/ar",
    sector: "GovTech · Project monitoring",
    role: "Architecture lead",
    headline: "A clearer view of municipal projects.",
    summary:
      "I led the rebuild of iScope, a government-certified platform used by municipalities in Riyadh, Dammam, Hail, and other Saudi regions. It brings project status, field activity, and reporting into a single workspace.",
    stack: ["Next.js", "ASP.NET Core", "SQL Server", "GIS", "MCP"],
    cover: {
      src: "/work/iscope-cover.webp", width: 1536, height: 1024, label: "Artwork",
      alt: "iScope’s Saudi project dashboard on a wide display, suspended above a carved terrain model.",
    },
    system: [
      { title: "Project workspace", description: "GIS maps, timelines, Gantt charts, and Kanban boards in a Next.js front end." },
      { title: "Controlled AI access", description: "A municipal AI assistant queries approved MCP tools. Predictive analytics support planning." },
      { title: "Reporting & models", description: "Power BI dashboards and Autodesk Platform Services connect reports and BIM models." },
      { title: "Independent releases", description: "The web app and .NET API ship separately through GitHub Actions and Azure DevOps." },
    ],
    images: [
      { src: "/work/iscope-dashboard.webp", width: 1915, height: 910, label: "GIS dashboard", alt: "iScope project dashboard displaying a satellite map of Saudi Arabia with project markers and status summaries." },
      { src: "/work/iscope-web.webp", width: 1920, height: 1000, label: "Public website", alt: "Arabic iScope landing page showing the project monitoring software on desktop and mobile." },
      { src: "/work/iscope-access.webp", width: 1600, height: 624, label: "Sign-in", alt: "iScope Arabic sign-in dialog with options for guest access and mobile apps." },
    ],
  },
  {
    id: "onekit",
    name: "1kit.ai",
    url: "https://www.1kit.ai/",
    images: [
      { src: "/work/onekit-dark.webp", width: 1920, height: 1173, label: "Dark theme", alt: "1kit.ai’s Arabic marketplace landing page in dark mode, with a dashboard preview below the headline." },
      { src: "/work/onekit-light.webp", width: 1440, height: 880, label: "Light theme", alt: "1kit.ai’s Arabic marketplace landing page in light mode." },
    ],
    sector: "Marketplace · Creator economy",
    role: "Full stack lead & solution architect",
    headline: "A marketplace built around the transaction.",
    summary:
      "I architected and led delivery of an Arabic-first marketplace for creators and brands, with web and mobile apps, escrow payments, and Saudi e-invoicing.",
    stack: ["Next.js", "Expo", "NestJS", "PostgreSQL", "Nx"],
    cover: {
      src: "/work/onekit-cover.webp", width: 1536, height: 1024, label: "Artwork",
      alt: "The 1kit.ai marketplace on a glass display between lime and violet sculptural icons.",
    },
    system: [
      { title: "Shared contracts", description: "Next.js web, Expo mobile, and NestJS API share Zod schemas in an Nx monorepo." },
      { title: "Escrow ledger", description: "An append-only, double-entry ledger records integer halalas. A provider adapter connects to Geidea." },
      { title: "ZATCA invoicing", description: "Numbering, hash chains, QR codes, clearance, and reporting through FATOORA." },
      { title: "Identity & AI controls", description: "SMS and WhatsApp one-time codes, hashed sessions, and session-bound CSRF. AI features use quotas and a budget cutoff." },
    ],
  },
  {
    id: "e-khadamat",
    name: "E-Khadamat",
    url: "https://e-khadamatproduction.syadtech.com:3102/#/home",
    sector: "GovTech · Municipal services",
    role: "Front-end lead & API owner",
    headline: "Eight applications, one municipal portal.",
    summary:
      "I built the React front end for Dammam’s consolidated operations portal and later took ownership of its REST APIs. It became the municipality’s official internal operations system and offers public services to citizens and residents.",
    stack: ["React", "REST APIs", "Cypress", "Arabic RTL"],
    cover: {
      src: "/work/e-khadamat-cover.webp", width: 1536, height: 1024, label: "Artwork",
      alt: "The E-Khadamat portal on a laptop in front of a sculpted green emblem and cobalt backdrop.",
    },
    system: [
      { title: "One workspace", description: "Eight municipal web applications came together in a single React dashboard." },
      { title: "Public services", description: "Citizens and residents access services through a dedicated public portal." },
      { title: "Production API ownership", description: "Maintained the REST APIs while delivering new features." },
      { title: "End-to-end coverage", description: "Cypress exercises complex forms and their state to protect critical workflows." },
    ],
    images: [
      { src: "/work/e-khadamat.webp", width: 1920, height: 1005, label: "Public portal", alt: "Arabic E-Khadamat public portal with the municipal services agency’s green emblem on a navy background." },
      { src: "/work/e-khadamat-services.webp", width: 1920, height: 1005, label: "Service directory", alt: "The E-Khadamat portal lists municipal services in seven illustrated tiles." },
    ],
  },
];

export const experience = [
  {
    period: "Jul 2024 – Present",
    company: "Syadtech Co · Saudi Arabia",
    title: "Senior Full Stack Software Engineer",
    summary: "Lead platform architecture and releases for iScope7AI, own full stack delivery for 1kit.ai, and mentor front-end and back-end developers.",
    detail: "Built Jaii’s laundry delivery dispatch engine using .NET, Redis geospatial search, OSRM, and Google Maps routing.",
  },
  {
    period: "May 2020 – Jun 2024",
    company: "Syadtech Co · Saudi Arabia",
    title: "Full Stack Web Developer",
    summary: "Built E-Khadamat’s React front end and maintained its REST APIs. Shipped iScope features and a Flutter desktop utility for cloud synchronization.",
  },
  {
    period: "Jun 2020 – Jan 2021",
    company: "Self-employed · Remote",
    title: "Freelance Full Stack Developer",
    summary: "Delivered MERN applications with REST APIs, CI/CD, and deployments on Vercel and Netlify.",
  },
];

export const capabilities = [
  ["Web & mobile", "React, Next.js, TypeScript, Expo, Flutter, TanStack Query, Zustand, Tailwind CSS, Arabic RTL and English localization."],
  ["Back end & data", "ASP.NET Core, C#, NestJS, Node.js, Spring Boot, PostgreSQL, SQL Server, Redis, Drizzle ORM, Zod, SignalR, and BullMQ."],
  ["AI engineering", "AI agents, LLM integrations, MCP servers, coding-agent skills and hooks, predictive analytics, and usage governance."],
  ["DevOps & delivery", "GitHub Actions, Azure DevOps, Docker, Azure, IIS, Windows Server, Linux, on-premises hosting, MinIO, and Nx monorepos."],
  ["Payments & integrations", "Escrow, double-entry ledgers, Geidea, ZATCA FATOORA, WhatsApp Cloud API, Power BI, Autodesk Platform Services, ArcGIS, and MapLibre."],
];

export const credentials = [
  ["DeepLearning.AI", "Generative AI for Software Development Professional Certificate"],
  ["Microsoft", "Back-End Development with .NET"],
  ["IBM", "Cloud Native, Microservices, Containers, DevOps and Agile"],
  ["IBM", "Generative AI for Java and Spring Developers"],
  ["IBM", "Generative AI: Elevate Your Software Development Career"],
  ["Pearson", "Full-Stack React with Spring Boot"],
  ["Packt", "Spring Boot Foundations, Advanced Concepts, Testing and REST"],
];

