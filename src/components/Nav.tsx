"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { contactEmail } from "@/data/contact";
import { Lockup } from "./Logo";
import Socials from "./Socials";

const links = [["/work", "Work"], ["/services", "Services"], ["/approach", "Approach"], ["/about", "About"], ["/careers", "Careers"]];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [state, setState] = useState({ solid: false, hidden: false });
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY, down = y > last + 4, up = y < last - 4;
      if (down || up || y < 40) setState((s) => {
        const next = { solid: y > 40, hidden: y > 400 && (down || (!up && s.hidden)) };
        return next.solid === s.solid && next.hidden === s.hidden ? s : next;
      });
      if (down || up) last = y;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    dispatchEvent(new CustomEvent("zywo:lock", { detail: open }));
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    addEventListener("keydown", onKey);
    return () => { removeEventListener("keydown", onKey); document.documentElement.style.overflow = ""; };
  }, [open]);

  const current = (href: string) => (pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 px-4 pt-4 transition-transform duration-300 focus-within:translate-y-0 md:px-6 md:pt-6 ${state.hidden && !open ? "-translate-y-[120%]" : ""}`}>
        <div className={`flex h-14 items-center justify-between rounded-full border pl-5 pr-1.5 transition-colors duration-200 ${state.solid || open ? "border-hairline bg-white" : "border-transparent"}`}>
          <Link href="/" aria-label="Zywo home" className="text-indigo"><Lockup className="h-[33px] w-auto" /></Link>
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {links.map(([href, label]) => (
              <Link key={href} href={href} aria-current={current(href)} className="rounded-full px-4 py-2 text-[15px] font-medium text-indigo transition-colors duration-200 hover:bg-peri-40 aria-[current=page]:bg-peri-40">{label}</Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/contact" className="btn btn-primary !py-3 max-sm:hidden">Start a project</Link>
            <button ref={toggle} type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)} className="btn btn-secondary !px-5 lg:hidden">{open ? "Close" : "Explore"}</button>
          </div>
        </div>
      </header>

      {/* Mobile menu: an indigo sheet that opens as a circle from the Explore button, links rise in one by one. */}
      <div id="menu" inert={!open} aria-hidden={!open}
        className={`fixed inset-0 z-40 overflow-y-auto bg-indigo text-white transition-[clip-path,visibility] duration-700 ease-[cubic-bezier(0.7,0,0.2,1)] motion-reduce:transition-none lg:hidden ${open ? "visible [clip-path:circle(150%_at_calc(100%-3.5rem)_2.75rem)]" : "invisible [clip-path:circle(0%_at_calc(100%-3.5rem)_2.75rem)]"}`}>
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-24 size-72 rounded-full bg-peri/40 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-20 bottom-10 size-64 rounded-full bg-indigo-60/60 blur-3xl" />
        <div className="relative flex min-h-full flex-col px-6 pb-8 pt-24">
          <nav aria-label="Menu">
            <ol className="grid">
              {[["/", "Home"], ...links, ["/contact", "Contact"]].map(([href, label], i) => {
                const here = href === "/" ? (pathname === "/" ? "page" : undefined) : current(href);
                return (
                  <li key={href} style={{ transitionDelay: open ? `${150 + i * 50}ms` : "0ms" }}
                    className={`border-b border-white/10 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
                    <Link href={href} onClick={() => setOpen(false)} aria-current={here}
                      className="group flex items-center gap-4 py-2.5 aria-[current=page]:text-peri-60">
                      <span aria-hidden="true" className="w-6 font-accent text-xs font-bold text-peri-60">{String(i + 1).padStart(2, "0")}</span>
                      <span className="flex-1 font-head text-[2.1rem] font-bold leading-tight text-white transition-transform duration-300 group-hover:translate-x-1.5 group-aria-[current=page]:text-peri-60">{label}</span>
                      {here ? (
                        <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-peri-60">You’re here</span>
                      ) : (
                        <ArrowUpRight aria-hidden="true" className="size-5 text-white/40 transition-all duration-300 group-hover:rotate-45 group-hover:text-white" strokeWidth={1.75} />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ol>
          </nav>

          <div style={{ transitionDelay: open ? "500ms" : "0ms" }}
            className={`mt-auto pt-10 transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
            <p className="font-accent text-xs font-bold uppercase tracking-[0.14em] text-peri-60">Say hello</p>
            <a href={`mailto:${contactEmail}`} className="mt-2 inline-block font-head text-xl font-semibold text-white underline decoration-white/30 underline-offset-4">{contactEmail}</a>
            <Socials tone="dark" className="mt-5" />
          </div>
        </div>
      </div>
    </>
  );
}
