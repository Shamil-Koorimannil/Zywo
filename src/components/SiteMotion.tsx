"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function scrollsIndependently(event: WheelEvent) {
  return event.composedPath().some((node) => {
    if (!(node instanceof HTMLElement) || node === document.body || node === document.documentElement) return false;
    if (node.matches("dialog[open]")) return true;
    const { overflowY } = getComputedStyle(node);
    return /auto|scroll/.test(overflowY) && node.scrollHeight > node.clientHeight;
  });
}

export default function SiteMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let teardown = () => {};

    function setup() {
      teardown();
      if (reducedMotion.matches) return;

      let frame = 0;
      let target = window.scrollY;
      let position = window.scrollY;
      let expected = window.scrollY;
      let previousTime = 0;
      const animations = new Set<Animation>();

      function stop() {
        cancelAnimationFrame(frame);
        frame = 0;
        previousTime = 0;
      }

      function scrollFrame(time: number) {
        const elapsed = previousTime ? Math.min(time - previousTime, 50) : 16;
        previousTime = time;
        const remaining = target - position;
        const settled = Math.abs(remaining) < 1;
        position = settled ? target : position + remaining * (1 - Math.exp(-elapsed / 100));
        window.scrollTo({ top: position, behavior: "instant" });
        expected = window.scrollY;
        if (settled) stop();
        else frame = requestAnimationFrame(scrollFrame);
      }

      function onWheel(event: WheelEvent) {
        const { deltaX, deltaY, deltaMode } = event;
        if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey ||
          Math.abs(deltaY) <= Math.abs(deltaX) || (deltaMode === 0 && Math.abs(deltaY) < 50) ||
          scrollsIndependently(event) || !event.cancelable) {
          stop();
          return;
        }

        const maximum = Math.max(0, (document.scrollingElement?.scrollHeight ?? 0) - window.innerHeight);
        const units = deltaMode === 1 ? 16 : deltaMode === 2 ? window.innerHeight : 1;
        const origin = frame ? target : window.scrollY;
        target = Math.round(Math.min(maximum, Math.max(0, origin + deltaY * units * 0.78)));
        if (target === origin && !frame) return;
        event.preventDefault();

        if (!frame) {
          position = window.scrollY;
          expected = window.scrollY;
          frame = requestAnimationFrame(scrollFrame);
        }
      }

      function detectNativeScroll() {
        if (frame && Math.abs(window.scrollY - expected) > 1) stop();
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(({ intersectionRatio, target }) => {
          if (intersectionRatio < 0.2) return;
          observer.unobserve(target);
          const animation = target.animate(
            [{ opacity: 0.88, translate: "0 9px", scale: "0.99" }, { opacity: 1, translate: "0 0", scale: "1" }],
            { duration: 440, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
          );
          animations.add(animation);
          animation.onfinish = () => { animations.delete(animation); };
        });
      }, { threshold: 0.2 });
      document.querySelectorAll("main h1, main section h2, main .motion-surface").forEach((element) => observer.observe(element));

      window.addEventListener("wheel", onWheel, { passive: false });
      window.addEventListener("scroll", detectNativeScroll, { passive: true });
      window.addEventListener("pointerdown", stop, { passive: true });
      window.addEventListener("touchstart", stop, { passive: true });
      window.addEventListener("keydown", stop);
      teardown = () => {
        stop();
        observer.disconnect();
        animations.forEach((animation) => animation.cancel());
        window.removeEventListener("wheel", onWheel);
        window.removeEventListener("scroll", detectNativeScroll);
        window.removeEventListener("pointerdown", stop);
        window.removeEventListener("touchstart", stop);
        window.removeEventListener("keydown", stop);
      };
    }

    setup();
    reducedMotion.addEventListener("change", setup);
    return () => {
      teardown();
      reducedMotion.removeEventListener("change", setup);
    };
  }, [pathname]);

  return null;
}
