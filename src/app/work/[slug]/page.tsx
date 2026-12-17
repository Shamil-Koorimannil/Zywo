import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import Footer from "@/components/Footer";
import { Beat, Poster, delay } from "@/components/ui";
import { testimonials } from "@/data/people";
import { ClientPhoto } from "@/components/Testimonials";
import { type Work, brands, campaigns, projects } from "@/data/work";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: `${p.client}: ${p.title}`, description: p.summary, openGraph: { images: [`/work/${slug}/1-1280.webp`] } } : {};
}

function Instagram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
    </svg>
  );
}

/** One piece of work. With a link, the whole image opens the post or reel on Instagram. */
function Tile({ slug, n, work, sizes, eager = false }: { slug: string; n: number; work: Work; sizes: string; eager?: boolean }) {
  const img = <Poster slug={slug} n={n} alt={work.alt} eager={eager} sizes={sizes} className="transition-transform duration-700 ease-out group-hover:scale-[1.04]" />;
  if (!work.link) return <figure className="overflow-hidden rounded-lg">{img}</figure>;
  return (
    <a href={work.link} target="_blank" rel="noopener noreferrer" className="group relative block overflow-hidden rounded-lg outline-offset-4">
      {img}
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/0 to-ink/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
      <span aria-hidden="true" className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white/85 text-indigo backdrop-blur transition-opacity duration-300 group-hover:opacity-0">
        <Instagram className="size-[18px]" />
      </span>
      <span className="absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-between gap-2 rounded-full bg-white py-1.5 pl-4 pr-1.5 text-sm font-medium text-indigo opacity-0 shadow-float transition-[opacity,transform] duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        <span className="flex min-w-0 items-center gap-2"><Instagram className="size-4 shrink-0" />{work.reel ? "Play the reel" : "See the post"}</span>
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-indigo text-white">{work.reel ? <Play aria-hidden="true" className="size-3.5 translate-x-px fill-current" strokeWidth={0} /> : <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={2} />}</span>
      </span>
      <span className="sr-only">: {work.alt}. Opens Instagram in a new tab.</span>
    </a>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const brand = brands.find((b) => b.slug === slug);
  // Campaigns lead to campaigns, brands to brands.
  const group = brand ? brands : campaigns;
  const next = group[(group.findIndex((x) => x.slug === slug) + 1) % group.length];
  const quote = testimonials.find((t) => t.logo === (brand?.logo ?? brands.find((b) => b.client === p.client)?.logo));
  const related = brand ? campaigns.filter((c) => c.client === p.client) : projects.filter((x) => x.client === p.client && x.slug !== slug);

  return (
    <>
      <main id="main">
        <div className="p-2 md:p-3">
          <header className="rounded-xl bg-soft">
            <div className="shell grid items-end gap-10 pb-10 pt-32 md:grid-cols-[1.3fr_1fr] md:pb-16 md:pt-36">
              <div className="self-center">
                <p className="eyebrow mb-4">{brand ? "Works" : `Campaign for ${p.client}`}</p>
                <Beat as="h1" title={brand ? p.client : p.title} accent={brand && `${p.title}.`} className={brand ? "display-l" : "display-xl"} />
                <p className="lead mt-6 max-w-lg">{p.summary}</p>
                <ul aria-label="Scope" className="mt-8 flex flex-wrap gap-2">
                  {p.scope.map((s) => <li key={s} className="rounded-full border border-hairline bg-white px-4 py-2 text-sm font-medium text-indigo">{s}</li>)}
                </ul>
              </div>
              {brand ? (
                <div className="grid aspect-[16/10] place-items-center rounded-lg border border-hairline bg-white p-10 md:aspect-[4/3]">
                  <img src={`/clients/${brand.logo}.webp`} alt={`${p.client} logo`} className="max-h-36 max-w-[70%] object-contain md:max-h-44" />
                </div>
              ) : (
                <div className="w-full max-w-md justify-self-end"><Tile slug={slug} n={1} work={p.images[0]} eager sizes="(min-width: 768px) 28rem, 92vw" /></div>
              )}
            </div>
          </header>
        </div>

        {p.story && (
          <div className="shell grid gap-10 pt-16 md:grid-cols-3 md:gap-12 md:pt-24">
            {p.story.map(({ heading, body }) => (
              <section key={heading} data-reveal className="border-t border-hairline pt-6"><h2 className="title-2">{heading}</h2><p className="mt-4 text-muted">{body}</p></section>
            ))}
          </div>
        )}

        <section aria-labelledby="gallery-title" className="shell band">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10">
            <h2 id="gallery-title" className="title-2">{brand ? "The work" : "More from the campaign"}</h2>
            {p.images.some((im) => im.link) && <p className="flex items-center gap-2 text-[15px] text-muted"><Instagram className="size-4 text-indigo-60" />Tap a piece to open it on Instagram</p>}
          </div>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4">
            {(brand ? p.images.map((im, i) => [im, i + 1] as const) : p.images.slice(1).map((im, i) => [im, i + 2] as const)).map(([im, n], i) => (
              <li key={im.alt} data-reveal style={delay((i % 4) * 70)}>
                <Tile slug={slug} n={n} work={im} eager={brand && i < 4} sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 46vw" />
              </li>
            ))}
          </ul>
        </section>

        {quote && (
          <section aria-label="Client testimonial" className="shell pt-16 md:pt-28">
            <figure data-reveal className="border-t border-hairline pt-10">
              <blockquote className="max-w-[54rem] font-head text-[clamp(1.375rem,2.1vw,2.25rem)] font-semibold leading-[1.28] text-indigo">“{quote.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-4"><ClientPhoto {...quote} /><span><span className="block font-medium text-indigo">{quote.name}</span><span className="block text-[15px] text-muted">{quote.role}</span></span></figcaption>
            </figure>
          </section>
        )}

        {related.length > 0 && (
          <section className="shell pt-16 md:pt-24">
            <h2 className="title-2 mb-6">{brand ? `${p.client} campaigns` : `More for ${p.client}`}</h2>
            <ul className="grid gap-3 md:grid-cols-2 md:gap-5">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/work/${r.slug}`} className="group flex items-center gap-5 rounded-lg border border-hairline bg-diagonal p-3 pr-6 transition-colors duration-200 hover:border-peri-60">
                    <span className="w-20 shrink-0 md:w-24"><Poster slug={r.slug} n={1} alt="" sizes="96px" className="rounded-sm" /></span>
                    <span className="min-w-0 flex-1"><span className="block font-head text-xl font-semibold text-indigo">{r.title}</span><span className="mt-1 block text-[15px] text-muted">{r.kind}</span></span>
                    <ArrowRight aria-hidden="true" className="size-5 shrink-0 text-indigo" strokeWidth={1.75} />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-label={brand ? "Next brand" : "Next campaign"} className="shell pb-10 pt-16 md:pt-24">
          <Link href={`/work/${next.slug}`} className="group flex items-end justify-between gap-6 border-t border-hairline pt-8">
            <span><span className="eyebrow block">{brand ? "Next brand" : "Next campaign"}</span><span className="display-l mt-3 block font-head font-bold text-indigo">{brand ? next.client : next.title}</span><span className="lead mt-2 block">{brand ? next.title : next.client}</span></span>
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-peri-40 text-indigo transition-colors duration-200 group-hover:bg-indigo group-hover:text-white"><ArrowRight aria-hidden="true" className="size-6" strokeWidth={1.75} /></span>
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
