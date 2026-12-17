import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { Panes } from "@/components/Glass";
import { PageHero, Poster, SectionHeader, delay } from "@/components/ui";
import { crafts } from "@/data/people";
import Apply from "./Apply";

export const metadata: Metadata = { title: "Careers", description: "No open roles at Zywo right now. Send your work, and we’ll write when something fits." };

/* Real pieces from the studio: what a new person would be making. */
const made: [slug: string, n: number, alt: string][] = [
  ["coolcane", 6, "Coolcane billboards in a station"],
  ["y69", 6, "A hand holding a Y69 cup"],
  ["mouzy", 2, "Mouzy Eid greeting with the mascot on a moon"],
  ["shairan-cafe", 1, "Shairan Cafe kunafa bun"],
  ["indomie", 2, "Indomie noodles served from an Easter egg"],
];

const ways = [
  ["The best idea wins", "Not the loudest voice or the oldest title. Whoever had it, the best idea gets made."],
  ["Make it, then measure it", "Every piece has a job to do. We check whether it did, and learn from the answer."],
  ["Brands people actually see", "Your work ends up on billboards, shelves and phones, not in a drawer of mock-ups."],
  ["Try the new thing", "AI film, 3D, new tools. If it could make the work better, we try it on a real brief."],
];

export default function CareersPage() {
  return (
    <>
      <main id="main">
        <PageHero eyebrow="Careers" title="No open roles," accent="still saying hello." art={<Panes className="w-full max-md:w-64" />}>
          We’re not hiring for a specific role right now. We still love meeting people who care about craft, so send us your work and we’ll write when something fits.
          <div className="mt-8"><a href="#apply" className="btn btn-primary">Send your work</a></div>
        </PageHero>

        <section className="shell band" aria-labelledby="made-title">
          <SectionHeader id="made-title" eyebrow="What you’d make" title="Work that leaves" accent="the screen." aside="A few things the team made recently, from Kerala for brands across India and the GCC." />
          <ul className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
            {made.map(([slug, n, alt], i) => (
              <li key={slug} data-reveal style={delay(i * 70)} className={`w-[62vw] shrink-0 snap-start sm:w-[40vw] md:w-auto ${i % 2 ? "md:mt-12" : ""}`}>
                <figure>
                  <div className="overflow-hidden rounded-lg"><Poster slug={slug} n={n} alt={alt} sizes="(min-width: 768px) 19vw, 62vw" /></div>
                </figure>
              </li>
            ))}
          </ul>
        </section>

        <section className="p-2 md:p-3" aria-labelledby="ways-title">
          <div className="rounded-xl bg-indigo text-white">
            <div className="shell py-16 md:py-24">
              <p className="eyebrow mb-3 !text-peri-60" data-reveal>How we work</p>
              <h2 id="ways-title" className="display-l max-w-3xl text-white" data-reveal>Small team, <span className="text-peri-80">big opinions.</span></h2>
              <dl className="mt-12 grid gap-x-12 gap-y-10 md:mt-16 md:grid-cols-2">
                {ways.map(([t, d], i) => (
                  <div key={t} data-reveal style={delay((i % 2) * 90)} className="flex gap-5 border-t border-white/15 pt-6">
                    <span className="font-accent text-sm font-bold text-peri-80">0{i + 1}</span>
                    <div><dt className="title-3 font-head text-white">{t}</dt><dd className="mt-2 max-w-md text-peri-60">{d}</dd></div>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="shell band" aria-labelledby="crafts-title">
          <SectionHeader id="crafts-title" eyebrow="Who we’d love to hear from" title="If you make things," accent="we want to see them." />
          <ul className="flex flex-wrap gap-2 md:gap-3">
            {crafts.map((c, i) => (
              <li key={c} data-reveal style={delay(i * 50)} className="rounded-full border border-hairline px-5 py-2.5 font-head text-lg font-semibold text-indigo transition-colors duration-200 hover:border-indigo hover:bg-indigo hover:text-white md:px-7 md:py-3.5 md:text-2xl">{c}</li>
            ))}
          </ul>
        </section>

        <section id="apply" className="scroll-mt-10 bg-milk">
          <div className="shell band grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
            <div>
              <p className="eyebrow mb-3">Send your work</p>
              <h2 className="display-l">Show us <span className="text-peri">what you make.</span></h2>
              <p className="lead mt-5 max-w-md">Share a link and a few lines. We read every portfolio and get in touch when a role opens that suits you. Your email app opens with it all filled in, so you can attach a CV too.</p>
            </div>
            <Apply />
          </div>
        </section>
      </main>
      <Footer cta={false} />
    </>
  );
}
