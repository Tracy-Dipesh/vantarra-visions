import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader, PageCTA } from "@/components/site/PageHeader";
import { FAQ } from "@/components/site/FAQ";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Vantarra Technologies" },
      {
        name: "description",
        content:
          "How long projects take, what they cost, how we handle handover, and other things clients ask us most.",
      },
      { property: "og:title", content: "FAQ — Vantarra Technologies" },
      { property: "og:description", content: "The questions we hear most." },
    ],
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
