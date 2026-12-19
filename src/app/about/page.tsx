import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { Orb } from "@/components/Glass";
import Team from "@/components/Team";
import { ArrowLink, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "About", description: "Meet the Zywo team and learn how we bring research, creative production and technology together." };

const principles = [
  ["Start with research", "We study how customers search, what they value, and where competitors leave room for something different."],
  ["Make it memorable", "We bring the strategy to life through distinctive identities, motion and film."],
  ["Build for growth", "We connect campaigns to fast websites and clear customer journeys that grow with you."],
  ["Stay recognisable", "A clear identity and a consistent experience help people know you as you expand."],
];

export default function AboutPage() {
  return (
    <>
      <main id="main">
        <PageHero eyebrow="About" title="Every impression" accent="matters." art={<Orb className="w-full max-md:w-64" />}>
          Zywo is an independent advertising agency in Kerala. Our strategists, designers, filmmakers and engineers work together with brands across India and the GCC.
        </PageHero>
        <section className="shell band grid gap-10 md:grid-cols-2 md:items-center md:gap-20">
          <figure data-reveal>
            <img src="/crew/founder.webp" alt="Rayan Hany, founder of Zywo" width={1279} height={1280} loading="lazy" className="w-full rounded-lg" />
            <figcaption className="mt-4"><span className="title-4 font-head text-indigo">Rayan Hany</span><span className="block text-muted">Founder & CEO</span></figcaption>
          </figure>
          <div>
            <h2 className="display-l" data-reveal>How Zywo <span className="accent">began</span></h2>
            <div className="lead mt-6 grid max-w-xl gap-4" data-reveal>
              <p>At a business conference in 2024, Rayan met entrepreneurs whose products were hard to discover. Generic templates and disconnected campaigns kept good businesses invisible.</p>
              <p>Zywo grew out of that. Research, creative direction and production sit in one team, so your brand, campaign and website work toward the same goal.</p>
            </div>
            <blockquote className="title-2 mt-10 max-w-xl font-head font-semibold text-indigo" data-reveal>
              <p>“The world’s attention span is shrinking every day. To make your brand memorable, you need to think different. Because{" "}
                <a href="https://www.instagram.com/explore/tags/every_impression_matters/" target="_blank" rel="noopener noreferrer" className="text-peri underline decoration-2 underline-offset-4 transition-colors hover:text-indigo">#every_impression_matters</a>.”</p>
            </blockquote>
            <div className="mt-8" data-reveal><ArrowLink href="/rayan-hany" variant="link">Meet Rayan</ArrowLink></div>
          </div>
        </section>
        <section className="bg-milk">
          <div className="shell band">
            <h2 className="display-l mb-12" data-reveal>What we <span className="accent">hold on to.</span></h2>
            <dl className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {principles.map(([t, d]) => <div key={t} data-reveal className="border-t border-peri-60 pt-5"><dt className="title-3 font-head text-indigo">{t}</dt><dd className="mt-3 text-muted">{d}</dd></div>)}
            </dl>
          </div>
        </section>
        <Team />
      </main>
      <Footer />
    </>
  );
}
