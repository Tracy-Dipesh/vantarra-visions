export type Project = {
  slug: string;
  name: string;
  client: string;
  industry: string;
  category: "Web" | "SaaS" | "E-commerce" | "Mobile" | "Brand";
  cover: string;
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  completedAt: string;
  featured: boolean;
  seo: { title: string; description: string };
};

export const projects: Project[] = [
  {
    slug: "northwind-commerce",
    name: "Northwind Commerce",
    client: "Northwind Retail",
    industry: "E-commerce",
    category: "E-commerce",
    cover: "linear-gradient(135deg, #EEF2FF 0%, #E0F2FE 100%)",
    description:
      "A headless commerce platform rebuilt for speed, with a bespoke checkout that pushed conversion up by a third.",
    challenge:
      "A legacy Magento storefront was slow, hard to update, and losing customers at checkout.",
    solution:
      "We rebuilt the storefront on a headless stack with a custom design system, edge-cached PDPs, and a one-page checkout.",
    results: ["+34% conversion rate", "1.2s LCP", "−58% bounce on mobile"],
    stack: ["Next.js", "Shopify Hydrogen", "TypeScript", "Vercel", "Sanity"],
    liveUrl: "https://example.com",
    completedAt: "2025-03",
    featured: true,
    seo: { title: "Northwind Commerce", description: "Headless commerce that converts." },
  },
  {
    slug: "lumen-analytics",
    name: "Lumen Analytics",
    client: "Lumen Labs",
    industry: "SaaS",
    category: "SaaS",
    cover: "linear-gradient(135deg, #F0FDFA 0%, #ECFEFF 100%)",
    description:
      "A product analytics SaaS with a real-time dashboard, custom charting, and multi-tenant workspaces.",
    challenge: "Fragmented tooling made it painful for PMs to see what users actually did.",
    solution:
      "We designed and shipped a focused analytics workspace with saved views, cohort analysis, and slack alerts.",
    results: ["11k weekly active users", "99.98% uptime", "Series A closed"],
    stack: ["React", "Node.js", "PostgreSQL", "ClickHouse", "AWS"],
    liveUrl: "https://example.com",
    completedAt: "2025-01",
    featured: true,
    seo: { title: "Lumen Analytics", description: "Real-time product analytics." },
  },
  {
    slug: "atlas-fintech",
    name: "Atlas Fintech",
    client: "Atlas Capital",
    industry: "Finance",
    category: "Web",
    cover: "linear-gradient(135deg, #FAFAFA 0%, #F5F5F4 100%)",
    description:
      "A trust-first marketing site and investor portal for a boutique wealth management firm.",
    challenge:
      "The brand felt dated and didn't reflect the caliber of the team behind it.",
    solution:
      "Editorial site with a secure investor portal, personalized reporting, and content workflows.",
    results: ["3.4x qualified leads", "AA accessibility", "SOC 2 aligned"],
    stack: ["Next.js", "Sanity", "Auth0", "Vercel"],
    liveUrl: "https://example.com",
    completedAt: "2024-11",
    featured: true,
    seo: { title: "Atlas Fintech", description: "Trust-first fintech website." },
  },
  {
    slug: "kaya-wellness",
    name: "Kaya Wellness",
    client: "Kaya Studios",
    industry: "Health & Wellness",
    category: "Mobile",
    cover: "linear-gradient(135deg, #ECFDF5 0%, #F0FDFA 100%)",
    description:
      "A cross-platform mobile app for booking studio sessions and streaming on-demand classes.",
    challenge:
      "Members were bouncing between three different tools to book, pay, and stream.",
    solution:
      "One unified app with offline downloads, Apple Health sync, and a members-only community.",
    results: ["4.9 App Store rating", "+62% retention", "40k downloads"],
    stack: ["React Native", "Expo", "Supabase", "Stripe"],
    liveUrl: "https://example.com",
    completedAt: "2024-09",
    featured: true,
    seo: { title: "Kaya Wellness", description: "Wellness, in your pocket." },
  },
  {
    slug: "orbit-crm",
    name: "Orbit CRM",
    client: "Orbit Sales Co.",
    industry: "B2B Software",
    category: "SaaS",
    cover: "linear-gradient(135deg, #EFF6FF 0%, #F5F3FF 100%)",
    description:
      "A focused CRM for outbound teams — pipeline, sequencing, and reporting without the bloat.",
    challenge: "Reps were spending more time in the CRM than talking to prospects.",
    solution: "Keyboard-first workflows, AI email drafting, and one-glance pipeline health.",
    results: ["2x reps' active selling time", "$4M ARR in year one"],
    stack: ["Next.js", "tRPC", "Prisma", "OpenAI", "Postgres"],
    liveUrl: "https://example.com",
    completedAt: "2024-06",
    featured: true,
    seo: { title: "Orbit CRM", description: "A CRM outbound teams actually use." },
  },
  {
    slug: "meridian-erp",
    name: "Meridian ERP",
    client: "Meridian Manufacturing",
    industry: "Manufacturing",
    category: "Web",
    cover: "linear-gradient(135deg, #F5F5F4 0%, #FAF5FF 100%)",
    description:
      "A custom ERP replacing three off-the-shelf systems for a mid-market manufacturer.",
    challenge: "Inventory, orders, and production planning lived in three disconnected tools.",
    solution:
      "A single, opinionated ERP built around their real workflow, with a strong audit trail.",
    results: ["−28% order errors", "6 hours saved per day", "ROI in 9 months"],
    stack: ["React", "NestJS", "PostgreSQL", "Docker", "Azure"],
    completedAt: "2024-02",
    featured: true,
    seo: { title: "Meridian ERP", description: "One ERP, built to fit." },
  },
];
