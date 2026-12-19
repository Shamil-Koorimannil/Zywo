"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Orb } from "@/components/Glass";

const beats = [
  { from: 0.29, to: 0.46, title: "Great design", accent: "blooms in the mind.", body: "Every brand, pack and campaign starts as a thought about the people it is for. Every piece you see here is ours." },
  { from: 0.59, to: 0.72, title: "It moves", accent: "through every screen.", body: "Ad films, AI ads, reels and motion, made by one team from first idea to final cut." },
  { from: 0.86, to: 1.2, title: "It stands on systems", accent: "built to grow.", body: "Websites, stores, ads and data, stacked so each one makes the next work harder." },
];

const fade = (p: number, from: number, to: number) =>
  Math.min(1, Math.max(0, (p - from) / 0.045)) * Math.min(1, Math.max(0, (to - p) / 0.045));

export default function Stage() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const cue = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const texts = useRef<(HTMLDivElement | null)[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = section.current!, cv = canvas.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stage: ReturnType<typeof import("./scene").createStage> | undefined;
    let gone = false, visible = true, queued = 0;

    function place(node: HTMLElement | null, o: number, shift: number) {
      if (!node) return;
      node.style.opacity = String(o);
      node.style.transform = `translate3d(0, ${shift}px, 0)`;
      node.style.visibility = o < 0.01 ? "hidden" : "visible";
    }

    function update() {
      queued = 0;
      if (still) return;
      const box = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - innerHeight)));
      stage?.setProgress(p);
      const h = 1 - Math.min(1, Math.max(0, (p - 0.04) / 0.07));
      place(hero.current, h, -(1 - h) * 48);
      if (cue.current) cue.current.style.opacity = String(Math.max(0, 1 - p * 30));
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      beats.forEach((b, i) => {
        const o = fade(p, b.from, b.to);
        place(texts.current[i], o, (p < (b.from + b.to) / 2 ? 1 : -1) * (1 - o) * 36);
      });
    }
    const schedule = () => { if (!queued) queued = requestAnimationFrame(update); };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !document.hidden) stage?.play(); else stage?.pause();
    });
    const onVisibility = () => { if (visible && !document.hidden) stage?.play(); else stage?.pause(); };
    const onMove = (e: PointerEvent) => { if (e.pointerType === "mouse") stage?.touch(e.clientX, e.clientY, 0.42); };
    const onDown = (e: PointerEvent) => stage?.touch(e.clientX, e.clientY, 1);
    const ro = new ResizeObserver(() => { stage?.resize(); schedule(); });

    async function boot() {
      try {
        const { createStage } = await import("./scene");
        if (gone) return;
        stage = createStage(cv, { still, onReady: () => { cv.style.opacity = "1"; } });
        if (visible) stage.play();
        update();
        if (!still) setTimeout(() => { if (!gone) stage?.loadArtwork(); }, 2500);
      } catch {
        if (!gone) setFailed(true);
      }
    }
    /* Headline paints first; the scene arrives right after. */
    const boots = requestAnimationFrame(() => { void boot(); });

    update();
    io.observe(el); ro.observe(cv);
    addEventListener("scroll", schedule, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerdown", onDown, { passive: true });
    return () => {
      gone = true;
      cancelAnimationFrame(boots); cancelAnimationFrame(queued);
      io.disconnect(); ro.disconnect();
      removeEventListener("scroll", schedule);
      document.removeEventListener("visibilitychange", onVisibility);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerdown", onDown);
      stage?.dispose();
    };
  }, []);

  return (
    <>
      <section ref={section} aria-label="Introduction" className="relative h-[560svh] motion-reduce:h-auto">
        {/* Pinned scene, edge to edge on phones. Nothing in it follows the phone's address bar, so nothing jumps while the
            bar slides away: the scene and the progress line use the tallest screen (lvh, the line is just below the edge
            while the bar shows, and the bar hides on the first scroll), and the text uses the shortest (svh). */}
        <div className="stage-pin sticky top-0 md:p-3">
          <div className="relative h-full overflow-hidden bg-strong md:rounded-xl">
            {failed && <Orb className="absolute right-[4%] top-[14%] w-[70vw] max-w-[620px] md:top-1/4" />}
            <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full opacity-0 transition-opacity duration-700" />

            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-peri-60 via-peri-60/80 to-transparent wide:hidden" />

            <div className="pointer-events-none absolute inset-x-0 top-0 h-[100svh] md:h-full">
            <div ref={hero} className="pointer-events-none absolute inset-x-0 bottom-20 px-5 wide:bottom-auto wide:top-[21%] short:!top-20 md:px-8 xl:px-14">
              <h1 className="display-xl hero-lines">
                <span className="line"><span>Every</span></span>{" "}
                <span className="line"><span>impression</span></span>{" "}
                <span className="line"><span className="text-peri tall:text-indigo-60">matters.</span></span>
              </h1>
              <p className="lead appear mt-5 max-w-[26rem] md:mt-7 short:!mt-3 short:max-w-[20rem]">Strategy, design and film for brands that want to be remembered.</p>
              <Link href="/work" className="btn btn-secondary appear pointer-events-auto mt-6 md:mt-8 short:!mt-4">
                See our work <ArrowRight aria-hidden="true" className="size-[18px]" strokeWidth={1.75} />
              </Link>
            </div>

            {beats.map(({ title, accent, body }, i) => (
              <div
                key={title}
                ref={(node) => { texts.current[i] = node; }}
                className="pointer-events-none invisible absolute inset-x-0 bottom-14 px-5 opacity-0 motion-reduce:hidden wide:bottom-auto wide:top-[20%] md:px-8 xl:px-14"
              >
                <h2 className="display-l">{title} <span className="accent tall:text-indigo-60">{accent}</span></h2>
                <p className="lead mt-4 max-w-[23rem] wide:max-xl:max-w-[16rem]">{body}</p>
              </div>
            ))}

            <div ref={cue} className="pointer-events-none absolute inset-x-0 bottom-6 flex items-center justify-center gap-2 text-sm font-medium text-indigo motion-reduce:hidden short:hidden">
              Scroll to follow it <ArrowDown aria-hidden="true" className="size-4" strokeWidth={1.75} />
            </div>
            </div>
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] motion-reduce:hidden">
              <div ref={bar} className="h-full origin-left bg-indigo-40" style={{ transform: "scaleX(0)" }} />
            </div>
          </div>
        </div>
      </section>

      <div className="shell hidden gap-10 py-16 motion-reduce:grid md:grid-cols-3">
        {beats.map(({ title, accent, body }) => (
          <div key={title}>
            <h2 className="title-2">{title} <span className="accent">{accent}</span></h2>
            <p className="mt-3 text-muted">{body}</p>
          </div>
        ))}
      </div>
    </>
  );
}
