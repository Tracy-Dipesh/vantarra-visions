import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader, PageCTA } from "@/components/site/PageHeader";
import { About } from "@/components/site/About";
import { Team } from "@/components/site/Team";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Vantarra Technologies" },
      {
        name: "description",
        content:
          "A small, senior studio of designers and engineers building high-performance digital products.",
      },
      { property: "og:title", content: "About Vantarra Technologies" },
      { property: "og:description", content: "Senior team, small studio, remote-first." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHeader
          eyebrow="About"
          title="A small studio for teams that care what they ship."
          intro="We're a compact team of designers and engineers who prefer depth over headcount. Founded in 2019, remote-first, and led by the people doing the work."
        />
        <About />
        <Team />
        <PageCTA />
      </main>
      <Footer />
    </>
  );
}
