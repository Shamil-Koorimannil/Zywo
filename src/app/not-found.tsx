import Footer from "@/components/Footer";
import { Orb } from "@/components/Glass";
import { ArrowLink, PageHero } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <main id="main">
        <PageHero eyebrow="Page not found" title="This page left" accent="no impression." art={<Orb className="w-full max-md:w-64" />}>
          <p className="mb-8">The link may be old or mistyped. The work is still here.</p>
          <ArrowLink href="/work">See our work</ArrowLink>
        </PageHero>
      </main>
      <Footer cta={false} />
    </>
  );
}
