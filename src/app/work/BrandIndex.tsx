"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Poster } from "@/components/ui";
import type { Brand } from "@/data/work";

/* Where each card of the fanned stack sits: back-left, back-right, front. */
const fan = [
  "translate(-50%, -50%) translateX(-46%) translateY(3%) rotate(-8deg)",
  "translate(-50%, -50%) translateX(46%) translateY(3%) rotate(7deg)",
  "translate(-50%, -50%) rotate(-1.5deg)",
];
const folded = "translate(-50%, -46%) rotate(0deg) scale(0.86)";

/** Brands as a big index. Hovering or focusing a name fans its work out beside the list. */
export default function BrandIndex({ brands }: { brands: Brand[] }) {
  const [active, setActive] = useState(0);
  const b = brands[active];

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
      <ol className="border-t border-hairline">
        {brands.map((brand, i) => {
          const on = i === active;
          return (
            <li key={brand.slug} className="border-b border-hairline">
              <Link
                href={`/work/${brand.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-current={on ? "true" : undefined}
                className="group flex items-center gap-4 py-5 md:gap-6 md:py-6"
              >
                <span aria-hidden="true" className={`w-7 font-head text-sm font-semibold transition-colors duration-300 ${on ? "text-indigo" : "text-peri-80"}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0 flex-1">
                  <span className={`block font-head text-3xl font-semibold leading-tight transition-[color,transform] duration-300 ease-out md:text-[2.75rem] ${on ? "text-indigo lg:translate-x-2" : "text-indigo lg:text-indigo-60"}`}>{brand.client}</span>
                  <span className="mt-1 block text-[15px] text-muted">{brand.kind}</span>
                </span>
                <span className={`grid size-11 shrink-0 place-items-center rounded-full transition-[background-color,color,transform] duration-300 ${on ? "bg-indigo text-white lg:rotate-0" : "bg-peri-40 text-indigo lg:-rotate-45"}`}>
                  <ArrowRight aria-hidden="true" className="size-5" strokeWidth={1.75} />
                </span>
              </Link>

              {/* Phones and tablets: the brand's work as a swipeable strip under its name. */}
              <ul aria-label={`Work for ${brand.client}`} className="-mx-5 mb-6 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 md:scroll-px-10 [scrollbar-width:none] md:-mx-10 md:px-10 lg:hidden [&::-webkit-scrollbar]:hidden">
                {brand.images.slice(0, 4).map((im, n) => (
                  <li key={im.alt} className="w-[44vw] shrink-0 snap-start overflow-hidden rounded-md sm:w-[30vw]">
                    <Link href={`/work/${brand.slug}`} tabIndex={-1}>
                      <Poster slug={brand.slug} n={n + 1} alt={im.alt} sizes="(min-width: 640px) 30vw, 44vw" />
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>

      {/* Desktop: the fanned stack for the brand in focus. */}
      <div className="max-lg:hidden">
        <Link href={`/work/${b.slug}`} tabIndex={-1} aria-hidden="true" className="group sticky top-28 block overflow-hidden rounded-xl bg-white ring-1 ring-hairline">
          <div className="relative h-[34rem] overflow-hidden bg-diagonal">
            {brands.map((brand, i) =>
              [2, 3, 1].map((n, k) => (
                <div
                  key={`${brand.slug}-${n}`}
                  className="absolute left-1/2 top-1/2 w-[42%] overflow-hidden rounded-lg shadow-[0_24px_48px_-16px_rgba(42,50,118,0.4)] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.2,0.7,0.1,1)]"
                  style={{
                    transform: i === active ? fan[k] : folded,
                    opacity: i === active ? 1 : 0,
                    transitionDelay: i === active ? `${k * 60}ms` : "0ms",
                    zIndex: k + 1,
                  }}
                >
                  <Poster slug={brand.slug} n={n} alt="" sizes="22vw" eager={i === 0} />
                </div>
              )),
            )}
            <span className="absolute left-5 top-5 z-10 grid h-12 w-20 place-items-center rounded-md bg-white p-2 shadow-sm">
              <img src={`/clients/${b.logo}.webp`} alt="" className="h-auto max-h-8 w-auto max-w-[60px] object-contain" />
            </span>
          </div>
          <div className="flex items-center justify-between gap-6 border-t border-hairline p-6">
            <div className="min-w-0">
              <p className="truncate font-head text-xl font-semibold text-indigo">{b.title}</p>
              <p className="mt-1 text-[15px] text-muted">See all the work for {b.client}</p>
            </div>
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-indigo text-white transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              <ArrowUpRight aria-hidden="true" className="size-5" strokeWidth={1.75} />
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}
