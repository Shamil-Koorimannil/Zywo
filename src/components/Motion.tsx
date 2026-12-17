"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/** Smooth scroll, scroll reveals and parallax for the whole site. */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.11, anchors: { offset: -88 } });
    let raf = requestAnimationFrame(function tick(t) { lenis.raf(t); raf = requestAnimationFrame(tick); });
    const lock = (e: Event) => ((e as CustomEvent<boolean>).detail ? lenis.stop() : lenis.start());
    addEventListener("zywo:lock", lock);
    return () => { removeEventListener("zywo:lock", lock); cancelAnimationFrame(raf); lenis.destroy(); };
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll("[data-reveal], [data-lines]").forEach((el) => io.observe(el));

    const movers = matchMedia("(prefers-reduced-motion: reduce)").matches ? [] : [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
    const words = [...document.querySelectorAll<HTMLElement>("[data-words]")];
    let queued = 0;
    function update() {
      queued = 0;
      const vh = innerHeight, amount = innerWidth < 768 ? 0.2 : 1;
      for (const el of movers) {
        const box = (el.parentElement ?? el).getBoundingClientRect();
        if (box.bottom < -200 || box.top > vh + 200) continue;
        const t = (box.top + box.height / 2 - vh / 2) / vh;
        el.style.transform = `translate3d(0, ${(t * amount * Number(el.dataset.parallax)).toFixed(1)}px, 0)`;
      }
      for (const el of words) {
        const box = el.getBoundingClientRect();
        if (box.bottom < 0 || box.top > vh) continue;
        const t = (vh * 0.85 - box.top) / (box.height + vh * 0.3);
        const list = el.children;
        for (let i = 0; i < list.length; i++) {
          (list[i] as HTMLElement).style.color = t * list.length > i ? "#2A3276" : "#A6B4EE";
        }
      }
    }
    const schedule = () => { if (!queued) queued = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => { io.disconnect(); cancelAnimationFrame(queued); removeEventListener("scroll", schedule); removeEventListener("resize", schedule); };
  }, [pathname]);

  return null;
}
