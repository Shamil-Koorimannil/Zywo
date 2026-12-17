"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Lockup } from "./Logo";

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

      <div id="menu" hidden={!open} className="fixed inset-0 z-40 overflow-y-auto bg-soft px-6 pb-8 pt-28 lg:hidden">
        <nav aria-label="Menu" className="grid">
          {[["/", "Home"], ...links].map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={href === "/" ? (pathname === "/" ? "page" : undefined) : current(href)} className="border-b border-hairline py-3 font-head text-[2.25rem] font-bold leading-tight text-indigo aria-[current=page]:text-peri">{label}</Link>
          ))}
        </nav>
        <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-primary mt-8 w-full">Start a project <ArrowRight aria-hidden="true" className="size-[18px]" strokeWidth={1.75} /></Link>
      </div>
    </>
  );
}
