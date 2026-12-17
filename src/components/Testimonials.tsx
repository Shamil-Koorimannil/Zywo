"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { testimonials } from "@/data/people";

export function ClientPhoto({ photo, logo, size = 52 }: { photo?: string; logo: string; size?: number }) {
  return photo
    ? <img src={`/people/${photo}.webp`} alt="" width={size} height={size} loading="lazy" style={{ width: size, height: size }} className="shrink-0 rounded-full object-cover" />
    : <span style={{ width: size, height: size }} className="grid shrink-0 place-items-center rounded-full border border-hairline bg-white"><img src={`/clients/${logo}.webp`} alt="" loading="lazy" className="max-h-[62%] max-w-[62%] object-contain" /></span>;
}

type T = (typeof testimonials)[number];

function Card({ t }: { t: T }) {
  return (
    <figure className="flex h-full w-[19rem] flex-col rounded-xl bg-white/[0.06] p-6 ring-1 ring-white/10 transition-colors duration-300 hover:bg-white/[0.1] sm:w-[24rem] md:p-7">
      <blockquote className="font-head text-lg font-medium leading-[1.45] text-white md:text-[1.1875rem]">
        <span aria-hidden="true" className="text-peri-60">“</span>{t.quote}<span aria-hidden="true" className="text-peri-60">”</span>
      </blockquote>
      <figcaption className="mt-auto flex items-center gap-3 pt-6">
        <ClientPhoto photo={t.photo} logo={t.logo} size={44} />
        <span className="min-w-0 flex-1 text-[15px] leading-5">
          <span className="block font-medium text-white">{t.name}</span>
          <span className="line-clamp-2 block text-sm text-peri-60">{t.role}</span>
        </span>
        <span className="grid h-10 w-14 shrink-0 place-items-center rounded-md bg-white p-1.5">
          <img src={`/clients/${t.logo}.webp`} alt="" loading="lazy" className="h-auto max-h-7 w-auto max-w-[44px] object-contain" />
        </span>
      </figcaption>
    </figure>
  );
}

function Row({ items, reverse, label }: { items: T[]; reverse?: boolean; label: string }) {
  return (
    <div className="marquee-wrap overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto motion-reduce:[mask-image:none]">
      <div className={`marquee flex w-max motion-reduce:px-5 md:motion-reduce:px-10 ${reverse ? "[animation-direction:reverse]" : ""}`} style={{ animationDuration: "110s" }}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined} aria-label={copy ? undefined : label} className={`flex gap-4 pr-4 md:gap-5 md:pr-5 ${copy ? "motion-reduce:hidden" : ""}`}>
            {items.map((t) => <li key={t.name} className="shrink-0"><Card t={t} /></li>)}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** Client quotes drifting past in two rows. Hover or the pause button stops them. */
export default function Testimonials() {
  const [paused, setPaused] = useState(false);
  const top = testimonials.filter((_, i) => i % 2 === 0);
  const bottom = testimonials.filter((_, i) => i % 2 === 1);

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="p-2 md:p-3">
      <div className={`overflow-hidden rounded-xl bg-indigo py-20 md:py-28 ${paused ? "[&_.marquee]:[animation-play-state:paused]" : ""}`}>
        <header className="shell mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
          <div>
            <p className="eyebrow mb-4 text-peri-60">Testimonials</p>
            <h2 id="testimonials-title" className="display-l text-white">
              What clients <span className="text-peri-60">say about us.</span>
            </h2>
          </div>
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play testimonials" : "Pause testimonials"}
            className="grid size-12 shrink-0 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition-colors duration-200 hover:bg-white hover:text-indigo motion-reduce:hidden">
            {paused ? <Play aria-hidden="true" className="size-5" strokeWidth={1.75} /> : <Pause aria-hidden="true" className="size-5" strokeWidth={1.75} />}
          </button>
        </header>
        <div className="grid gap-4 md:gap-5">
          <Row items={top} label="Client testimonials" />
          <Row items={bottom} reverse label="More client testimonials" />
        </div>
      </div>
    </section>
  );
}
