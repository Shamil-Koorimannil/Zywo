import Clients from "@/components/Clients";
import FeaturedWork from "@/components/FeaturedWork";
import Footer from "@/components/Footer";
import Packages from "@/components/Packages";
import ServiceCards from "@/components/ServiceCards";
import Stage from "@/components/stage/Stage";
import Statement from "@/components/Statement";
import Steps from "@/components/Steps";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";
import { SectionHeader } from "@/components/ui";

export default function Home() {
  return (
    <>
      <main id="main">
        <Stage />
        <Statement />
        <FeaturedWork />
        <ServiceCards />
        <Clients />
        <section id="approach" className="shell band">
          <SectionHeader eyebrow="Approach" title="From data" accent="to remembered." aside="Four steps, always in this order." />
          <Steps />
        </section>
        <section id="packages" className="shell pb-16 md:pb-24">
          <SectionHeader eyebrow="Partnerships" title="Pick a starting point," accent="grow from there." />
          <Packages />
        </section>
        <Testimonials />
        <Team />
      </main>
      <Footer />
    </>
  );
}
