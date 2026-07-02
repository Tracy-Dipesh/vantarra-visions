import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader, PageCTA } from "@/components/site/PageHeader";
import { Services } from "@/components/site/Services";
import { Technologies } from "@/components/site/Technologies";
import { Compare } from "@/components/site/Compare";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Vantarra Technologies" },
      {
        name: "description",
        content:
          "Custom websites, full-stack apps, e-commerce, SaaS, mobile, ERP, design, AI, and cloud — from one senior team.",
      },
      { property: "og:title", content: "Services — Vantarra Technologies" },
      { property: "og:description", content: "Twelve disciplines. One senior team." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader
          eyebrow="Services"
          title="Twelve disciplines. One senior team."
          intro="Everything you need to plan, design, ship, and maintain a modern digital product — without hiring five agencies."
        />
        <Services />
        <Technologies />
        <Compare />
        <PageCTA />
      </main>
      <Footer />
    </>
  );
}
