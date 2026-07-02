import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader, PageCTA } from "@/components/site/PageHeader";
import { Process } from "@/components/site/Process";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Our Process — How Vantarra Builds Websites & Software" },
      {
        name: "description",
        content:
          "See how Vantarra Technologies designs, develops, secures and launches websites, custom software and mobile apps — refined over 120+ projects.",
      },
      { property: "og:title", content: "Our Process — Vantarra Technologies" },
      {
        property: "og:description",
        content:
          "A calm, opinionated process for building high-performance web, software and cybersecurity products.",
      },
      { property: "og:url", content: "https://vantarra.com/process" },
    ],
    links: [{ rel: "canonical", href: "https://vantarra.com/process" }],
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
          scene="orb"
        />
        <Process />
        <PageCTA />
      </main>
      <Footer />
    </>
  );
}
