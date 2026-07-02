import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";
import { Planner } from "@/components/site/Planner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      {
        title:
          "Contact Vantarra — Hire a Web Development, Software & Cybersecurity Team",
      },
      {
        name: "description",
        content:
          "Get a quote for web development, custom software, mobile apps, e-commerce, SaaS or cybersecurity. Vantarra Technologies replies personally within one business day.",
      },
      {
        property: "og:title",
        content: "Contact Vantarra Technologies — Start Your Project",
      },
      {
        property: "og:description",
        content:
          "Plan your website, app, software or security project with Vantarra. Reply within one business day.",
      },
      { property: "og:url", content: "https://vantarra.com/contact" },
    ],
    links: [{ rel: "canonical", href: "https://vantarra.com/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader
          eyebrow="Contact"
          title="Plan your project."
          intro="Four small steps. Two minutes of your time. We'll write back with something useful — never a generic pitch deck."
        />
        <Planner />
      </main>
      <Footer />
    </>
  );
}
