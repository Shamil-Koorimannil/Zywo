"use client";

import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

const FRAME_COUNT = 190;
const LAST_FRAME = FRAME_COUNT - 1;
const FRAME_URL = (frame: number) => `/animation/${String(frame).padStart(3, "0")}.webp`;
const KEYFRAMES = Array.from({ length: 16 }, (_, index) => Math.round(index * LAST_FRAME / 15));

export default function UnifiedScrollExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const promptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current!;
    const canvas = canvasRef.current!;
    const video = videoRef.current!;
    const prompt = promptRef.current!;
    const context = canvas.getContext("2d", { alpha: false });
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!context) return;
    const ctx = context;

    let teardown = () => {};
    function setup() {
      teardown();
      if (motion.matches) return;

      const frames = new Map<number, HTMLImageElement>();
      const loading = new Map<number, HTMLImageElement>();
      const failed = new Set<number>();
      const keyframes = new Set(KEYFRAMES);
      let raf = 0;
      let displayed = -1;
      let position = 0;
      let previousTime = 0;
      let introFinished = false;
      let introReady = false;
      let started = false;
      let warm = false;
      let disposed = false;

      function schedule() {
        if (!raf && !disposed) raf = requestAnimationFrame(update);
      }

      function load(index: number) {
        if (frames.has(index) || loading.has(index) || failed.has(index)) return;
        const image = new Image();
        image.decoding = "async";
        loading.set(index, image);
        image.src = FRAME_URL(index);
        image.decode().then(() => {
          if (!disposed) frames.set(index, image);
        }).catch(() => {
          if (!disposed) failed.add(index);
        }).finally(() => {
          loading.delete(index);
          schedule();
        });
      }

      function buffer(target: number, direction: number) {
        for (const index of frames.keys()) {
          if (!keyframes.has(index) && Math.abs(index - target) > 22) frames.delete(index);
        }

        const nearby = [target];
        if (warm || started) {
          for (let offset = 1; offset <= 14; offset++) {
            nearby.push(target + direction * offset, target - direction * offset);
          }
        }
        const queue = [...nearby.filter(index => index >= 0 && index <= LAST_FRAME)];
        if (warm || started) queue.splice(3, 0, ...KEYFRAMES);

        for (const index of queue) {
          if (loading.size >= 5) break;
          load(index);
        }
      }

      function draw(target: number) {
        let closest = -1;
        for (const index of frames.keys()) {
          if (closest < 0 || Math.abs(index - target) < Math.abs(closest - target)) closest = index;
        }
        if (closest < 0) return false;
        if (closest === displayed) return true;

        const image = frames.get(closest)!;
        const scale = Math.max(canvas.width / image.width, canvas.height / image.height);
        const width = image.width * scale;
        const height = image.height * scale;
        ctx.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
        displayed = closest;
        return true;
      }

      function update(time: number) {
        raf = 0;
        const distance = section.offsetHeight - canvas.clientHeight;
        const progress = Math.max(0, Math.min(1, -section.getBoundingClientRect().top / (distance || 1)));
        const target = progress * LAST_FRAME;
        const delta = previousTime ? Math.min(time - previousTime, 50) : 16;
        const direction = target >= position ? 1 : -1;
        position += (target - position) * (1 - Math.exp(-delta / 100));
        if (Math.abs(target - position) < 0.35) position = target;
        previousTime = time;

        if (progress > 0.005 && (introReady || introFinished)) started = true;
        buffer(Math.round(target), direction);

        const hasFrame = draw(Math.round(position));
        if (hasFrame && (introFinished || started)) {
          canvas.style.opacity = "1";
          video.style.opacity = "0";
          if (!video.paused) video.pause();
        }

        prompt.style.opacity = String(Math.max(0, 1 - progress * 32));
        if (position !== target) schedule();
        else previousTime = 0;
      }

      function resize() {
        const scale = Math.min(window.devicePixelRatio || 1, 1.5, 1600 / Math.max(canvas.clientWidth, 1));
        canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
        canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
        displayed = -1;
        schedule();
      }

      function showVideo() {
        video.style.opacity = "1";
        introReady = true;
        schedule();
      }

      function warmFrames() {
        warm = true;
        schedule();
      }

      function finishIntro() {
        introFinished = true;
        warmFrames();
      }

      video.addEventListener("loadeddata", showVideo);
      video.addEventListener("playing", warmFrames);
      video.addEventListener("ended", finishIntro);
      video.addEventListener("error", finishIntro);
      video.src = "/animation/intro.mp4";
      video.muted = true;
      video.play().catch(finishIntro);
      window.addEventListener("scroll", schedule, { passive: true });
      const observer = new ResizeObserver(resize);
      observer.observe(canvas);
      load(0);
      resize();

      teardown = () => {
        disposed = true;
        cancelAnimationFrame(raf);
        observer.disconnect();
        window.removeEventListener("scroll", schedule);
        video.removeEventListener("loadeddata", showVideo);
        video.removeEventListener("playing", warmFrames);
        video.removeEventListener("ended", finishIntro);
        video.removeEventListener("error", finishIntro);
        video.pause();
        video.removeAttribute("src");
        video.load();
        video.style.removeProperty("opacity");
        canvas.style.removeProperty("opacity");
        prompt.style.removeProperty("opacity");
      };
    }

    setup();
    motion.addEventListener("change", setup);
    return () => {
      motion.removeEventListener("change", setup);
      teardown();
    };
  }, []);

  return (
    <section ref={sectionRef} aria-label="Zywo showreel" className="relative h-[350svh] motion-reduce:h-[100svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-zywo-periwinkleLight">
        <img src={FRAME_URL(0)} alt="" fetchPriority="high" className="absolute inset-0 size-full object-cover" />
        <video ref={videoRef} muted playsInline aria-hidden="true" className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-300" />
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full opacity-0 transition-opacity duration-300" />
        <div ref={promptRef} className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center motion-reduce:hidden">
          <div className="flex items-center gap-2 rounded-full bg-zywo-white/90 px-4 py-2 text-xs font-medium text-zywo-navy">
            Scroll to explore <ChevronDown className="size-4" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
