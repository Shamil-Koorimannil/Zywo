"use client";

import { useState } from "react";
import { steps } from "@/data/services";
import { Ribbon } from "./Glass";

export default function Steps() {
  const [active, setActive] = useState(0);
  return (
    <ol className="grid gap-3 md:flex md:gap-5">
      {steps.map(({ title, detail }, i) => {
        const on = active === i;
        return (
          <li key={title} className={`min-w-0 transition-[flex-grow] duration-500 ease-out md:basis-0 ${on ? "md:grow-[2.1]" : "md:grow"}`}>
            <button
              type="button" aria-expanded={on} onClick={() => setActive(i)} onFocus={() => setActive(i)}
              onPointerEnter={(e) => { if (e.pointerType === "mouse") setActive(i); }}
              className={`relative flex w-full flex-col overflow-hidden rounded-lg border p-6 text-left transition-colors duration-300 md:h-[440px] ${on ? "border-peri-60 bg-soft" : "border-hairline bg-white"}`}
            >
              <span className="numeral relative z-10">0{i + 1}.</span>
              <Ribbon className={`pointer-events-none absolute -right-4 -top-2 hidden w-[440px] max-w-none transition-opacity duration-500 md:block ${on ? "opacity-100" : "opacity-0"}`} />
              <span className="title-3 relative mt-8 block font-head text-indigo md:mt-auto">{title}</span>
              <span className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <span className="overflow-hidden"><span className="block max-w-md pt-3 text-muted md:min-h-[6.5rem] md:w-[26vw] md:max-w-[24rem]">{detail}</span></span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
