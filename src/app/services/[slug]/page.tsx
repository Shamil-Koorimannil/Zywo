import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Info } from "lucide-react";
import Footer from "@/components/Footer";
import { GlassArt } from "@/components/Glass";
import { ArrowLink, PageHero, SectionHeader, delay } from "@/components/ui";
import { packages } from "@/data/services";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => packages.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = packages.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default async function PackagePage({ params }: Props) {
  const { slug } = await params;
  const i = packages.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = packages[i];
  const others = packages.filter((x) => x.slug !== slug);
  return (
    <>
      <main id="main">
        <PageHero eyebrow={`Package 0${i + 1} · ${p.tagline}`} title={p.name} art={<GlassArt kind={p.glass} className="w-full max-md:w-64" />}>
          {p.description}
          <div className="mt-8 flex flex-wrap gap-3">
            <ArrowLink href="/contact">Get a quote</ArrowLink>
            <Link href="/services#packages" className="btn btn-outline">Compare packages</Link>
          </div>
        </PageHero>

        <section className="shell band">
          <SectionHeader eyebrow="What’s included" title="Everything in" accent="this package." />
          {p.base && (
            <div className="mb-5 rounded-xl bg-soft p-7 md:p-9" data-reveal>
              <p className="font-medium text-indigo">Includes everything in {p.base.name}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.base.items.map((b) => <li key={b} className="rounded-full border border-hairline bg-white px-4 py-1.5 text-sm text-indigo">{b}</li>)}
              </ul>
            </div>
          )}
          <ul className="grid gap-5 md:grid-cols-2">
            {p.features.map((f, n) => (
              <li key={f.title} data-reveal style={delay((n % 2) * 90)} className="rounded-xl border border-hairline bg-white p-7 md:p-9">
                <div className="flex items-center gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-indigo text-white"><Check aria-hidden="true" className="size-5" strokeWidth={2} /></span>
                  <h3 className="title-3 font-head text-indigo">{f.title}</h3>
                </div>
                <ul className="mt-5 grid gap-2.5 border-t border-hairline pt-5">
                  {f.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-muted"><span aria-hidden="true" className="mt-[11px] size-1.5 shrink-0 rounded-full bg-peri" />{pt}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section className="p-2 md:p-3">
          <div className="rounded-xl bg-indigo text-white">
            <div className="shell grid gap-10 py-16 md:grid-cols-[1fr_1.3fr] md:gap-16 md:py-24">
              <div>
                <p className="eyebrow mb-3 !text-peri-60" data-reveal>What you get</p>
                <h2 className="display-l text-white" data-reveal>Why brands <span className="text-peri-80">pick this one.</span></h2>
              </div>
              <ol className="self-center">
                {p.outcomes.map((o, n) => (
                  <li key={o} data-reveal className="flex gap-5 border-t border-white/15 py-5 first:border-t-0 first:pt-0 last:pb-0">
                    <span className="font-accent text-sm font-bold text-peri-80">0{n + 1}</span>
                    <span className="text-lg leading-7">{o}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="shell pt-16 md:pt-24">
          <div className="flex gap-4 rounded-xl border border-hairline p-7 md:p-9" data-reveal>
            <Info aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-indigo-60" strokeWidth={1.75} />
            <div><h2 className="title-4 text-indigo">{p.note.title}</h2><p className="mt-2 max-w-3xl text-muted">{p.note.body}</p></div>
          </div>
        </section>

        <section className="shell band">
          <p className="eyebrow mb-6" data-reveal>Other packages</p>
          <ul className="border-t border-hairline">
            {others.map((o) => (
              <li key={o.slug} className="border-b border-hairline" data-reveal>
                <Link href={`/services/${o.slug}`} className="group grid items-center gap-x-10 gap-y-2 py-7 md:grid-cols-[1.1fr_1fr_auto]">
                  <h3 className="title-2 font-head font-semibold text-indigo transition-transform duration-300 ease-out md:group-hover:translate-x-3">{o.name}</h3>
                  <p className="max-w-md text-muted">{o.tagline}</p>
                  <span className="grid size-11 place-items-center rounded-full bg-peri-40 text-indigo transition-colors duration-200 group-hover:bg-indigo group-hover:text-white"><ArrowRight aria-hidden="true" className="size-5" strokeWidth={1.75} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
