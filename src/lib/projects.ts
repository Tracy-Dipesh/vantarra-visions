import fuuHero from "@/assets/fuu-hero.png.asset.json";
import fuuPreview from "@/assets/fuu-preview.mp4.asset.json";

export type Project = {
  slug: string;
  name: string;
  client: string;
  industry: string;
  category: "Web" | "SaaS" | "E-commerce" | "Mobile" | "Brand";
  cover: string;
  preview?: string; // live screenshot URL
  previewVideo?: string; // optional walkthrough video used instead of the iframe
  hero?: string; // curated hero image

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

// Live preview screenshots via Microlink (no auth required for basic use).
const shot = (url: string) =>
  `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1440&viewport.height=900&screenshot.type=jpeg&screenshot.fullPage=true`;


export const projects: Project[] = [
  {
    slug: "fuu-nail-studio",
    name: "Fuu Nail Studio",
    client: "Paru — Fuu Nail Studio",
    industry: "Beauty & Wellness",
    category: "Web",
    cover: "linear-gradient(135deg, #FDF2F8 0%, #FCE7F3 100%)",
    preview: fuuHero.url,
    previewVideo: fuuPreview.url,
    hero: fuuHero.url,
    description:
      "A refined booking-first website for a boutique nail studio — designed to feel as considered as the work on the table.",
    challenge:
      "Paru needed a beautiful online home that made booking effortless and reflected the calm, premium feel of the studio.",
    solution:
      "We shipped a fast, mobile-first site with a curated service menu, gallery, and one-tap booking — all wrapped in a soft, editorial identity.",
    results: ["Live at fuunailstudio.com", "Mobile-first booking", "Editorial brand feel"],
    stack: ["Next.js", "Tailwind", "Vercel"],
    liveUrl: "https://fuunailstudio.com",
    completedAt: "2026",
    featured: true,
    seo: {
      title: "Fuu Nail Studio — Vantarra Case Study",
      description:
        "A booking-first website for Fuu Nail Studio, a boutique nail salon owned by Paru.",
    },
  },
];
