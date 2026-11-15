"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Plus, ShieldCheck } from "lucide-react";

const HIGHLIGHT_INTERVAL = 800;

interface ClientLogo {
  name: string;
  src: string;
}

const clientLogos: ClientLogo[] = [
  { name: "Indomie", src: "/images/clients/LOGO_INDOMIE.svg" },
  { name: "Mouzy", src: "/images/clients/Mouzy logo Yellow.svg" },
  { name: "Coolcane", src: "/images/clients/Coolcane logo.svg" },
  { name: "Lamar", src: "/images/clients/Lamar logo.svg" },
  { name: "Shairan Cafe", src: "/images/clients/Shairan Cafe logo Orange.svg" },
  { name: "Edhwi", src: "/images/clients/Edhwi logo.svg" },
  { name: "Trace", src: "/images/clients/Trace  logo.svg" },
  { name: "Y69", src: "/images/clients/Y69 logo.svg" },
  { name: "Criswings", src: "/images/clients/Criswings logo.svg" },
  { name: "Fillmore", src: "/images/clients/Fillmore logo.svg" },
  { name: "Mandi Manzil", src: "/images/clients/Mandi manzil.svg" },
  { name: "Polski Kebab", src: "/images/clients/Polski Kebab.svg" },
  { name: "Pisang", src: "/images/clients/Pisang logo.svg" },
  { name: "Potto Pomme", src: "/images/clients/Potto pomme.svg" },
  { name: "ARC", src: "/images/clients/ARC logo.svg" },
  { name: "Atom Jr", src: "/images/clients/Atom jr Logo.svg" },
  { name: "Fluxify", src: "/images/clients/fluxify logo.svg" },
  { name: "Fudge", src: "/images/clients/fudge logo.svg" },
  { name: "Thara Group", src: "/images/clients/thara group logo.svg" },
];

export default function ClientMarquee() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || paused) return;

    const tiles = Array.from(grid.querySelectorAll<HTMLElement>("[data-client-logo]"));
    const visible = new Set<Element>();
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let index = -1;
    let active: HTMLElement | undefined;
    let hovered: Element | null = null;
    let timer: number | undefined;

    function highlight(tile?: HTMLElement) {
      if (active === tile) return;
      active?.removeAttribute("data-highlighted");
      active = tile;
      active?.setAttribute("data-highlighted", "");
    }

    function advance() {
      for (let offset = 1; offset <= tiles.length; offset++) {
        const next = (index + offset) % tiles.length;
        if (visible.has(tiles[next])) {
          index = next;
          highlight(tiles[index]);
          break;
        }
      }
    }

    function sync() {
      if (document.hidden || motion.matches || hovered || !visible.size) {
        window.clearInterval(timer);
        timer = undefined;
        highlight();
        return;
      }
      if (!active || !visible.has(active)) advance();
      if (timer === undefined) timer = window.setInterval(advance, HIGHLIGHT_INTERVAL);
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= 0.5) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      sync();
    }, { threshold: 0.5 });
    tiles.forEach((tile) => observer.observe(tile));

    function trackHover(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const target = event.type === "pointerout" ? event.relatedTarget : event.target;
      const tile = target instanceof Element ? target.closest("[data-client-logo]") : null;
      hovered = grid?.contains(tile) ? tile : null;
      sync();
    }

    grid.addEventListener("pointerover", trackHover);
    grid.addEventListener("pointerout", trackHover);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      highlight();
      grid.removeEventListener("pointerover", trackHover);
      grid.removeEventListener("pointerout", trackHover);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, [paused]);

  return (
    <section id="clients" className="relative py-20 md:py-28 bg-zywo-mist text-zywo-navy overflow-hidden select-none">

      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12 sm:mb-16 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zywo-white/80 backdrop-blur-md border border-zywo-mistLine text-xs font-semibold text-zywo-action shadow-[0_2px_8px_rgb(var(--color-action)_/_0.06)] mb-4">
          <ShieldCheck className="w-3.5 h-3.5 text-zywo-action" />
          <span className="font-sans">Trust & Proven Collaboration</span>
        </div>

        <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-zywo-navy tracking-tight">
          Trusted By <span className="text-zywo-action">Brands</span> Across India &amp; GCC
        </h2>

        <p className="font-body text-zywo-muted text-xs sm:text-sm md:text-base max-w-2xl mx-auto mt-3 font-normal leading-relaxed">
          Every impression matters. We partner with regional market leaders, retail authorities, and ambitious brands to engineer high-velocity category dominance.
        </p>
      </div>

      <div ref={gridRef} className="page-shell grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 sm:gap-6">
        {clientLogos.map(({ name, src }) => (
          <div key={name} data-client-logo className="client-logo flex h-28 items-center justify-center rounded-2xl border border-zywo-mistLine bg-zywo-white px-4 py-5 sm:h-32 sm:px-6">
            <img src={src} alt={name} loading="lazy" className="h-14 w-full object-contain sm:h-16" />
          </div>
        ))}
        <a href="#contact" className="flex h-28 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-zywo-action/50 bg-zywo-white p-4 text-center font-heading font-bold text-zywo-navy transition-colors hover:bg-zywo-blueTint sm:h-32">
          <Plus className="size-5 text-zywo-action" aria-hidden="true" />
          Start a project
        </a>
      </div>
      <div className="page-shell mt-5 flex justify-end motion-reduce:hidden">
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-xs font-medium text-zywo-body hover:bg-zywo-blueTint"
        >
          {paused ? <Play className="size-3.5" aria-hidden="true" /> : <Pause className="size-3.5" aria-hidden="true" />}
          {paused ? "Resume logo highlights" : "Pause logo highlights"}
        </button>
      </div>
    </section>
  );
}
