import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader } from "@/components/site/PageHeader";
import { Planner } from "@/components/site/Planner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Vantarra Technologies" },
      {
        name: "description",
        content:
          "Plan your project in four small steps. We reply personally within one business day.",
      },
      { property: "og:title", content: "Contact — Vantarra Technologies" },
      { property: "og:description", content: "Plan your project in four steps." },
    ],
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
