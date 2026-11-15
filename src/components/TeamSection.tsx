"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Instagram, Linkedin, Pause, Play, UserRound } from "lucide-react";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";

import { teamMembers as members, teamPortrait } from "@/data/team";

const ROTATION_INTERVAL = 3500;

export default function TeamSection() {
  const track = useRef<HTMLUListElement>(null);
  const trackId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const interacting = hovered || focused;

  function centerCard(index: number, behavior: ScrollBehavior) {
    const list = track.current;
    const card = list?.children[index];
    if (!list || !card) return;
    const viewport = list.getBoundingClientRect();
    const bounds = card.getBoundingClientRect();
    list.scrollTo({
      left: list.scrollLeft + bounds.left - viewport.left + (bounds.width - viewport.width) / 2,
      behavior,
    });
  }

  useLayoutEffect(() => {
    centerCard(0, "instant");
  }, []);

  useEffect(() => {
    const list = track.current;
    if (!list) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.intersectionRatio >= 0.5), {
      threshold: 0.5,
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || paused || interacting) return;
    const list = track.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;

    function schedule() {
      window.clearTimeout(timer);
      if (document.hidden || motion.matches) return;
      timer = window.setTimeout(() => {
        const next = (activeIndex + 1) % members.length;
        centerCard(next, next === 0 ? "instant" : "smooth");
      }, ROTATION_INTERVAL);
    }

    schedule();
    list?.addEventListener("scroll", schedule, { passive: true });
    document.addEventListener("visibilitychange", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      window.clearTimeout(timer);
      list?.removeEventListener("scroll", schedule);
      document.removeEventListener("visibilitychange", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, [activeIndex, interacting, paused, visible]);

  function updateActiveCard() {
    const list = track.current;
    if (!list) return;
    const viewport = list.getBoundingClientRect();
    const center = viewport.left + viewport.width / 2;
    let closest = 0;
    let distance = Infinity;
    Array.from(list.children).forEach((card, index) => {
      const bounds = card.getBoundingClientRect();
      const offset = Math.abs(center - bounds.left - bounds.width / 2);
      if (offset < distance) {
        closest = index;
        distance = offset;
      }
    });
    setActiveIndex(closest);
  }

  function selectMember(index: number) {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    centerCard(index, reducedMotion ? "instant" : "smooth");
  }

  return (
    <section id="team" aria-labelledby="team-title" className="border-y border-zywo-line bg-zywo-mist py-14 text-zywo-navy md:py-20">
      <div className="page-shell">
        <div className="overflow-hidden rounded-[2rem] border border-zywo-line bg-zywo-white py-9 sm:py-12">
          <header className="px-5 text-center">
            <p className="section-label">Our team</p>
            <h2 id="team-title" className="mt-3 text-4xl leading-tight tracking-tight sm:text-5xl">
              Meet the team behind Zywo
            </h2>
          </header>

          <ul
            id={trackId}
            ref={track}
            onScroll={updateActiveCard}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setHovered(true);
            }}
            onPointerLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
            }}
            className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[calc((100%-var(--card-width))/2)] pb-2 pt-10 [--card-width:12rem] [scrollbar-width:none] sm:gap-5 sm:[--card-width:13rem] lg:[--card-width:16rem]"
            aria-label="Team members"
          >
            {members.map(({ name, slug, photo, role, position, instagram, linkedin }, index) => {
              const active = activeIndex === index;
              return (
                <li key={name} aria-current={active ? "true" : undefined} className="w-[var(--card-width)] shrink-0 snap-center text-center">
                  <div className={`relative isolate aspect-[4/5] origin-bottom overflow-hidden rounded-[1.75rem] border border-zywo-line bg-zywo-white transition-[transform,opacity] duration-300 motion-reduce:transition-none ${active ? "scale-[1.07]" : "opacity-60 hover:opacity-90"}`}>
                    <Image
                      src={index % 2 ? "/images/team/portrait-sweep.jpg" : "/images/team/portrait-loop.jpg"}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 274px, 224px"
                      className="object-cover opacity-55"
                    />
                    {photo ? (
                      <Image
                        src={teamPortrait(photo)}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 274px, 224px"
                        className={`object-cover ${position ?? "object-top"}`}
                      />
                    ) : (
                      <UserRound aria-hidden="true" className="absolute inset-0 m-auto size-14 text-zywo-muted" />
                    )}
                    {slug && (
                      <Link
                        href={`/${slug}`}
                        aria-label={`View ${name}’s profile`}
                        className="absolute inset-0 z-10 rounded-[inherit] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-zywo-action"
                      />
                    )}
                    {active && (instagram || linkedin) && (
                      <div className="absolute inset-x-0 bottom-3 z-20 flex justify-center gap-2 pointer-events-none">
                        {[{ href: instagram, Icon: Instagram, platform: "Instagram" }, { href: linkedin, Icon: Linkedin, platform: "LinkedIn" }].map(({ href, Icon, platform }) =>
                          href && (
                            <a key={platform} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${name} on ${platform}`} className="pointer-events-auto grid size-10 place-items-center rounded-full border border-zywo-line bg-zywo-white text-zywo-navy shadow-sm transition-colors hover:text-zywo-action">
                              <Icon aria-hidden="true" className="size-4" />
                            </a>
                          ),
                        )}
                      </div>
                    )}
                  </div>
                  <span className={`mt-4 block px-2 leading-tight ${active ? "text-lg font-bold" : "font-medium"}`}>{name}</span>
                  <span className="mt-1 block min-h-5 px-2 text-xs text-zywo-body">{role}</span>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 flex items-center gap-5 px-6 sm:px-10">
            <div aria-hidden="true" className="h-px flex-1 bg-zywo-line">
              <div className="h-full bg-zywo-action transition-[width] motion-reduce:transition-none" style={{ width: `${((activeIndex + 1) / members.length) * 100}%` }} />
            </div>
            <div className="flex gap-2">
              <button type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Resume team rotation" : "Pause team rotation"} className="grid size-10 place-items-center rounded-full border border-zywo-line bg-zywo-white hover:text-zywo-action motion-reduce:hidden">
                {paused ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
              </button>
              <button type="button" aria-label="Previous team member" aria-controls={trackId} disabled={activeIndex === 0} onClick={() => selectMember(activeIndex - 1)} className="grid size-10 place-items-center rounded-full bg-zywo-navy text-zywo-white hover:bg-zywo-action disabled:opacity-35">
                <ChevronLeft aria-hidden="true" className="size-5" />
              </button>
              <button type="button" aria-label="Next team member" aria-controls={trackId} disabled={activeIndex === members.length - 1} onClick={() => selectMember(activeIndex + 1)} className="grid size-10 place-items-center rounded-full bg-zywo-navy text-zywo-white hover:bg-zywo-action disabled:opacity-35">
                <ChevronRight aria-hidden="true" className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
