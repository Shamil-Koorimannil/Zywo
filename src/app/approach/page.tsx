import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { Ribbon } from "@/components/Glass";
import Testimonials from "@/components/Testimonials";
import { PageHero } from "@/components/ui";
import { steps } from "@/data/services";

export const metadata: Metadata = { title: "Approach", description: "How Zywo works: read the data, set the strategy, define the look, then launch and measure." };

export default function ApproachPage() {
  return (
    <>
      <main id="main">
        <PageHero eyebrow="Approach" title="Think first," accent="then make." art={<Ribbon className="w-full max-md:-mx-5 max-md:w-[calc(100%+2.5rem)] max-md:max-w-none" />}>
          We start with data, use it to set the strategy, and turn that strategy into work you can measure.
        </PageHero>
        <ol className="shell band">
          {steps.map(({ title, detail }, i) => (
            <li key={title} data-reveal className="grid gap-4 border-t border-hairline py-10 md:grid-cols-[1fr_2fr_2fr] md:items-baseline md:gap-10 md:py-16">
              <span className="numeral">0{i + 1}.</span><h2 className="display-l">{title}</h2><p className="lead max-w-md">{detail}</p>
            </li>
          ))}
        </ol>
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
