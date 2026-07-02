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
      {
        title:
          "Services — Web Development, Custom Software, Mobile Apps & Cybersecurity | Vantarra",
      },
      {
        name: "description",
        content:
          "Full-service web development, custom software, mobile apps, SaaS, e-commerce, UI/UX, cloud, AI, cybersecurity and digital marketing — from one senior team at Vantarra Technologies.",
      },
      {
        property: "og:title",
        content: "Services — Web Development, Software & Cybersecurity | Vantarra",
      },
      {
        property: "og:description",
        content:
          "Websites, custom software, mobile apps, SaaS, e-commerce, AI, cloud, cybersecurity and marketing — one senior team.",
      },
      { property: "og:url", content: "https://vantarra.com/services" },
    ],
    links: [{ rel: "canonical", href: "https://vantarra.com/services" }],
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
          scene="stack"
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
