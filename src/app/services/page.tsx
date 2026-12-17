import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { GlassArt, Layers } from "@/components/Glass";
import Packages from "@/components/Packages";
import { PageHero, SectionHeader } from "@/components/ui";
import { services } from "@/data/services";

export const metadata: Metadata = { title: "Services", description: "Brand identity, performance ads, film and motion, and websites from one team in Kerala." };

export default function ServicesPage() {
  return (
    <>
      <main id="main">
        <PageHero eyebrow="Services" title="One team," accent="the whole job." art={<Layers className="w-full max-md:w-64" />}>
          We start with data, set the strategy, then make everything it needs.
        </PageHero>
        <div className="shell">
          {services.map((s) => (
            <section key={s.slug} id={s.slug} className="grid gap-8 border-b border-hairline py-16 md:grid-cols-[1fr_1.2fr] md:gap-16 md:py-24">
              <div className="md:sticky md:top-28 md:self-start">
                <h2 className="display-l" data-reveal>{s.title}</h2>
                <p className="lead mt-4 max-w-md" data-reveal>{s.summary}</p>
                <div className="mt-8 max-w-md overflow-hidden rounded-lg border border-hairline bg-soft" data-reveal><GlassArt kind={s.glass} className="w-full" /></div>
              </div>
              <dl className="self-center">
                {s.items.map(([name, detail]) => (
                  <div key={name} data-reveal className="border-t border-hairline py-7 first:border-t-0"><dt className="title-3 font-head text-indigo">{name}</dt><dd className="mt-2 max-w-lg text-muted">{detail}</dd></div>
                ))}
              </dl>
            </section>
          ))}
        </div>
        <section id="packages" className="shell band">
          <SectionHeader eyebrow="Partnerships" title="Pick a starting point," accent="grow from there." />
          <Packages />
        </section>
      </main>
      <Footer />
    </>
  );
}
