import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { TrustBar } from "@/components/site/TrustBar";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Portfolio } from "@/components/site/Portfolio";
import { Portfolio3D } from "@/components/site/Portfolio3D";
import { Process } from "@/components/site/Process";
import { Technologies } from "@/components/site/Technologies";
import { Compare } from "@/components/site/Compare";
import { Testimonials } from "@/components/site/Testimonials";
import { FAQ } from "@/components/site/FAQ";
import { Planner } from "@/components/site/Planner";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <Portfolio />
        <Portfolio3D />
        <Process />
        <Technologies />
        <Compare />
        <Testimonials />
        <FAQ />
        <Planner />
      </main>
      <Footer />
    </>
  );
}
