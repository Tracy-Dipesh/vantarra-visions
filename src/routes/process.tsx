import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader, PageCTA } from "@/components/site/PageHeader";
import { Process } from "@/components/site/Process";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Our process — Vantarra Technologies" },
      {
        name: "description",
        content:
          "A calm, opinionated process refined over 120+ projects — from discovery to launch and beyond.",
      },
      { property: "og:title", content: "Our process — Vantarra Technologies" },
      { property: "og:description", content: "How we work, step by step." },
    ],
  }),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader
          eyebrow="Process"
          title="A calm, opinionated way of building software."
          intro="Refined over 120+ projects. No surprises, no endless scope debates — just steady weekly progress you can actually see."
        />
        <Process />
        <PageCTA />
      </main>
      <Footer />
    </>
  );
}
