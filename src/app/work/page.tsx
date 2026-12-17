import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import Footer from "@/components/Footer";
import { Panes } from "@/components/Glass";
import Testimonials from "@/components/Testimonials";
import { PageHero, Poster, SectionHeader } from "@/components/ui";
import { clients } from "@/data/people";
import { brands, campaigns } from "@/data/work";
import BrandIndex from "./BrandIndex";

export const metadata: Metadata = { title: "Work", description: "Campaigns and brand work by Zywo for Coolcane, Mouzy, Lamar, Indomie, Y69, Shairan Cafe, Edhwi, Trace and more." };

const shown = new Set(brands.map((b) => b.logo));
const others = clients.filter(([id]) => !shown.has(id));

export default function WorkPage() {
  return (
    <>
      <main id="main">
        <PageHero eyebrow="Work" title="Made to be" accent="remembered." art={<Panes className="w-full max-md:w-64" />}>
          Big ideas told as campaigns, and everyday work for the brands behind them.
          <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-3">
            {[["#campaigns", "Campaigns"], ["#works", "Works by brand"]].map(([href, label]) => (
              <a key={label} href={href} className="btn btn-outline">{label} <ArrowDown aria-hidden="true" className="size-4" strokeWidth={1.75} /></a>
            ))}
          </nav>
        </PageHero>

        <section id="campaigns" className="shell band scroll-mt-10">
          <SectionHeader eyebrow="Campaigns" title="One idea," accent="told everywhere." aside="Each campaign starts with a single line, then runs across posters, film and outdoor." />
          <ul className="grid gap-5 lg:grid-cols-2">
            {campaigns.map((p, i) => (
              <li key={p.slug} data-reveal>
                <Link href={`/work/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-xl border border-hairline bg-diagonal transition-colors duration-200 hover:border-peri-60">
                  <span className="grid grid-cols-3 items-start gap-2 p-4 pb-0 md:gap-3 md:p-6 md:pb-0">
                    {[2, 1, 3].map((n) => (
                      <Poster key={n} slug={p.slug} n={n} alt={p.images[n - 1].alt} eager={i < 2} sizes="(min-width: 1024px) 15vw, 30vw" className={`rounded-sm transition-transform duration-500 ease-out md:rounded-md ${n === 1 ? "group-hover:-translate-y-1.5" : "mt-4 group-hover:translate-y-1 md:mt-8"}`} />
                    ))}
                  </span>
                  <span className="mt-auto flex items-end justify-between gap-6 p-5 pt-7 md:p-8">
                    <span>
                      <span className="block text-[15px] text-muted">{p.client}</span>
                      <h3 className="title-1 mt-1">{p.title}</h3>
                      <span className="mt-3 block max-w-md text-muted">{p.summary}</span>
                    </span>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-indigo text-white transition-colors duration-200 group-hover:bg-indigo-80"><ArrowRight aria-hidden="true" className="size-5" strokeWidth={1.75} /></span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="works" className="scroll-mt-0 bg-milk">
          <div className="shell band">
            <SectionHeader eyebrow="Works" title="Everyday work," accent="brand by brand." aside="Packaging, posts, reels and posters. Open a brand to see everything." />
            <BrandIndex brands={brands} />
          </div>
        </section>

        <section className="shell band" aria-labelledby="more-brands">
          <h2 id="more-brands" className="title-2 mb-8">More brands we work with</h2>
          <ul className="grid grid-cols-3 gap-2 md:grid-cols-4 md:gap-3 xl:grid-cols-6">
            {others.map(([id, name, w, h]) => (
              <li key={id} className="grid h-24 place-items-center rounded-md border border-hairline p-4 md:h-32 md:p-6"><img src={`/clients/${id}.webp`} alt={name} width={w} height={h} loading="lazy" className="h-auto max-h-14 w-auto max-w-full object-contain md:max-h-20" /></li>
            ))}
          </ul>
        </section>
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
