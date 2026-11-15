"use client";

import { useEffect, useRef } from "react";
import { ChartNoAxesCombined, Compass, PenTool, Rocket } from "lucide-react";

const steps = [
  {
    title: "Read the data",
    detail: "We look at customer behaviour, competitor activity, and past performance to see where the brand has room to grow.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Set the strategy",
    detail: "We decide who to reach, what the brand should stand for, and which message to lead with. Then we agree on how to measure success.",
    icon: Compass,
  },
  {
    title: "Define the visual guidelines",
    detail: "We translate the strategy into clear rules for colour, type, imagery, and layout so the brand is recognisable across formats.",
    icon: PenTool,
  },
  {
    title: "Execute and measure",
    detail: "We apply the guidelines to the work, launch it, and check the results against the goals we set. That tells us what to keep and what to refine.",
    icon: Rocket,
  },
];

export default function ZywoApproach({ standalone = false }: { standalone?: boolean }) {
  const listRef = useRef<HTMLOListElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const Heading = standalone ? "h1" : "h2";
  const StepHeading = standalone ? "h2" : "h3";

  useEffect(() => {
    const list = listRef.current;
    const rail = railRef.current;
    const last = list?.lastElementChild;
    if (!list || !rail || !last) return;
    let frame = 0;

    function update() {
      if (!list || !rail || !last) return;
      frame = 0;
      const start = list.getBoundingClientRect().top + 24;
      const length = Math.max(0, last.getBoundingClientRect().top + 24 - start);
      const progress = length ? Math.min(1, Math.max(0, (window.innerHeight * 0.62 - start) / length)) : 0;
      rail.style.height = `${length}px`;
      rail.style.setProperty("--approach-progress", String(progress));
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(schedule);
    observer.observe(list);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <section id="approach" aria-labelledby="approach-title" className={`border-y border-zywo-line bg-zywo-light text-zywo-navy ${standalone ? "pb-16 pt-28 sm:pt-36" : "py-16 lg:py-24"}`}>
      <div className="page-shell grid gap-9 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-16">
        <header className="lg:sticky lg:top-28">
          <Heading id="approach-title" className="max-w-lg text-4xl leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            The Zywo Approach
          </Heading>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-zywo-body sm:text-lg">
            We start with data, use it to set the strategy, and turn that strategy into visual guidelines that guide the work.
          </p>
        </header>

        <div className="relative">
          <div ref={railRef} aria-hidden="true" className="pointer-events-none absolute left-[23px] top-6 w-0.5 bg-zywo-line">
            <div className="h-full origin-top bg-zywo-action [transform:scaleY(var(--approach-progress,0))] motion-reduce:transform-none" />
          </div>

          <ol ref={listRef} className="relative space-y-4">
            {steps.map(({ title, detail, icon: Icon }) => (
              <li key={title} className="grid grid-cols-[3rem_minmax(0,1fr)] items-start gap-3 sm:gap-5">
                <span aria-hidden="true" className="grid size-12 place-items-center rounded-full border border-zywo-action/25 bg-zywo-blueTint text-zywo-action">
                  <Icon className="size-5" />
                </span>
                <div className="motion-surface rounded-2xl border border-zywo-line bg-zywo-white px-4 py-3.5 sm:px-5 sm:py-4">
                  <StepHeading className="text-xl leading-tight">{title}</StepHeading>
                  <p className="mt-1.5 text-sm leading-relaxed text-zywo-body">{detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
