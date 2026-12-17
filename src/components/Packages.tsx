import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ArrowLink, delay } from "@/components/ui";
import { packages } from "@/data/services";

/** The three ways to work together, side by side. Each opens its full detail page. */
export default function Packages() {
  return (
    <>
      <ol className="grid gap-4 lg:grid-cols-3 lg:gap-5">
        {packages.map((p, i) => {
          const featured = i === 1;
          return (
            <li key={p.slug} data-reveal style={delay(i * 90)}>
              <Link
                href={`/services/${p.slug}`}
                className={`group flex h-full flex-col rounded-xl border p-7 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-float md:p-9 ${featured ? "border-indigo bg-indigo text-white" : "border-hairline bg-white hover:border-peri-60"}`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className={`font-accent text-sm font-bold uppercase tracking-[0.12em] ${featured ? "text-peri-60" : "text-indigo-60"}`}>Package 0{i + 1}</span>
                  {featured && <span className="-my-1 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-indigo">Popular</span>}
                </div>
                <h3 className={`title-2 mt-6 font-head font-semibold ${featured ? "text-white" : "text-indigo"}`}>{p.name}</h3>
                <p className={`mt-2 font-medium ${featured ? "text-peri-80" : "text-peri"}`}>{p.tagline}</p>
                <p className={`mt-4 leading-7 ${featured ? "text-peri-60" : "text-muted"}`}>{p.description}</p>

                <div className={`my-7 h-px ${featured ? "bg-white/15" : "bg-hairline"}`} />

                {p.base && (
                  <p className={`mb-4 text-sm font-medium ${featured ? "text-white" : "text-indigo"}`}>Everything in {p.base.name}, plus:</p>
                )}
                <ul className="grid gap-3.5">
                  {p.features.map((f) => (
                    <li key={f.title} className="flex gap-3">
                      <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${featured ? "bg-white/15 text-white" : "bg-peri-40 text-indigo"}`}>
                        <Check aria-hidden="true" className="size-3" strokeWidth={2.5} />
                      </span>
                      <span className={featured ? "text-white" : "text-ink"}>{f.title}</span>
                    </li>
                  ))}
                </ul>

                <span className={`mt-auto flex items-center justify-between gap-4 pt-9 font-medium ${featured ? "text-white" : "text-indigo"}`}>
                  See what’s included
                  <span className={`grid size-11 place-items-center rounded-full transition-colors duration-200 ${featured ? "bg-white text-indigo group-hover:bg-peri-40" : "bg-peri-40 text-indigo group-hover:bg-indigo group-hover:text-white"}`}>
                    <ArrowRight aria-hidden="true" className="size-5 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.75} />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
      <div className="mt-6 flex flex-col items-start justify-between gap-5 rounded-xl bg-soft p-7 sm:flex-row sm:items-center md:px-9" data-reveal>
        <p className="max-w-xl text-muted">Every partnership is shaped around your brand. Tell us where you are, and we’ll send a plan and a quote.</p>
        <ArrowLink href="/contact">Get a quote</ArrowLink>
      </div>
    </>
  );
}
