"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";

const landingLinks = [
  { label: "Selected Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Approach", href: "#approach" },
  { label: "About", href: "#about" },
  { label: "Team", href: "#team" },
  { label: "Contact", href: "#contact" },
];

const pageLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Approach", href: "/approach" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isLandingPage = pathname === "/";

  useEffect(() => {
    if (!isLandingPage) return;

    const sections = landingLinks.flatMap(({ href }) => {
      const element = document.getElementById(href.slice(1));
      return element ? [{ href, element }] : [];
    });
    let frame = 0;

    function update() {
      frame = 0;
      const readingLine = Math.max(96, window.innerHeight * 0.24);
      const current = sections.find(({ element }) => {
        const { top, bottom } = element.getBoundingClientRect();
        return top <= readingLine && bottom > readingLine;
      });
      setActiveSection(current?.href ?? "");
      setScrolled(window.scrollY > 30);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    sections.forEach(({ element }) => observer.observe(element));
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule);
    };
  }, [isLandingPage]);

  const links = isLandingPage ? landingLinks : pageLinks;
  const currentLink = (href: string) => {
    if (isLandingPage) return activeSection === href ? "location" : undefined;
    if (pathname === href || (href !== "/" && pathname.startsWith(`${href}/`))) return "page";
  };
  const contactHref = isLandingPage ? "#contact" : "/contact";
  const contactLabel = isLandingPage ? "Start a Project" : "Let's Talk";
  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${isLandingPage
      ? scrolled
        ? "border-b border-zywo-line bg-zywo-white/95 shadow-sm backdrop-blur-md"
        : "border-b border-zywo-line bg-zywo-white/80 backdrop-blur-sm"
      : "bg-zywo-white/95 shadow-sm backdrop-blur-md"
    }`}>
      <div className="page-shell flex min-h-16 items-center justify-between gap-4">
        <Link href="/" aria-label="Zywo home" onClick={closeMenu} className="shrink-0 transition-opacity hover:opacity-75">
          <Image src="/images/zywo-navbar.webp" alt="" width={360} height={142} className="h-auto w-[96px] sm:w-[108px]" />
        </Link>

        <nav aria-label={isLandingPage ? "Page sections" : "Main navigation"} className="hidden items-center gap-1 md:flex">
          {links.map(({ href, label }) => {
            const current = currentLink(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={current}
                className={`whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-semibold transition-colors lg:px-3.5 ${current
                  ? "bg-zywo-blueTint text-zywo-navy"
                  : "text-zywo-slate hover:bg-zywo-light hover:text-zywo-navy"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <Link href={contactHref} className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-zywo-navy px-4 py-2.5 text-xs font-semibold text-zywo-white transition-colors hover:bg-zywo-navyLight md:inline-flex">
          {contactLabel} <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>

        <button type="button" aria-label="Toggle navigation" aria-expanded={mobileMenuOpen} aria-controls="mobile-navigation" onClick={() => setMobileMenuOpen((open) => !open)} className="rounded-full p-2.5 text-zywo-navy hover:bg-zywo-soft md:hidden">
          {mobileMenuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
        </button>
      </div>

      <nav id="mobile-navigation" aria-label={isLandingPage ? "Mobile page sections" : "Mobile navigation"} hidden={!mobileMenuOpen} className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-zywo-line bg-zywo-white p-6 md:hidden">
        <div className="grid gap-1">
          {links.map(({ href, label }) => {
            const current = currentLink(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={closeMenu}
                aria-current={current}
                className={`rounded-xl px-4 py-2.5 font-semibold ${current ? "bg-zywo-blueTint text-zywo-navy" : "text-zywo-slate hover:bg-zywo-light"}`}
              >
                {label}
              </Link>
            );
          })}
        </div>
        <Link href={contactHref} onClick={closeMenu} className="mt-5 inline-flex items-center gap-2 rounded-full bg-zywo-navy px-4 py-2.5 text-sm font-semibold text-zywo-white">
          {contactLabel} <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </nav>
    </header>
  );
}
