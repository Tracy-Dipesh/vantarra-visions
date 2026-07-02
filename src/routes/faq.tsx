import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader, PageCTA } from "@/components/site/PageHeader";
import { FAQ } from "@/components/site/FAQ";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Web Development, Software & Cybersecurity | Vantarra" },
      {
        name: "description",
        content:
          "Answers about pricing, timelines, handover, tech stack, cybersecurity and support for Vantarra Technologies' web development and software services.",
      },
      { property: "og:title", content: "FAQ — Vantarra Technologies" },
      {
        property: "og:description",
        content:
          "Common questions about hiring Vantarra for web development, software, mobile apps and cybersecurity.",
      },
      { property: "og:url", content: "https://vantarra.com/faq" },
    ],
    links: [{ rel: "canonical", href: "https://vantarra.com/faq" }],
  }),
  component: FAQPage,
});

function FAQPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader
          eyebrow="FAQ"
          title="The questions we hear most."
          intro="If yours isn't here, just email us — we reply within a business day."
        />
        <FAQ />
        <PageCTA />
      </main>
      <Footer />
    </>
  );
}
