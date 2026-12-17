"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { clients } from "@/data/people";

export default function Clients() {
  const [paused, setPaused] = useState(false);
  return (
    <section aria-label="Clients" className="border-y border-hairline py-12 md:py-16">
      <div className="shell mb-8 flex items-center justify-between gap-4">
        <h2 className="title-4">Trusted by brands across India and the GCC</h2>
        <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play logo strip" : "Pause logo strip"} className="grid size-11 shrink-0 place-items-center rounded-full bg-peri-40 text-indigo transition-colors duration-200 hover:bg-peri-60 motion-reduce:hidden">
          {paused ? <Play className="size-[18px]" strokeWidth={1.75} /> : <Pause className="size-[18px]" strokeWidth={1.75} />}
        </button>
      </div>
      <div className={`marquee-wrap overflow-hidden motion-reduce:overflow-x-auto ${paused ? "paused" : ""}`}>
        <div className="marquee flex w-max motion-reduce:px-5 md:motion-reduce:px-10">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className={`flex items-center gap-16 pr-16 md:gap-24 md:pr-24 ${copy ? "motion-reduce:hidden" : ""}`}>
              {clients.map(([id, name, w, h]) => (
                <li key={id} className="shrink-0"><img src={`/clients/${id}.webp`} alt={copy ? "" : name} width={w} height={h} loading="lazy" decoding="async" className="h-auto max-h-[68px] w-auto max-w-[150px] object-contain" /></li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
