"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Poster } from "./ui";

type Item = { slug: string; client: string; title: string; kind: string; summary: string; alts: string[] };

/** Scroll distance per project, and the hold after the last one. */
const STEP = 95, HOLD = 0.3;
/** Artwork numbers for the left, centre and right poster. */
const ORDER = [2, 1, 3];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Posters arrive from the distance as one closed deck, open into a fan, hold, then fly past the viewer
 * while the next deck comes up behind them. Without scripts or motion, projects are a plain list.
 */
export default function FeaturedScene({ projects }: { projects: Item[] }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = track.current;
    if (!root || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = [...root.querySelectorAll<HTMLElement>("[data-project]")];
    const decks = items.map((el) => [...el.querySelectorAll<HTMLElement>("[data-card]")]);
    const bars = [...root.querySelectorAll<HTMLElement>("[data-bar]")];
    const area = root.querySelector<HTMLElement>("[data-area]")!;
    const last = items.length - 1;
    let raf = 0, then = 0, now = NaN, active = -1;
    let aw = 1, ah = 1, w = 1, gap = 1;
    let mx = 0, my = 0, tx = 0, ty = 0;

    const texts = [...root.querySelectorAll<HTMLElement>("[data-text]")];
    const summaries = [...root.querySelectorAll<HTMLElement>("[data-summary]")];
    const stacked = matchMedia("(max-width: 767.9px), (max-aspect-ratio: 94.99/100)");
    let fitting = false;

    /* Phones: the posters end just above the tallest text, so they never cover it. On very short
       screens the summary steps aside to leave the posters enough room. */
    function fit() {
      if (!stacked.matches) { root!.style.removeProperty("--tb"); summaries.forEach((s) => { s.style.display = ""; }); return; }
      const panel = area.parentElement!.clientHeight;
      const place = () => root!.style.setProperty("--tb", `${Math.ceil(Math.max(...texts.map((t) => t.offsetHeight)) + 96 + 20)}px`);
      summaries.forEach((s) => { s.style.display = ""; });
      place();
      if (area.clientHeight < panel * 0.38) { summaries.forEach((s) => { s.style.display = "none"; }); place(); }
    }

    function measure() {
      if (!fitting) { fitting = true; fit(); fitting = false; }
      aw = area.clientWidth; ah = area.clientHeight;
      const narrow = aw < 600;
      w = Math.min(aw * (narrow ? 0.48 : 0.4), ah * (narrow ? 0.68 : ah < 560 ? 0.48 : 0.56));
      gap = Math.min(w * 0.97, (aw - w * 1.08) / 2);
      root!.style.setProperty("--w", `${w.toFixed(1)}px`);
      wake();
    }

    function target() {
      const top = root!.getBoundingClientRect().top, vh = innerHeight;
      const step = (root!.offsetHeight - vh) / (last + HOLD);
      return top > 0 ? -Math.min(1, top / vh) : Math.min(last + HOLD, -top / step);
    }

    function draw(u: number) {
      const index = Math.min(last, Math.max(0, Math.round(u)));
      if (index !== active) {
        active = index;
        items.forEach((el, i) => { el.dataset.state = i === index ? "on" : i < index ? "after" : "before"; });
      }
      bars.forEach((el, i) => { el.style.transform = `scaleX(${clamp(u - i + 0.5).toFixed(3)})`; });
      decks.forEach((cards, i) => {
        const d = u - i, shown = Math.abs(d) < 0.95;
        cards.forEach((el, n) => {
          el.style.visibility = shown ? "visible" : "hidden";
          if (!shown) return;
          const c = n - 1, side = Math.abs(c);
          const come = 1 - smooth(-0.86 + n * 0.05, -0.24 + n * 0.05, d);
          const go = smooth(0.2 + (2 - n) * 0.04, 0.78 + (2 - n) * 0.04, d);
          const away = go * go;
          // The fan opens late, so the deck reads as one object while it travels.
          const open = 1 - smooth(0, 0.62, come);
          const x = mix(c * w * 0.05, c * gap, open) + c * w * (c < 0 ? 0.15 : 1.5) * away;
          const y = side * w * 0.09 * open + ah * 0.16 * come - ah * (c < 0 ? 0.95 : side ? 0.35 : 0.8) * away - d * ah * 0.05;
          const z = -side * 50 * open - 2400 * come * come - n * 3 + 640 * away;
          const rz = c * 5 * open + (9 + c * 4) * come + c * 14 * away + (side ? 0 : -8 * away);
          const ry = -c * 13 * open + 24 * come * (1 - come) + mx * 7;
          const rx = -my * 6 - 22 * away;
          el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
          el.style.opacity = Math.min(1 - smooth(0.72, 1, come), 1 - smooth(0.6, 0.97, go)).toFixed(3);
        });
      });
    }

    function tick(t: number) {
      const dt = Math.min(0.1, (t - then) / 1000 || 0.016);
      then = t;
      const goal = target(), k = 1 - Math.exp(-dt * 11);
      now = Number.isNaN(now) ? goal : now + (goal - now) * k;
      mx += (tx - mx) * k * 0.5; my += (ty - my) * k * 0.5;
      const still = Math.abs(goal - now) < 0.0004 && Math.abs(tx - mx) + Math.abs(ty - my) < 0.002;
      if (still) now = goal;
      draw(now);
      raf = still ? 0 : requestAnimationFrame(tick);
    }
    function wake() { if (!raf) { then = performance.now(); raf = requestAnimationFrame(tick); } }

    const onScroll = () => {
      const box = root.getBoundingClientRect();
      if (box.top < innerHeight * 1.2 && box.bottom > -innerHeight * 0.2) wake();
      else now = NaN;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = (e.clientX / innerWidth) * 2 - 1; ty = (e.clientY / innerHeight) * 2 - 1;
      wake();
    };
    const ro = new ResizeObserver(measure);
    ro.observe(area);
    ro.observe(area.parentElement!);
    addEventListener("scroll", onScroll, { passive: true });
    root.addEventListener("pointermove", onMove);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); removeEventListener("scroll", onScroll); root.removeEventListener("pointermove", onMove); };
  }, []);

  const n = projects.length;
  return (
    <div ref={track} className="relative pin:h-[var(--track)]" style={{ "--track": `${100 + (n - 1 + HOLD) * STEP}svh` } as React.CSSProperties}>
      {projects.map((p, i) => (
        <span key={p.slug} id={`work-${p.slug}`} aria-hidden="true" className="absolute left-0 hidden h-px w-px pin:block" style={{ top: `calc(${i * STEP}svh + 88px)` }} />
      ))}
      <div className="p-2 md:p-3 pin:sticky pin:top-0 pin:h-[100svh]">
        <div className="relative grid gap-12 overflow-hidden rounded-xl border border-hairline bg-diagonal py-10 pin:block pin:h-full pin:py-0">
          <div data-area aria-hidden="true" className="pointer-events-none absolute hidden pin:block wide:inset-y-0 wide:left-[38%] wide:right-[3%] tall:inset-x-0 tall:top-14 tall:bottom-[var(--tb,50%)]" />
          {projects.map((p, i) => (
            <article key={p.slug} data-project data-state={i === 0 ? "on" : "before"} style={{ zIndex: n - i }} className="group/p pin:pointer-events-none pin:absolute pin:inset-0">
              <Link href={`/work/${p.slug}`} className="group grid gap-8 px-5 md:px-8 xl:px-14 pin:absolute pin:inset-0 pin:block pin:rounded-xl pin:-outline-offset-4 pin:group-data-[state=on]/p:pointer-events-auto pin:group-data-[state=after]/p:invisible pin:group-data-[state=before]/p:invisible">
                <div data-text className="pin:absolute wide:pin:left-8 wide:pin:top-1/2 wide:pin:w-[32%] wide:pin:-translate-y-1/2 xl:wide:pin:left-14 tall:pin:inset-x-5 tall:pin:bottom-24">
                  <p className="swap text-[15px] font-medium text-muted">{p.client}</p>
                  <h3 className="display-l swap mt-2 md:mt-3" style={{ "--s": "50ms" } as React.CSSProperties}>{p.title}</h3>
                  <p data-summary className="lead swap mt-3 max-w-sm md:mt-4 short:pin:hidden" style={{ "--s": "100ms" } as React.CSSProperties}>{p.summary}</p>
                  <div className="swap mt-5 flex items-center gap-4 md:mt-8" style={{ "--s": "150ms" } as React.CSSProperties}>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-indigo text-white transition-colors duration-200 group-hover:bg-indigo-80">
                      <ArrowRight aria-hidden="true" className="size-5 transition-transform duration-200 group-hover:translate-x-0.5" strokeWidth={1.75} />
                    </span>
                    <span className="text-[15px] text-muted">{p.kind}</span>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 md:gap-5 pin:absolute pin:block pin:[perspective:1500px] wide:pin:inset-y-0 wide:pin:left-[38%] wide:pin:right-[3%] tall:pin:inset-x-0 tall:pin:top-14 tall:pin:bottom-[var(--tb,50%)]">
                  {ORDER.map((k, c) => (
                    <div key={k} data-card className="pin:invisible pin:absolute pin:left-1/2 pin:top-1/2 pin:-ml-[calc(var(--w,0px)/2)] pin:-mt-[calc(var(--w,0px)*0.625)] pin:w-[var(--w,0px)] pin:will-change-transform" style={{ zIndex: c === 1 ? 2 : 1 }}>
                      <Poster slug={p.slug} n={k} alt={p.alts[k - 1]} sizes="(min-width: 768px) 24vw, 46vw" className="rounded-md" />
                    </div>
                  ))}
                </div>
              </Link>
            </article>
          ))}
          <nav aria-label="Selected projects" className="absolute inset-x-5 bottom-5 z-10 hidden grid-flow-col gap-3 md:inset-x-8 md:bottom-7 short:!bottom-3 md:gap-5 xl:inset-x-14 pin:grid" style={{ gridAutoColumns: "1fr" }}>
            {projects.map((p) => (
              <a key={p.slug} href={`#work-${p.slug}`} aria-label={p.client} className="group/n block py-2 text-sm font-medium text-muted transition-colors duration-200 hover:text-indigo">
                <span className="block h-0.5 overflow-hidden rounded-full bg-peri-60">
                  <span data-bar className="block h-full origin-left bg-indigo" style={{ transform: "scaleX(0)" }} />
                </span>
                <span className="mt-2 hidden truncate md:block short:!hidden">{p.client}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
