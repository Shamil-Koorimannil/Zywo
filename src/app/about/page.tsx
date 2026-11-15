import { hubLocation } from "@/data/contact";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, Film, MapPin, Rocket, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Zywo | Strategy, Creative & Technology",
  description: "Meet the Zywo team and learn how we bring research, creative production, and technology together.",
};

const principles = [
  {
    title: "Start with research",
    description: "We study how customers search, what they value, and where competitors leave room for something different.",
    icon: Compass,
  },
  {
    title: "Make the work memorable",
    description: "We bring the strategy to life through distinctive identities, motion, and commercial film.",
    icon: Film,
  },
  {
    title: "Build for growth",
    description: "We connect campaigns to fast websites and clear customer journeys that can grow with the brand.",
    icon: Rocket,
  },
  {
    title: "Build lasting recognition",
    description: "A clear identity and consistent customer experience help a brand stay recognizable as it expands.",
    icon: ShieldCheck,
  },
];

export default function AboutPage() {
  return (
    <main className="bg-zywo-white text-zywo-navy">
      <Navbar />

      <section className="border-b border-zywo-line bg-zywo-mist pb-16 pt-36 sm:pb-24 sm:pt-44">
        <div className="page-shell grid items-end gap-8 lg:grid-cols-[1fr_21rem] lg:gap-16">
          <div>
            <p className="section-label">About Zywo</p>
            <h1 className="mt-4 max-w-4xl text-[clamp(3rem,7vw,6.5rem)] leading-[0.98] tracking-tighter">
              Every impression <span className="text-zywo-action">matters.</span>
            </h1>
          </div>
          <div>
            <p className="text-lg leading-relaxed text-zywo-body">
              Zywo is an independent advertising agency in Kerala. Our strategists, designers, filmmakers, and engineers work together with brands across India and the GCC.
            </p>
            <Link href="/work" className="mt-6 inline-flex items-center gap-2 font-semibold hover:text-zywo-action">
              View selected work <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="page-shell grid gap-10 py-16 md:grid-cols-2 md:items-center lg:gap-24 lg:py-24">
        <figure>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-zywo-periwinkleLight">
            <Image
              src="/Team/Rayan%20Hany.jpg"
              alt="Rayan Hany"
              fill
              sizes="(min-width: 1280px) 520px, (min-width: 768px) 45vw, 90vw"
              className="object-cover object-top"
            />
          </div>
          <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <span className="font-semibold">Rayan Hany</span>
            <span className="text-sm text-zywo-muted">Founder & Creative Director</span>
          </figcaption>
        </figure>
        <div>
          <p className="section-label">Our story</p>
          <h2 className="mt-3 text-4xl leading-tight tracking-tight sm:text-5xl">How Zywo began</h2>
          <p className="mt-5 leading-relaxed text-zywo-body">
            At a business conference in 2024, founder Rayan Hany met entrepreneurs whose products were hard to discover. Generic brand templates and disconnected campaigns made it difficult for their businesses to stand out.
          </p>
          <p className="mt-4 leading-relaxed text-zywo-body">
            Zywo grew out of that observation. We bring research, creative direction, and production into the same team so the brand, campaign, and website work toward the same goal.
          </p>
          <blockquote className="mt-8 border-l-2 border-zywo-action pl-5 text-lg leading-relaxed">
            “Advertising without data is guesswork. Advertising without creative craft is invisible.”
          </blockquote>
        </div>
      </section>

      <section className="border-y border-zywo-line bg-zywo-light py-16 lg:py-24">
        <div className="page-shell grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <h2 className="text-4xl leading-tight tracking-tight sm:text-5xl">How we work</h2>
          <div className="grid gap-x-8 sm:grid-cols-2">
            {principles.map(({ title, description, icon: Icon }) => (
              <div key={title} className="border-t border-zywo-line py-5">
                <Icon aria-hidden="true" className="size-5 text-zywo-action" />
                <h3 className="mt-3 text-xl">{title}</h3>
                <p className="mt-1 leading-relaxed text-zywo-body">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell grid gap-8 py-16 lg:grid-cols-[1fr_2fr] lg:gap-20 lg:py-24">
        <h2 className="text-4xl leading-tight tracking-tight sm:text-5xl">Our hub</h2>
        <div className="rounded-2xl border border-zywo-line p-6">
          <MapPin aria-hidden="true" className="size-5 text-zywo-action" />
          <h3 className="mt-3 text-xl">{hubLocation}</h3>
        </div>
      </section>

      <section className="bg-zywo-navy py-12 text-zywo-white">
        <div className="page-shell flex flex-wrap items-center justify-between gap-6">
          <h2 className="text-3xl tracking-tight sm:text-4xl">Tell us what you’re building.</h2>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-zywo-white px-6 py-3 text-sm font-semibold text-zywo-navy transition-colors hover:bg-zywo-powder">
            Start a project <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
