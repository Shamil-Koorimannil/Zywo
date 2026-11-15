import Image from "next/image";
import FounderConnections from "./FounderConnections";

export default function AboutSection() {
  return (
    <section id="about" className="border-t border-zywo-line bg-zywo-canvas py-16 text-zywo-navy md:py-24">
      <div className="page-shell">
        <div className="relative isolate grid overflow-hidden rounded-[2rem] bg-gradient-to-br from-zywo-periwinkleLight via-zywo-mist to-zywo-blueSoft lg:grid-cols-[1.1fr_1fr]">
          <div className="relative z-10 p-7 pb-0 sm:p-12 sm:pb-0 lg:pb-14">
            <p className="font-display text-3xl font-extrabold tracking-tight">ZYWO</p>
            <p className="mt-7 flex items-center gap-3 text-xs font-bold uppercase tracking-wide sm:text-sm">
              Founder &amp; Agency Philosophy
              <span className="h-px w-10 bg-zywo-muted sm:w-14" aria-hidden="true" />
            </p>

            <h2 className="mt-7 font-body text-[clamp(2.5rem,5vw,4.75rem)] font-extrabold leading-[1.02] tracking-tighter lg:w-[112%]">
              Meet the <span className="text-zywo-action">Founder.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-zywo-slate sm:text-lg">
              Founder &amp; CEO of Zywo, Fluxify &amp; Fluxiflow. Building at the intersection of creativity, technology, and business.
            </p>

            <dl className="mt-8 flex gap-6 sm:gap-10 lg:mt-16">
              <div className="flex flex-col">
                <dt className="text-sm text-zywo-slate">Founded</dt>
                <dd className="order-first text-2xl font-bold sm:text-3xl">2025</dd>
              </div>
              <div className="flex flex-col border-l border-zywo-muted/60 pl-6 sm:pl-10">
                <dt className="text-sm text-zywo-slate">Brands served</dt>
                <dd className="order-first text-2xl font-bold sm:text-3xl">15+</dd>
              </div>
            </dl>
          </div>

          <div className="relative mx-auto mt-4 aspect-[1.12] w-full max-w-2xl lg:mt-0 lg:aspect-auto lg:max-w-none">
            <div aria-hidden="true" className="absolute -bottom-1/3 -right-1/2 size-[125%] rounded-full bg-zywo-periwinkle/20" />
            <Image
              src="/Team/Rayan%20Hany.jpg"
              alt="Rayan Hany"
              fill
              sizes="(min-width: 1024px) 48vw, (min-width: 672px) 672px, 100vw"
              className="object-cover object-top mix-blend-multiply"
            />
            <div className="absolute bottom-4 right-4 flex w-[min(19rem,calc(100%-2rem))] items-center justify-between gap-4 rounded-2xl border border-zywo-white/35 bg-zywo-navy/70 px-4 py-3 text-zywo-white backdrop-blur-sm sm:bottom-7 sm:right-7 sm:px-5">
              <div>
                <p className="text-lg font-bold sm:text-xl">Rayan Hany</p>
                <p className="text-sm text-zywo-white/90">Founder, Zywo</p>
              </div>
              <FounderConnections />
            </div>
          </div>
        </div>

        <div className="mt-9 grid gap-5 sm:mt-12 sm:grid-cols-[10rem_1fr] sm:items-center sm:gap-10">
          <p className="max-w-40 border-l-2 border-zywo-action pl-4 text-xs font-bold uppercase leading-relaxed tracking-widest sm:border-r sm:border-r-zywo-line sm:pr-5">
            What drives Zywo
          </p>
          <p className="max-w-3xl text-3xl italic leading-tight tracking-tight [font-family:var(--font-editorial-serif)] sm:text-4xl lg:text-5xl">
            Strategy, Creativity and Execution <span className="text-zywo-action">— Together.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
