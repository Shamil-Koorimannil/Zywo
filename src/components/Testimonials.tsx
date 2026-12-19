"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { testimonials } from "@/data/people";

export function ClientPhoto({ photo, logo, size = 52 }: { photo?: string; logo: string; size?: number }) {
  return photo
    ? <img src={`/people/${photo}.webp`} alt="" width={size} height={size} loading="lazy" style={{ width: size, height: size }} className="shrink-0 rounded-full object-cover" />
    : <span style={{ width: size, height: size }} className="grid shrink-0 place-items-center rounded-full border border-hairline bg-white"><img src={`/clients/${logo}.webp`} alt="" loading="lazy" className="max-h-[62%] max-w-[62%] object-contain" /></span>;
}

type T = (typeof testimonials)[number];

/* Work we made for the client, shown beside their words. Clients without artwork here get their logo. */
const artwork: Record<string, string> = { mouzy: "mouzy", coolcane: "coolcane", lamar: "lamar", edhwi: "edhwi", y69: "y69", trace: "trace" };

/* Card size by distance from the open card. Written out in full so Tailwind keeps every class. */
const sizes = [
  "w-[calc(100%-4.5rem)] h-full mx-1 sm:w-[34rem] sm:mx-1.5 lg:w-[46rem]",
  "w-6 h-[72%] mx-1 sm:w-20 sm:mx-1.5 lg:w-28",
  "w-0 h-[56%] mx-0 opacity-0 sm:w-14 sm:mx-1.5 sm:opacity-100 lg:w-20",
  "w-0 h-[42%] mx-0 opacity-0 lg:w-14 lg:mx-1.5 lg:opacity-100",
  "w-0 h-[30%] mx-0 opacity-0",
];

const AUTOPLAY_MS = 6500;

function Visual({ t }: { t: T }) {
  const art = artwork[t.logo];
  return art
    ? <img src={`/work/${art}/1-640.webp`} srcSet={`/work/${art}/1-640.webp 640w, /work/${art}/1-1280.webp 1280w`} sizes="(min-width: 1024px) 20rem, 50vw" alt="" loading="lazy" decoding="async" className="size-full object-cover" />
    : <span className="grid size-full place-items-center bg-gradient-to-b from-peri-40 to-peri-60"><span className="grid w-[78%] max-w-[10rem] place-items-center rounded-lg bg-white p-[12%]"><img src={`/clients/${t.logo}.webp`} alt="" loading="lazy" className="h-auto max-h-16 w-full object-contain" /></span></span>;
}

/** Client quotes as a row of cards. The middle one opens to show the quote; the rest wait at its sides. */
export default function Testimonials() {
  const n = testimonials.length;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [still, setStill] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const running = playing && !hovered && !still;
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % n), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [running, active, n]);

  const go = (i: number) => setActive(((i % n) + n) % n);
  const half = Math.floor(n / 2);

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" aria-roledescription="carousel" className="p-2 md:p-3">
      <div
        className="overflow-hidden rounded-xl pb-12 pt-20 md:pb-16 md:pt-28"
        style={{ background: "radial-gradient(55% 45% at 85% 78%, #CAD7FF 0%, rgba(202,215,255,0) 70%), radial-gradient(45% 40% at 8% 92%, #EFFCFF 0%, rgba(239,252,255,0) 70%), linear-gradient(180deg, #2A3276 0%, #454D94 30%, #8C90DE 62%, #CAD7FF 86%, #E6F4FF 100%)" }}
      >
        <header className="shell mb-10 text-center md:mb-14">
          <p className="eyebrow mb-4 !text-peri-60">Testimonials</p>
          <h2 id="testimonials-title" className="display-l text-white">
            What clients <span className="text-peri-60">say about us.</span>
          </h2>
        </header>

        <div
          ref={stage}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setHovered(true)}
          onBlurCapture={(e) => { if (!stage.current?.contains(e.relatedTarget as Node)) setHovered(false); }}
          onKeyDown={(e) => { if (e.key === "ArrowRight") go(active + 1); if (e.key === "ArrowLeft") go(active - 1); }}
          aria-live={running ? "off" : "polite"}
          className="flex h-[28rem] items-center justify-center px-5 sm:h-[25rem] lg:h-[27rem]"
        >
          {testimonials.map((t, i) => {
            const d = ((i - active + n + half) % n) - half;
            const dist = Math.min(Math.abs(d), sizes.length - 1);
            const on = d === 0;
            return (
              <div
                key={t.name}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}`}
                aria-hidden={!on || undefined}
                style={{ order: d + half }}
                className={`relative shrink-0 overflow-hidden rounded-xl bg-white shadow-[0_24px_60px_-28px_rgba(42,50,118,0.55)] transition-[width,height,margin,opacity] duration-500 ease-[cubic-bezier(.22,.8,.24,1)] ${sizes[dist]}`}
              >
                {/* The picture fills a waiting card and moves to the side of the open one. */}
                <div className={`absolute overflow-hidden transition-[inset,border-radius] duration-500 ease-[cubic-bezier(.22,.8,.24,1)] ${on ? "inset-x-3 top-3 h-32 rounded-lg sm:inset-y-3 sm:left-[58%] sm:h-auto" : "inset-0 rounded-xl"}`}>
                  <Visual t={t} />
                </div>

                {on ? (
                  <figure className="paper-line absolute inset-x-0 bottom-0 top-[8.75rem] flex flex-col px-5 pb-5 pt-2 sm:inset-y-0 sm:right-[42%] sm:top-0 sm:p-7 lg:p-9">
                    <img src={`/clients/${t.logo}.webp`} alt="" loading="lazy" className="hidden h-8 w-auto max-w-[6rem] self-start object-contain sm:block" />
                    <blockquote className="font-head text-[1.0625rem] font-medium leading-[1.45] text-indigo sm:mt-auto sm:text-lg lg:text-[1.375rem]">
                      “{t.quote}”
                    </blockquote>
                    <figcaption className="mt-auto flex items-center gap-3 pt-5">
                      <ClientPhoto photo={t.photo} logo={t.logo} size={40} />
                      <span className="min-w-0 text-[15px] leading-5">
                        <span className="block font-medium text-indigo">{t.name}</span>
                        <span className="block text-sm text-muted">{t.role}</span>
                      </span>
                    </figcaption>
                  </figure>
                ) : (
                  <button
                    type="button"
                    tabIndex={Math.abs(d) <= 2 ? 0 : -1}
                    onClick={() => go(i)}
                    aria-label={`Show what ${t.name} said`}
                    className="absolute inset-0 rounded-xl ring-inset ring-white/0 transition-shadow duration-200 hover:ring-2 hover:ring-white/70"
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="shell mt-8 flex items-center justify-center gap-2 sm:gap-3 md:mt-10">
          <button type="button" onClick={() => go(active - 1)} aria-label="Previous testimonial" className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-indigo shadow-sm transition-colors duration-200 hover:bg-indigo hover:text-white">
            <ArrowLeft aria-hidden="true" className="size-5" strokeWidth={1.75} />
          </button>
          <ol className="flex items-center gap-0.5" aria-label="Choose a testimonial">
            {testimonials.map((t, i) => (
              <li key={t.name}>
                <button type="button" onClick={() => go(i)} aria-label={`Testimonial from ${t.name}`} aria-current={i === active || undefined} className="grid h-11 w-3.5 place-items-center sm:w-5">
                  <span className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 ${i === active ? "w-3.5 bg-indigo sm:w-5" : "w-1.5 bg-indigo/30"}`} />
                </button>
              </li>
            ))}
          </ol>
          <button type="button" onClick={() => go(active + 1)} aria-label="Next testimonial" className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-indigo shadow-sm transition-colors duration-200 hover:bg-indigo hover:text-white">
            <ArrowRight aria-hidden="true" className="size-5" strokeWidth={1.75} />
          </button>
          <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? "Stop changing testimonials" : "Change testimonials automatically"} className="grid size-11 shrink-0 place-items-center rounded-full bg-indigo sm:ml-2 text-white transition-colors duration-200 hover:bg-indigo-80 motion-reduce:hidden">
            {playing ? <Pause aria-hidden="true" className="size-[18px]" strokeWidth={1.75} /> : <Play aria-hidden="true" className="size-[18px]" strokeWidth={1.75} />}
          </button>
        </div>
      </div>
    </section>
  );
}
