import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { PageHeader, PageCTA } from "@/components/site/PageHeader";
import { About } from "@/components/site/About";
import { Team } from "@/components/site/Team";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Vantarra Technologies — Web Development & Software Company" },
      {
        name: "description",
        content:
          "Learn about Vantarra Technologies — a premium web development, custom software and cybersecurity company. Senior designers, engineers and security experts building products that scale.",
      },
      {
        property: "og:title",
        content: "About Vantarra Technologies — Web & Software Development Company",
      },
      {
        property: "og:description",
        content:
          "A senior team of designers, engineers and cybersecurity experts building high-performance digital products.",
      },
      { property: "og:url", content: "https://vantarra.com/about" },
    ],
    links: [{ rel: "canonical", href: "https://vantarra.com/about" }],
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
